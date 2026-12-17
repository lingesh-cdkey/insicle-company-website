import React from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { FiArrowRight, FiCheck } from 'react-icons/fi';
import PageHero from '../components/common/PageHero';
import Reveal from '../components/common/Reveal';
import { SolutionIcon } from '../components/common/IconMap';
import CtaBannerSection from '../components/home/CtaBannerSection';
import { siteConfig } from '../data/siteConfig';

export default function ProductsPage() {
  const { openDemo } = useOutletContext() || {};

  return (
    <>
      <Helmet>
        <title>Enterprise SaaS Products | INSICLE</title>
        <meta
          name="description"
          content="Explore INSICLE CRM, HRM, Help Desk, and Accounting software suites designed for operational speed and clarity."
        />
      </Helmet>

      <PageHero
        badge="Software Suite"
        title="Enterprise Products Ready to Deploy"
        subtitle="Modular, cloud-native business applications engineered in Chennai to replace scattered spreadsheets."
        breadcrumbs={[{ label: 'Products' }]}
      />

      <section className="section-padding bg-white dark:bg-navy-deep">
        <div className="container-shell grid grid-cols-1 md:grid-cols-2 gap-7">
          {siteConfig.products.map((product, idx) => (
            <Reveal key={product.slug} delay={idx * 0.06}>
              <div className="h-full card-surface p-7 flex flex-col justify-between hover:border-royal transition-colors">
                <div>
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <div className="w-12 h-12 rounded-xl bg-ice text-royal flex items-center justify-center dark:bg-navy-light dark:text-sky">
                      <SolutionIcon name={product.icon} className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-heading font-semibold text-royal dark:text-sky">
                      {product.metrics[0]}
                    </span>
                  </div>

                  <h2 className="text-2xl font-heading font-bold text-navy dark:text-white">{product.name}</h2>
                  <p className="text-sm font-medium text-royal dark:text-sky mt-1 mb-3">{product.tagline}</p>
                  <p className="text-sm text-brand-text dark:text-ice/80 leading-relaxed mb-5">
                    {product.summary}
                  </p>

                  <ul className="space-y-2 mb-6">
                    {product.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2 text-sm text-navy/90 dark:text-ice/90">
                        <FiCheck className="w-4 h-4 text-royal dark:text-sky shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-5 border-t border-navy/10 dark:border-sky/15 flex flex-wrap items-center justify-between gap-3">
                  <Link to={`/products/${product.slug}`} className="btn-outline py-2.5 px-5">
                    <span>Overview</span>
                    <FiArrowRight className="w-4 h-4" />
                  </Link>
                  {openDemo && (
                    <button
                      type="button"
                      onClick={() => openDemo(product.name)}
                      className="btn-primary py-2.5 px-5"
                    >
                      Request Demo
                    </button>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBannerSection onOpenDemo={openDemo} />
    </>
  );
}
