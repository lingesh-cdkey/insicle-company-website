import React from 'react';
import { Link } from 'react-router-dom';
import { FiChevronRight } from 'react-icons/fi';

export default function PageHero({ badge, title, subtitle, breadcrumbs = [] }) {
  return (
    <section className="bg-ice/60 dark:bg-navy pt-12 pb-14 md:pt-16 md:pb-18 border-b border-navy/10 dark:border-sky/15">
      <div className="container-shell max-w-4xl">
        {breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-brand-text dark:text-ice/75 mb-4"
          >
            <Link to="/" className="hover:text-royal dark:hover:text-sky transition-colors">
              Home
            </Link>
            {breadcrumbs.map((crumb, idx) => (
              <React.Fragment key={crumb.label}>
                <FiChevronRight className="w-3.5 h-3.5 text-brand-text/60" aria-hidden="true" />
                {crumb.to && idx < breadcrumbs.length - 1 ? (
                  <Link to={crumb.to} className="hover:text-royal dark:hover:text-sky transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-navy font-semibold dark:text-white">{crumb.label}</span>
                )}
              </React.Fragment>
            ))}
          </nav>
        )}

        {badge && (
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-royal dark:text-sky mb-3">
            // {badge}
          </p>
        )}
        <h1 className="text-3xl sm:text-5xl font-heading font-bold tracking-[-0.03em] text-navy dark:text-white leading-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 text-base sm:text-lg text-brand-text dark:text-ice/80 max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
