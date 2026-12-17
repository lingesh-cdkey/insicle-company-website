import React from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { FiArrowRight, FiCheck } from 'react-icons/fi';
import PageHero from '../components/common/PageHero';
import Reveal from '../components/common/Reveal';
import { SolutionIcon } from '../components/common/IconMap';
import CtaBannerSection from '../components/home/CtaBannerSection';
import { siteConfig } from '../data/siteConfig';

export default function ServicesPage() {
  const { openDemo } = useOutletContext() || {};

  return (
    <>
      <Helmet>
        <title>IT &amp; Digital Services | INSICLE Chennai</title>
        <meta
          name="description"
          content="Explore INSICLE's 8 specialized IT & digital services: Web Development, App Development, Mobile Apps, AI, Business Intelligence, Digital Marketing, Integration & Recruitment."
        />
      </Helmet>

      <PageHero
        badge="Capabilities"
        title="Full-Lifecycle IT & Digital Engineering Services"
        subtitle="Modular squads and proven architecture built to ship web platforms, mobile products, AI pipelines, and enterprise integrations."
        breadcrumbs={[{ label: 'Services' }]}
      />

      <section className="section-padding bg-white dark:bg-navy-deep">
        <div className="container-shell grid grid-cols-1 md:grid-cols-2 gap-7">
          {siteConfig.services.map((service, idx) => (
            <Reveal key={service.slug} delay={idx * 0.04}>
              <article className="h-full card-surface p-7 flex flex-col justify-between hover:border-royal transition-colors">
                <div>
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div className="w-11 h-11 rounded-xl bg-ice text-royal flex items-center justify-center dark:bg-navy-light dark:text-sky">
                      <SolutionIcon name={service.icon} className="w-5 h-5" />
                    </div>
                    <div className="flex flex-wrap gap-1.5 justify-end">
                      {service.techStack.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="text-[11px] font-medium px-2.5 py-1 rounded-lg bg-ice/70 text-navy dark:bg-navy-light dark:text-sky"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <h2 className="text-2xl font-heading font-bold text-navy dark:text-white mb-2">
                    {service.title}
                  </h2>
                  <p className="text-sm text-brand-text dark:text-ice/80 leading-relaxed mb-5">
                    {service.heroDesc}
                  </p>

                  <ul className="space-y-2 mb-6">
                    {service.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2 text-sm text-navy/90 dark:text-ice/90">
                        <FiCheck className="w-4 h-4 text-royal dark:text-sky shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-5 border-t border-navy/10 dark:border-sky/15 flex items-center justify-between gap-4">
                  <Link
                    to={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-heading font-semibold text-royal hover:text-navy dark:text-sky"
                  >
                    <span>Service details</span>
                    <FiArrowRight className="w-4 h-4" />
                  </Link>
                  {openDemo && (
                    <button
                      type="button"
                      onClick={() => openDemo(service.title)}
                      className="text-xs font-heading font-semibold px-3.5 py-2 rounded-lg bg-ice text-navy hover:bg-royal hover:text-white transition-colors dark:bg-navy-light dark:text-ice"
                    >
                      Enquire
                    </button>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBannerSection onOpenDemo={openDemo} />
    </>
  );
}
