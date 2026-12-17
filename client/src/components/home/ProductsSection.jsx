import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import Reveal from '../common/Reveal';
import { SolutionIcon } from '../common/IconMap';
import { siteConfig } from '../../data/siteConfig';

export default function ProductsSection({ onOpenDemo }) {
  return (
    <section className="section-padding bg-white dark:bg-navy-deep" id="products">
      <div className="container-shell">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-xl space-y-2">
              <p className="text-xs font-heading font-semibold uppercase tracking-[0.18em] text-royal dark:text-sky">
                Products
              </p>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold text-navy dark:text-white">
                Enterprise Software Suite
              </h2>
              <p className="text-base text-brand-text dark:text-ice/75">
                Focused SaaS tools for sales, people operations, customer support, and finance.
              </p>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-sm font-heading font-semibold text-royal hover:text-navy dark:text-sky shrink-0"
            >
              <span>View all products</span>
              <FiArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {siteConfig.products.map((product, idx) => (
            <Reveal key={product.slug} delay={idx * 0.06}>
              <div className="group h-full rounded-card bg-white border border-navy/10 p-6 flex flex-col justify-between hover:border-royal hover:shadow-blue-md transition-all duration-200 dark:bg-navy dark:border-sky/20">
                <div>
                  <div className="w-11 h-11 rounded-xl bg-ice flex items-center justify-center text-royal mb-5 dark:bg-navy-light dark:text-sky">
                    <SolutionIcon name={product.icon} className="w-5 h-5" />
                  </div>

                  <h3 className="text-lg font-heading font-bold text-navy dark:text-white mb-2">
                    {product.name}
                  </h3>
                  <p className="text-sm text-brand-text dark:text-ice/75 leading-relaxed mb-6">
                    {product.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-navy/10 dark:border-sky/15 flex items-center justify-between">
                  <Link
                    to={`/products/${product.slug}`}
                    className="inline-flex items-center gap-1 text-sm font-heading font-semibold text-royal hover:text-navy dark:text-sky transition-colors"
                  >
                    <span>Explore</span>
                    <FiArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                  {onOpenDemo && (
                    <button
                      type="button"
                      onClick={() => onOpenDemo(product.name)}
                      className="text-xs font-heading font-semibold text-navy/75 hover:text-royal dark:text-ice/80 dark:hover:text-sky"
                    >
                      Request demo
                    </button>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
