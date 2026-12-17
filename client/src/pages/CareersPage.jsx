import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { AnimatePresence, motion } from 'framer-motion';
import {
  FiBriefcase,
  FiCheck,
  FiClock,
  FiFileText,
  FiMapPin,
  FiSearch,
  FiUpload,
  FiX,
} from 'react-icons/fi';
import PageHero from '../components/common/PageHero';
import Reveal from '../components/common/Reveal';
import SkeletonCard from '../components/common/SkeletonCard';
import Toast from '../components/common/Toast';
import { siteConfig } from '../data/siteConfig';

const MAX_RESUME_BYTES = 5 * 1024 * 1024; // 5MB

export default function CareersPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState(searchParams.get('type') || 'All');
  const [deptFilter, setDeptFilter] = useState('All');

  const [selectedJob, setSelectedJob] = useState(null);
  const [showApplyForm, setShowApplyForm] = useState(false);

  const [form, setForm] = useState({ name: '', email: '', phone: '', role: '', message: '' });
  const [resumeFile, setResumeFile] = useState(null);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const paramType = searchParams.get('type');
    if (paramType) setTypeFilter(paramType);
  }, [searchParams]);

  useEffect(() => {
    let active = true;
    const apiBase = import.meta.env.VITE_API_URL || '/api';

    fetch(`${apiBase}/jobs`)
      .then((res) => {
        if (!res.ok) throw new Error('API unavailable');
        return res.json();
      })
      .then((data) => {
        if (active) {
          setJobs(Array.isArray(data?.jobs) && data.jobs.length > 0 ? data.jobs : siteConfig.jobs);
        }
      })
      .catch(() => {
        if (active) setJobs(siteConfig.jobs);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedJob(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const departments = useMemo(() => {
    const set = new Set(jobs.map((j) => j.department));
    return ['All', ...Array.from(set)];
  }, [jobs]);

  const filteredJobs = useMemo(() => {
    const q = search.trim().toLowerCase();
    return jobs.filter((job) => {
      const matchesType = typeFilter === 'All' || job.type === typeFilter;
      const matchesDept = deptFilter === 'All' || job.department === deptFilter;
      const matchesSearch =
        !q ||
        job.title.toLowerCase().includes(q) ||
        job.department.toLowerCase().includes(q) ||
        job.skills?.some((s) => s.toLowerCase().includes(q));
      return matchesType && matchesDept && matchesSearch;
    });
  }, [jobs, typeFilter, deptFilter, search]);

  const openJobModal = (job, startApply = false) => {
    setSelectedJob(job);
    setShowApplyForm(startApply);
    setForm((prev) => ({ ...prev, role: job.title }));
    setErrors({});
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) {
      setResumeFile(null);
      return;
    }
    const isPdf = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
    if (!isPdf) {
      setErrors((prev) => ({ ...prev, resume: 'Only PDF resumes are accepted.' }));
      setResumeFile(null);
      return;
    }
    if (file.size > MAX_RESUME_BYTES) {
      setErrors((prev) => ({ ...prev, resume: 'Resume must be 5MB or smaller.' }));
      setResumeFile(null);
      return;
    }
    setErrors((prev) => ({ ...prev, resume: undefined }));
    setResumeFile(file);
  };

  const validateApplication = () => {
    const next = {};
    if (!form.name.trim() || form.name.trim().length < 2) next.name = 'Full name is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Valid email is required.';
    if (!/^[+\d\s()-]{7,18}$/.test(form.phone.trim())) next.phone = 'Valid phone number is required.';
    if (!form.role) next.role = 'Please select a role.';
    if (!resumeFile) next.resume = 'Please upload your resume in PDF format (≤ 5MB).';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleApplySubmit = async (e) => {
    e.preventDefault();
    if (!validateApplication()) return;

    setSubmitting(true);
    const apiBase = import.meta.env.VITE_API_URL || '/api';
    const payload = new FormData();
    payload.append('name', form.name.trim());
    payload.append('email', form.email.trim());
    payload.append('phone', form.phone.trim());
    payload.append('role', form.role);
    payload.append('message', form.message.trim());
    payload.append('resume', resumeFile);

    try {
      const res = await fetch(`${apiBase}/careers/apply`, {
        method: 'POST',
        body: payload,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.message || 'Unable to submit application.');

      setToast({ type: 'success', message: 'Application submitted! Our HR team will review and reach out.' });
      setForm({ name: '', email: '', phone: '', role: selectedJob?.title || '', message: '' });
      setResumeFile(null);
      setSelectedJob(null);
    } catch (err) {
      setToast({ type: 'error', message: err.message || 'Submission failed. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Careers &amp; Internships in Chennai | INSICLE</title>
        <meta
          name="description"
          content="Explore full-time and internship openings at INSICLE Chennai across Python, Java Full Stack, MERN, Digital Marketing, HR, and Business Development."
        />
      </Helmet>

      <PageHero
        badge="Join INSICLE"
        title="Build High-Impact Software With Curious Minds"
        subtitle="We are hiring builders, analysts, marketers, and problem-solvers in Chennai—from experienced engineers to ambitious interns."
        breadcrumbs={[{ label: 'Careers' }]}
      />

      <section className="section-padding bg-white dark:bg-navy-deep">
        <div className="container-shell">
          {/* Search & Filters */}
          <div className="card-surface p-5 mb-10 bg-ice/40 dark:bg-navy">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              <div className="md:col-span-5 relative">
                <FiSearch className="w-4 h-4 text-royal absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search role or skill (e.g. MERN, Python, SEO)..."
                  aria-label="Search open positions"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-sky/30 bg-white text-sm text-navy focus:outline-none focus:ring-2 focus:ring-royal dark:bg-navy-deep dark:text-white"
                />
              </div>

              <div className="md:col-span-4 flex flex-wrap gap-2">
                {['All', 'Full-Time', 'Internship'].map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => {
                      setTypeFilter(t);
                      if (t === 'All') searchParams.delete('type');
                      else searchParams.set('type', t);
                      setSearchParams(searchParams, { replace: true });
                    }}
                    className={`px-3.5 py-2 rounded-xl text-xs font-heading font-semibold transition-colors ${
                      typeFilter === t
                        ? 'bg-blue-gradient text-white shadow-blue-sm'
                        : 'bg-white border border-sky/30 text-navy hover:bg-ice dark:bg-navy-deep dark:text-ice'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>

              <div className="md:col-span-3">
                <select
                  value={deptFilter}
                  onChange={(e) => setDeptFilter(e.target.value)}
                  aria-label="Filter by department"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-sky/30 bg-white text-sm text-navy focus:outline-none focus:ring-2 focus:ring-royal dark:bg-navy-deep dark:text-white"
                >
                  {departments.map((d) => (
                    <option key={d} value={d}>
                      {d === 'All' ? 'All Departments' : d}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Job Cards Grid */}
          {loading ? (
            <SkeletonCard count={6} />
          ) : filteredJobs.length === 0 ? (
            <div className="card-surface p-12 text-center space-y-3">
              <p className="font-heading font-bold text-lg text-navy dark:text-white">
                No matching roles found
              </p>
              <p className="text-sm text-brand-text dark:text-ice/75">
                Try clearing your search or switching role type filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setTypeFilter('All');
                  setDeptFilter('All');
                }}
                className="btn-outline"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredJobs.map((job, idx) => (
                <Reveal key={job._id || job.title} delay={(idx % 6) * 0.05}>
                  <article
                    onClick={() => openJobModal(job, false)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        openJobModal(job, false);
                      }
                    }}
                    className="h-full card-surface p-6 flex flex-col justify-between cursor-pointer hover:-translate-y-1 hover:border-royal/60 hover:shadow-blue-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-royal"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <span
                          className={`text-[11px] font-heading font-semibold px-3 py-1 rounded-full ${
                            job.type === 'Internship'
                              ? 'bg-ice text-royal border border-sky/30 dark:bg-navy-light dark:text-sky'
                              : 'bg-navy text-white'
                          }`}
                        >
                          {job.type}
                        </span>
                        <span className="text-xs font-medium text-brand-text dark:text-ice/70">
                          {job.department}
                        </span>
                      </div>

                      <h2 className="text-xl font-heading font-bold text-navy dark:text-white mb-2">
                        {job.title}
                      </h2>
                      <p className="text-sm text-brand-text dark:text-ice/80 leading-relaxed mb-4">
                        {job.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {job.skills?.slice(0, 4).map((skill) => (
                          <span
                            key={skill}
                            className="text-[11px] px-2.5 py-1 rounded-lg bg-ice/70 text-navy dark:bg-navy-light dark:text-ice"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-ice dark:border-navy-light flex items-center justify-between text-xs text-brand-text dark:text-ice/75">
                      <span className="inline-flex items-center gap-1">
                        <FiMapPin className="w-3.5 h-3.5 text-royal dark:text-sky" /> {job.location}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <FiClock className="w-3.5 h-3.5 text-royal dark:text-sky" /> {job.experience}
                      </span>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Job Details + Application Modal */}
      <AnimatePresence>
        {selectedJob && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedJob(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="job-modal-title"
            className="fixed inset-0 z-[70] bg-navy/60 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-card bg-white border border-sky/30 shadow-blue-lg p-6 sm:p-8 dark:bg-navy dark:border-sky/30"
            >
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-ice dark:border-navy-light">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="text-xs font-heading font-semibold px-3 py-1 rounded-full bg-ice text-royal dark:bg-navy-light dark:text-sky">
                      {selectedJob.type}
                    </span>
                    <span className="text-xs font-medium text-brand-text dark:text-ice/75">
                      {selectedJob.department}
                    </span>
                  </div>
                  <h2 id="job-modal-title" className="text-2xl font-heading font-bold text-navy dark:text-white">
                    {selectedJob.title}
                  </h2>
                  <div className="flex flex-wrap items-center gap-4 mt-2 text-xs text-brand-text dark:text-ice/75">
                    <span className="inline-flex items-center gap-1">
                      <FiMapPin className="w-3.5 h-3.5 text-royal dark:text-sky" /> {selectedJob.location}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <FiBriefcase className="w-3.5 h-3.5 text-royal dark:text-sky" /> {selectedJob.experience}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedJob(null)}
                  aria-label="Close job modal"
                  className="p-2 rounded-lg text-brand-text hover:bg-ice dark:text-ice dark:hover:bg-navy-light"
                >
                  <FiX className="w-5 h-5" />
                </button>
              </div>

              {!showApplyForm ? (
                <div className="py-5 space-y-6">
                  <div>
                    <h3 className="text-sm font-heading font-bold uppercase tracking-wider text-royal dark:text-sky mb-2">
                      Role Overview
                    </h3>
                    <p className="text-sm text-brand-text dark:text-ice/85 leading-relaxed">
                      {selectedJob.description}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-sm font-heading font-bold uppercase tracking-wider text-royal dark:text-sky mb-2">
                      Key Responsibilities
                    </h3>
                    <ul className="space-y-2">
                      {selectedJob.responsibilities?.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-navy dark:text-ice">
                          <FiCheck className="w-4 h-4 text-royal dark:text-sky shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-sm font-heading font-bold uppercase tracking-wider text-royal dark:text-sky mb-2">
                      Required Skills
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedJob.skills?.map((s) => (
                        <span
                          key={s}
                          className="px-3 py-1 rounded-lg bg-ice text-xs font-medium text-navy dark:bg-navy-light dark:text-ice"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-heading font-bold uppercase tracking-wider text-royal dark:text-sky mb-2">
                      Perks &amp; Benefits
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedJob.benefits?.map((b) => (
                        <span
                          key={b}
                          className="px-3 py-1 rounded-lg border border-sky/30 text-xs text-brand-text dark:text-ice/80"
                        >
                          {b}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-ice dark:border-navy-light flex justify-end gap-3">
                    <button type="button" onClick={() => setSelectedJob(null)} className="btn-outline">
                      Close
                    </button>
                    <button type="button" onClick={() => setShowApplyForm(true)} className="btn-primary">
                      Apply Now
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleApplySubmit} noValidate className="py-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-heading font-bold text-navy dark:text-white">
                      Submit Your Application
                    </h3>
                    <button
                      type="button"
                      onClick={() => setShowApplyForm(false)}
                      className="text-xs font-semibold text-royal hover:underline dark:text-sky"
                    >
                      ← Back to Job Description
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="apply-name" className="block text-xs font-semibold text-navy dark:text-ice mb-1">
                        Full Name *
                      </label>
                      <input
                        id="apply-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full rounded-xl border border-sky/30 px-3.5 py-2.5 text-sm text-navy bg-white focus:outline-none focus:ring-2 focus:ring-royal dark:bg-navy-deep dark:text-white"
                      />
                      {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
                    </div>

                    <div>
                      <label htmlFor="apply-email" className="block text-xs font-semibold text-navy dark:text-ice mb-1">
                        Email Address *
                      </label>
                      <input
                        id="apply-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full rounded-xl border border-sky/30 px-3.5 py-2.5 text-sm text-navy bg-white focus:outline-none focus:ring-2 focus:ring-royal dark:bg-navy-deep dark:text-white"
                      />
                      {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="apply-phone" className="block text-xs font-semibold text-navy dark:text-ice mb-1">
                        Phone Number *
                      </label>
                      <input
                        id="apply-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full rounded-xl border border-sky/30 px-3.5 py-2.5 text-sm text-navy bg-white focus:outline-none focus:ring-2 focus:ring-royal dark:bg-navy-deep dark:text-white"
                      />
                      {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone}</p>}
                    </div>

                    <div>
                      <label htmlFor="apply-role" className="block text-xs font-semibold text-navy dark:text-ice mb-1">
                        Applying For *
                      </label>
                      <select
                        id="apply-role"
                        value={form.role}
                        onChange={(e) => setForm({ ...form, role: e.target.value })}
                        className="w-full rounded-xl border border-sky/30 px-3.5 py-2.5 text-sm text-navy bg-white focus:outline-none focus:ring-2 focus:ring-royal dark:bg-navy-deep dark:text-white"
                      >
                        {jobs.map((j) => (
                          <option key={j._id || j.title} value={j.title}>
                            {j.title} ({j.type})
                          </option>
                        ))}
                      </select>
                      {errors.role && <p className="text-xs text-red-600 mt-1">{errors.role}</p>}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="apply-resume" className="block text-xs font-semibold text-navy dark:text-ice mb-1">
                      Resume (PDF only, max 5MB) *
                    </label>
                    <label
                      htmlFor="apply-resume"
                      className="flex items-center justify-between gap-3 rounded-xl border border-dashed border-royal/50 bg-ice/50 px-4 py-3 cursor-pointer hover:bg-ice transition-colors dark:bg-navy-deep"
                    >
                      <span className="inline-flex items-center gap-2 text-sm text-navy dark:text-ice truncate">
                        {resumeFile ? <FiFileText className="w-4 h-4 text-royal" /> : <FiUpload className="w-4 h-4 text-royal" />}
                        {resumeFile ? resumeFile.name : 'Choose PDF resume...'}
                      </span>
                      <span className="text-xs font-semibold text-royal dark:text-sky shrink-0">Browse</span>
                      <input
                        id="apply-resume"
                        type="file"
                        accept=".pdf,application/pdf"
                        onChange={handleFileChange}
                        className="sr-only"
                      />
                    </label>
                    {errors.resume && <p className="text-xs text-red-600 mt-1">{errors.resume}</p>}
                  </div>

                  <div>
                    <label htmlFor="apply-msg" className="block text-xs font-semibold text-navy dark:text-ice mb-1">
                      Portfolio / Cover Note (Optional)
                    </label>
                    <textarea
                      id="apply-msg"
                      rows={3}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Share GitHub/portfolio links or availability..."
                      className="w-full rounded-xl border border-sky/30 px-3.5 py-2.5 text-sm text-navy bg-white focus:outline-none focus:ring-2 focus:ring-royal dark:bg-navy-deep dark:text-white"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-primary w-full justify-center disabled:opacity-60"
                  >
                    {submitting ? 'Uploading Application...' : 'Submit Application'}
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Toast toast={toast} onClose={() => setToast(null)} />
    </>
  );
}
