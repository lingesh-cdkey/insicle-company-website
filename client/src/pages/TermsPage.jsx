import React from 'react';
import { Helmet } from 'react-helmet-async';
import PageHero from '../components/common/PageHero';
import { siteConfig } from '../data/siteConfig';

export default function TermsPage() {
  return (
    <>
      <Helmet>
        <title>Terms of Service | INSICLE</title>
      </Helmet>
      <PageHero
        badge="Legal"
        title="Terms of Service"
        subtitle={`Terms governing the use of ${siteConfig.company.legalName} websites and digital services.`}
        breadcrumbs={[{ label: 'Terms of Service' }]}
      />
      <section className="section-padding bg-white dark:bg-navy-deep">
        <div className="container-shell max-w-3xl space-y-6 text-sm sm:text-base text-brand-text dark:text-ice/85 leading-relaxed">
          <div className="card-surface p-6 sm:p-8 space-y-4">
            <h2 className="text-xl font-heading font-bold text-navy dark:text-white">1. Acceptance of Terms</h2>
            <p>
              By accessing this website, you agree to comply with applicable laws and these Terms of Service. Project
              deliverables, SLAs, and licensing for INSICLE software suites are governed by executed Master Service
              Agreements.
            </p>
            <h2 className="text-xl font-heading font-bold text-navy dark:text-white pt-2">2. Intellectual Property</h2>
            <p>
              The INSICLE name, wordmark, slash emblem, custom illustrations, and site copy remain the intellectual
              property of {siteConfig.company.legalName}.
            </p>
            <h2 className="text-xl font-heading font-bold text-navy dark:text-white pt-2">3. Governing Law</h2>
            <p>
              These terms are governed by the laws of India, with exclusive jurisdiction in Chennai, Tamil Nadu.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
