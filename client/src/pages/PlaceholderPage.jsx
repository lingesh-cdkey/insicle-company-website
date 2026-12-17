import React from 'react';
import { useOutletContext } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { siteConfig } from '../data/siteConfig';

export default function PlaceholderPage({ title = 'INSICLE', subtitle = siteConfig.company.tagline }) {
  const { openDemo } = useOutletContext() || {};

  return (
    <>
      <Helmet>
        <title>{title} | INSICLE</title>
      </Helmet>
      <section className="bg-hero-gradient section-padding border-b border-ice dark:bg-navy dark:border-navy-light">
        <div className="container-shell text-center max-w-3xl mx-auto space-y-5">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-heading font-semibold uppercase tracking-wider bg-white border border-sky/30 text-royal shadow-blue-sm dark:bg-navy-light dark:text-sky">
            Stage 1 Foundation Ready
          </span>
          <h1 className="text-3xl sm:text-5xl font-heading font-bold text-navy dark:text-white">
            {title}
          </h1>
          <p className="text-base sm:text-lg text-brand-text dark:text-ice/80">{subtitle}</p>
          {openDemo && (
            <div className="pt-2">
              <button type="button" onClick={() => openDemo('')} className="btn-primary">
                Request a Demo
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
