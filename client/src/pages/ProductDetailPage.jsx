import React from 'react';
import { Link, useOutletContext, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { FiArrowRight, FiCheckCircle, FiLayers } from 'react-icons/fi';
import PageHero from '../components/common/PageHero';
import Reveal from '../components/common/Reveal';
import { SolutionIcon } from '../components/common/IconMap';
import CtaBannerSection from '../components/home/CtaBannerSection';
import NotFoundPage from './NotFoundPage';
import { siteConfig } from '../data/siteConfig';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const { openDemo } = useOutletContext() || {};
  const product = siteConfig.products.find((p) => p.slug === slug);

  if (!product) return <NotFoundPage />;

  return (
    <>
      <Helmet>
        <title>{product.name} | INSICLE Software Suite</title>
        <meta name="description" content={product.summary} />
      </Helmet>

      <PageHero
        badge="Product"
        title={product.name}
        subtitle={product.tagline}
        breadcrumbs={[{ label: 'Products', to: '/products' }, { label: product.shortTitle }]}
      />

      <section className="section-padding bg-white dark:bg-navy-deep">
        <div className="container-shell grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-ice text-royal flex items-center justify-center dark:bg-navy dark:text-sky">
                <SolutionIcon name={product.icon} className="w-5 h-5" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-heading font-bold text-navy dark:text-white">
                Built for Speed &amp; Clarity
              </h2>
            </div>

            <p className="text-base text-brand-text dark:text-ice/80 leading-relaxed">{product.summary}</p>

            <ul className="space-y-3">
              {product.features.map((feat) => (
                <li key={feat} className="flex items-start gap-3 text-sm sm:text-base text-navy dark:text-ice">
                  <FiCheckCircle className="w-5 h-5 text-royal dark:text-sky shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              {openDemo && (
                <button type="button" onClick={() => openDemo(product.name)} className="btn-primary">
                  Request {product.shortTitle} Demo
                </button>
              )}
              <Link to="/contact" className="btn-outline">
                <span>Custom Pricing</span>
                <FiArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6">
            <div className="rounded-card bg-ice/60 p-6 sm:p-8 border border-navy/10 dark:bg-navy dark:border-sky/20">
              <div className="rounded-2xl bg-white border border-navy/10 p-6 space-y-5 dark:bg-navy-deep dark:border-sky/20">
                <div className="flex items-center justify-between border-b border-navy/10 pb-4 dark:border-navy-light">
                  <div className="flex items-center gap-2.5">
                    <FiLayers className="w-5 h-5 text-royal dark:text-sky" />
                    <span className="font-heading font-bold text-sm text-navy dark:text-white">
                      {product.name}
                    </span>
                  </div>
                  <span className="text-xs font-heading font-semibold text-royal dark:text-sky">Cloud Ready</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {product.metrics.map((metric) => (
                    <div
                      key={metric}
                      className="rounded-xl bg-ice/60 border border-navy/10 p-3.5 text-center dark:bg-navy"
                    >
                      <p className="text-xs font-heading font-bold text-navy dark:text-sky">{metric}</p>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl bg-navy p-5 text-white space-y-1.5">
                  <p className="text-xs uppercase tracking-wider text-sky font-heading font-semibold">
                    Deployment
                  </p>
                  <p className="text-sm text-ice/85">
                    Multi-tenant cloud SaaS or dedicated private VPC deployment with full REST API &amp; SSO support.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBannerSection onOpenDemo={openDemo} />
    </>
  );
}
