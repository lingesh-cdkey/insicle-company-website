import React, { useState } from 'react';
import { Link, useOutletContext, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { FiArrowRight, FiCheckCircle, FiChevronDown } from 'react-icons/fi';
import PageHero from '../components/common/PageHero';
import Reveal from '../components/common/Reveal';
import { SolutionIcon } from '../components/common/IconMap';
import CtaBannerSection from '../components/home/CtaBannerSection';
import NotFoundPage from './NotFoundPage';
import { siteConfig } from '../data/siteConfig';

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const { openDemo } = useOutletContext() || {};
  const [openFaq, setOpenFaq] = useState(0);

  const service = siteConfig.services.find((s) => s.slug === slug);
  if (!service) return <NotFoundPage />;

  return (
    <>
      <Helmet>
        <title>{service.title} | INSICLE Services</title>
        <meta name="description" content={service.heroDesc} />
      </Helmet>

      <PageHero
        badge="Service"
        title={service.title}
        subtitle={service.heroDesc}
        breadcrumbs={[{ label: 'Services', to: '/services' }, { label: service.title }]}
      />

      <section className="section-padding bg-white dark:bg-navy-deep">
        <div className="container-shell grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <Reveal className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-ice text-royal flex items-center justify-center dark:bg-navy dark:text-sky">
                <SolutionIcon name={service.icon} className="w-5 h-5" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-heading font-bold text-navy dark:text-white">
                What We Deliver
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {service.features.map((feat) => (
                <div key={feat} className="card-surface p-5 bg-ice/35 dark:bg-navy">
                  <FiCheckCircle className="w-4 h-4 text-royal dark:text-sky mb-2.5" />
                  <p className="text-sm font-medium text-navy dark:text-ice leading-relaxed">{feat}</p>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <h3 className="text-lg font-heading font-bold text-navy dark:text-white mb-4">
                Technologies &amp; Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {service.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3.5 py-2 rounded-xl bg-ice/70 border border-navy/10 text-xs font-heading font-semibold text-navy dark:bg-navy dark:text-sky"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="rounded-card bg-navy text-white p-7 space-y-5">
              <h3 className="text-xl font-heading font-bold text-white">Business Impact</h3>
              <ul className="space-y-3">
                {service.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-sm text-ice/90">
                    <FiCheckCircle className="w-4 h-4 text-sky shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-4 border-t border-white/15 flex flex-col gap-3">
                {openDemo && (
                  <button
                    type="button"
                    onClick={() => openDemo(service.title)}
                    className="w-full py-3 rounded-xl bg-white text-navy font-heading font-semibold text-sm hover:bg-ice transition-colors"
                  >
                    Request a {service.title} Consultation
                  </button>
                )}
                <Link
                  to="/contact"
                  className="w-full py-3 rounded-xl border border-white/30 text-center font-heading font-semibold text-sm text-white hover:bg-white/10 transition-colors inline-flex items-center justify-center gap-2"
                >
                  <span>Discuss Scope</span>
                  <FiArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-padding bg-ice dark:bg-navy border-y border-navy/10 dark:border-sky/15">
        <div className="container-shell max-w-3xl">
          <Reveal>
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-navy dark:text-white mb-8">
              Frequently Asked Questions
            </h2>
          </Reveal>
          <div className="space-y-3">
            {service.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className="card-surface overflow-hidden">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between gap-4 p-5 text-left font-heading font-semibold text-navy dark:text-white"
                  >
                    <span>{faq.q}</span>
                    <FiChevronDown
                      className={`w-5 h-5 text-royal shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-sm text-brand-text dark:text-ice/80 leading-relaxed border-t border-navy/10 pt-3 dark:border-navy-light">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBannerSection onOpenDemo={openDemo} />
    </>
  );
}
