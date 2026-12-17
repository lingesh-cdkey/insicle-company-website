import React from 'react';
import { Helmet } from 'react-helmet-async';
import PageHero from '../components/common/PageHero';
import { siteConfig } from '../data/siteConfig';

export default function PrivacyPolicyPage() {
  return (
    <>
      <Helmet>
        <title>Privacy Policy | INSICLE</title>
      </Helmet>
      <PageHero
        badge="Legal"
        title="Privacy Policy"
        subtitle={`How ${siteConfig.company.legalName} collects, uses, and protects your information.`}
        breadcrumbs={[{ label: 'Privacy Policy' }]}
      />
      <section className="section-padding bg-white dark:bg-navy-deep">
        <div className="container-shell max-w-3xl space-y-6 text-sm sm:text-base text-brand-text dark:text-ice/85 leading-relaxed">
          <div className="card-surface p-6 sm:p-8 space-y-4">
            <h2 className="text-xl font-heading font-bold text-navy dark:text-white">1. Information We Collect</h2>
            <p>
              We collect contact, demo request, and career application details you voluntarily submit through our
              website forms, including your name, email address, phone number, project details, and uploaded PDF resume.
            </p>
            <h2 className="text-xl font-heading font-bold text-navy dark:text-white pt-2">2. How We Use Information</h2>
            <p>
              Submitted data is used solely to respond to inquiries, schedule product demos, evaluate job candidates, and
              improve website performance. We do not sell or rent personal data to third parties.
            </p>
            <h2 className="text-xl font-heading font-bold text-navy dark:text-white pt-2">3. Security &amp; Retention</h2>
            <p>
              Submissions are transmitted over encrypted connections and protected by server-side validation, rate
              limiting, and restricted administrative access. To request deletion of your data, email{' '}
              <a href={`mailto:${siteConfig.contact.email}`} className="text-royal underline dark:text-sky">
                {siteConfig.contact.email}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
