import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { FiClock, FiExternalLink, FiMail, FiMapPin, FiPhone, FiSend } from 'react-icons/fi';
import PageHero from '../components/common/PageHero';
import Reveal from '../components/common/Reveal';
import Toast from '../components/common/Toast';
import { siteConfig } from '../data/siteConfig';

const SERVICE_OPTIONS = [
  ...siteConfig.services.map((s) => s.title),
  ...siteConfig.products.map((p) => p.name),
  'General Consultation',
];

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    service: SERVICE_OPTIONS[0],
    message: '',
    website: '', // honeypot
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const validate = () => {
    const next = {};
    if (!form.name.trim() || form.name.trim().length < 2) next.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Enter a valid email address.';
    if (!/^[+\d\s()-]{7,18}$/.test(form.phone.trim())) next.phone = 'Enter a valid phone number.';
    if (!form.message.trim() || form.message.trim().length < 10)
      next.message = 'Please share a brief note (at least 10 characters).';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.website) return; // Honeypot silent exit
    if (!validate()) return;

    setLoading(true);
    const apiBase = import.meta.env.VITE_API_URL || '/api';

    try {
      const res = await fetch(`${apiBase}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.message || 'Unable to send message.');

      setToast({ type: 'success', message: 'Message received! Our Chennai team will contact you shortly.' });
      setForm({
        name: '',
        email: '',
        phone: '',
        service: SERVICE_OPTIONS[0],
        message: '',
        website: '',
      });
    } catch (err) {
      setToast({ type: 'error', message: err.message || 'Failed to submit. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  const { mapLat, mapLng } = siteConfig.contact;
  const mapsEmbedUrl = `https://maps.google.com/maps?q=${mapLat},${mapLng}&z=16&output=embed`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapLat},${mapLng}`;

  return (
    <>
      <Helmet>
        <title>Contact INSICLE | Chennai IT &amp; Digital Solutions</title>
        <meta
          name="description"
          content="Reach out to INSICLE in Chennai for web, mobile, AI, BI, enterprise SaaS demos, or recruitment partnerships."
        />
      </Helmet>

      <PageHero
        badge="Get in Touch"
        title="Let's Discuss Your Next Digital Initiative"
        subtitle="Visit our Chennai office or send us your requirements for a tailored technical roadmap within 24 hours."
        breadcrumbs={[{ label: 'Contact' }]}
      />

      <section className="section-padding bg-white dark:bg-navy-deep">
        <div className="container-shell grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Form */}
          <Reveal className="lg:col-span-7">
            <div className="card-surface p-7 sm:p-9">
              <h2 className="text-2xl font-heading font-bold text-navy dark:text-white mb-2">
                Send Us a Message
              </h2>
              <p className="text-sm text-brand-text dark:text-ice/75 mb-6">
                Fill out the form below and our solutions consultant will respond promptly.
              </p>

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {/* Honeypot anti-spam field */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={(e) => setForm({ ...form, website: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-sm font-medium text-navy dark:text-ice mb-1">
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-sky/30 px-4 py-2.5 text-sm text-navy bg-white focus:outline-none focus:ring-2 focus:ring-royal dark:bg-navy-deep dark:text-white"
                    />
                    {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-sm font-medium text-navy dark:text-ice mb-1">
                      Work Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@company.com"
                      className="w-full rounded-xl border border-sky/30 px-4 py-2.5 text-sm text-navy bg-white focus:outline-none focus:ring-2 focus:ring-royal dark:bg-navy-deep dark:text-white"
                    />
                    {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-phone" className="block text-sm font-medium text-navy dark:text-ice mb-1">
                      Phone Number *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full rounded-xl border border-sky/30 px-4 py-2.5 text-sm text-navy bg-white focus:outline-none focus:ring-2 focus:ring-royal dark:bg-navy-deep dark:text-white"
                    />
                    {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone}</p>}
                  </div>

                  <div>
                    <label htmlFor="contact-service" className="block text-sm font-medium text-navy dark:text-ice mb-1">
                      Service / Product *
                    </label>
                    <select
                      id="contact-service"
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className="w-full rounded-xl border border-sky/30 px-4 py-2.5 text-sm text-navy bg-white focus:outline-none focus:ring-2 focus:ring-royal dark:bg-navy-deep dark:text-white"
                    >
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-sm font-medium text-navy dark:text-ice mb-1">
                    Project Details *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us about your goals, timeline, or integrations..."
                    className="w-full rounded-xl border border-sky/30 px-4 py-2.5 text-sm text-navy bg-white focus:outline-none focus:ring-2 focus:ring-royal dark:bg-navy-deep dark:text-white"
                  />
                  {errors.message && <p className="text-xs text-red-600 mt-1">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full sm:w-auto disabled:opacity-60"
                >
                  <FiSend className="w-4 h-4" />
                  <span>{loading ? 'Sending Message...' : 'Send Message'}</span>
                </button>
              </form>
            </div>
          </Reveal>

          {/* Info Cards & Map */}
          <Reveal delay={0.1} className="lg:col-span-5 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              <div className="card-surface p-5 flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-ice text-royal flex items-center justify-center shrink-0 dark:bg-navy-light dark:text-sky">
                  <FiMapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-sm text-navy dark:text-white">Chennai Headquarters</h3>
                  <p className="text-xs sm:text-sm text-brand-text dark:text-ice/80 mt-1">
                    {siteConfig.contact.address}
                  </p>
                </div>
              </div>

              <div className="card-surface p-5 flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-ice text-royal flex items-center justify-center shrink-0 dark:bg-navy-light dark:text-sky">
                  <FiPhone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-sm text-navy dark:text-white">Phone &amp; Email</h3>
                  <p className="text-xs sm:text-sm text-brand-text dark:text-ice/80 mt-1">
                    <a href={siteConfig.contact.phoneHref} className="hover:text-royal dark:hover:text-sky">
                      {siteConfig.contact.phoneDisplay}
                    </a>
                    <br />
                    <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-royal dark:hover:text-sky">
                      {siteConfig.contact.email}
                    </a>
                  </p>
                </div>
              </div>

              <div className="card-surface p-5 flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-ice text-royal flex items-center justify-center shrink-0 dark:bg-navy-light dark:text-sky">
                  <FiClock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-sm text-navy dark:text-white">Business Hours</h3>
                  <div className="text-xs sm:text-sm text-brand-text dark:text-ice/80 mt-1 space-y-0.5">
                    {siteConfig.contact.hours.map((h) => (
                      <p key={h.days}>
                        <span className="font-semibold text-navy dark:text-ice">{h.days}:</span> {h.time}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Google Map Embed */}
            <div className="card-surface overflow-hidden">
              <iframe
                title="INSICLE Chennai Office Location"
                src={mapsEmbedUrl}
                loading="lazy"
                className="w-full h-64 border-0"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="p-4 bg-ice/60 dark:bg-navy flex items-center justify-between">
                <span className="text-xs font-medium text-navy dark:text-ice">
                  Pin: {mapLat}, {mapLng}
                </span>
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-heading font-semibold text-royal hover:underline dark:text-sky"
                >
                  <span>Get Directions</span>
                  <FiExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Toast toast={toast} onClose={() => setToast(null)} />
    </>
  );
}
