import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import Reveal from '../common/Reveal';
import { SolutionIcon } from '../common/IconMap';
import { siteConfig } from '../../data/siteConfig';

export default function ServicesSection() {
  return (
    <section className="section-padding bg-white dark:bg-navy-deep" id="services">
      <div className="container-shell">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-xl space-y-2">
              <p className="text-xs font-heading font-semibold uppercase tracking-[0.18em] text-royal dark:text-sky">
                Services
              </p>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold text-navy dark:text-white">
                Full-Lifecycle IT &amp; Digital Solutions
              </h2>
              <p className="text-base text-brand-text dark:text-ice/75">
                Eight core practices covering custom software, mobile, applied AI, BI analytics, marketing, and talent.
              </p>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-heading font-semibold text-royal hover:text-navy dark:text-sky shrink-0"
            >
              <span>All services</span>
              <FiArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {siteConfig.services.map((service, idx) => (
            <Reveal key={service.slug} delay={idx * 0.04}>
              <Link
                to={`/services/${service.slug}`}
                className="group h-full rounded-card bg-white border border-navy/10 p-6 flex flex-col justify-between hover:border-royal hover:bg-ice/35 transition-all duration-200 dark:bg-navy dark:border-sky/20 dark:hover:bg-navy-light"
              >
                <div>
                  <div className="w-11 h-11 rounded-xl bg-ice text-royal flex items-center justify-center mb-5 group-hover:bg-royal group-hover:text-white transition-colors dark:bg-navy-light dark:text-sky">
                    <SolutionIcon name={service.icon} className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-heading font-bold text-navy dark:text-white mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm text-brand-text dark:text-ice/75 leading-relaxed mb-6">
                    {service.shortDesc}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1.5 text-sm font-heading font-semibold text-royal dark:text-sky">
                  <span>Learn more</span>
                  <FiArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
