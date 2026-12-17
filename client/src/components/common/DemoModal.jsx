import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiCheckCircle, FiX } from 'react-icons/fi';
import { siteConfig } from '../../data/siteConfig';

const serviceOptions = [
  ...siteConfig.products.map((p) => p.name),
  ...siteConfig.services.map((s) => s.title),
];

export default function DemoModal({ isOpen, onClose, defaultService = '' }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: defaultService || serviceOptions[0] });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [serverMsg, setServerMsg] = useState('');

  useEffect(() => {
    if (defaultService) {
      setForm((prev) => ({ ...prev, service: defaultService }));
    }
  }, [defaultService]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const validate = () => {
    const next = {};
    if (!form.name.trim() || form.name.trim().length < 2) next.name = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Enter a valid email address.';
    if (!/^[+\d\s()-]{7,18}$/.test(form.phone.trim())) next.phone = 'Enter a valid phone number.';
    if (!form.service) next.service = 'Please select a solution.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('loading');
    setServerMsg('');
    const apiBase = import.meta.env.VITE_API_URL || '/api';

    try {
      const res = await fetch(`${apiBase}/demo`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.message || 'Unable to submit request right now.');
      }
      setStatus('success');
      setForm({ name: '', email: '', phone: '', service: serviceOptions[0] });
    } catch (err) {
      // If backend isn't running yet during Stage 1 preview, show clear feedback or error
      setStatus('error');
      setServerMsg(err.message || 'Could not reach server. Please try again later.');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-navy/60 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="demo-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-card bg-white border border-sky/30 shadow-blue-lg p-6 sm:p-8 dark:bg-navy dark:border-sky/30"
          >
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <span className="inline-block text-xs font-heading font-semibold uppercase tracking-wider text-royal bg-ice px-3 py-1 rounded-full mb-2 dark:bg-navy-light dark:text-sky">
                  Live Walkthrough
                </span>
                <h2 id="demo-modal-title" className="text-2xl font-heading font-bold text-navy dark:text-white">
                  Request a Personalized Demo
                </h2>
                <p className="text-sm text-brand-text dark:text-ice/80 mt-1">
                  Tell us what you are building and our Chennai specialists will schedule a tailored session.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close demo modal"
                className="p-2 rounded-lg text-brand-text hover:text-navy hover:bg-ice transition-colors dark:text-ice dark:hover:bg-navy-light"
              >
                <FiX className="w-5 h-5" />
              </button>
            </div>

            {status === 'success' ? (
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-6 text-center space-y-3">
                <FiCheckCircle className="w-10 h-10 text-emerald-600 mx-auto" />
                <h3 className="font-heading font-semibold text-lg text-navy">Demo Request Confirmed</h3>
                <p className="text-sm text-brand-text">
                  Thank you! Our solutions team will reach out within one business day.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setStatus('idle');
                    onClose();
                  }}
                  className="btn-primary mt-2"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div>
                  <label htmlFor="demo-name" className="block text-sm font-medium text-navy dark:text-ice mb-1">
                    Full Name *
                  </label>
                  <input
                    id="demo-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Karthik Subramanian"
                    className="w-full rounded-xl border border-sky/30 px-4 py-2.5 text-sm text-navy bg-white focus:outline-none focus:ring-2 focus:ring-royal dark:bg-navy-deep dark:text-white dark:border-sky/30"
                  />
                  {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="demo-email" className="block text-sm font-medium text-navy dark:text-ice mb-1">
                      Work Email *
                    </label>
                    <input
                      id="demo-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@company.com"
                      className="w-full rounded-xl border border-sky/30 px-4 py-2.5 text-sm text-navy bg-white focus:outline-none focus:ring-2 focus:ring-royal dark:bg-navy-deep dark:text-white dark:border-sky/30"
                    />
                    {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
                  </div>
                  <div>
                    <label htmlFor="demo-phone" className="block text-sm font-medium text-navy dark:text-ice mb-1">
                      Phone Number *
                    </label>
                    <input
                      id="demo-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full rounded-xl border border-sky/30 px-4 py-2.5 text-sm text-navy bg-white focus:outline-none focus:ring-2 focus:ring-royal dark:bg-navy-deep dark:text-white dark:border-sky/30"
                    />
                    {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="demo-service" className="block text-sm font-medium text-navy dark:text-ice mb-1">
                    Product or Service Interest *
                  </label>
                  <select
                    id="demo-service"
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className="w-full rounded-xl border border-sky/30 px-4 py-2.5 text-sm text-navy bg-white focus:outline-none focus:ring-2 focus:ring-royal dark:bg-navy-deep dark:text-white dark:border-sky/30"
                  >
                    {serviceOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  {errors.service && <p className="text-xs text-red-600 mt-1">{errors.service}</p>}
                </div>

                {status === 'error' && (
                  <p className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                    {serverMsg}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="btn-primary w-full justify-center disabled:opacity-60"
                >
                  {status === 'loading' ? 'Submitting Request...' : 'Request Demo Now'}
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
