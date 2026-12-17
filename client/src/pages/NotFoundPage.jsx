import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { FiArrowLeft, FiCompass } from 'react-icons/fi';

export default function NotFoundPage() {
  return (
    <>
      <Helmet>
        <title>404 — Page Not Found | INSICLE</title>
      </Helmet>
      <section className="section-padding bg-hero-gradient dark:bg-none dark:bg-navy-deep min-h-[70vh] flex items-center">
        <div className="container-shell max-w-xl text-center space-y-5">
          <div className="w-16 h-16 rounded-2xl bg-blue-gradient text-white flex items-center justify-center mx-auto shadow-blue-lg">
            <FiCompass className="w-8 h-8" />
          </div>
          <p className="text-sm font-heading font-bold uppercase tracking-widest text-royal dark:text-sky">
            Error 404
          </p>
          <h1 className="text-3xl sm:text-5xl font-heading font-extrabold text-navy dark:text-white">
            Page Not Found
          </h1>
          <p className="text-base text-brand-text dark:text-ice/80">
            The route you requested could not be located. Let us guide you back to our main solutions.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link to="/" className="btn-primary">
              <FiArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </Link>
            <Link to="/contact" className="btn-outline">
              Contact Support
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
