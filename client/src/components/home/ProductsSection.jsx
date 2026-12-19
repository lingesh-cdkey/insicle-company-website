import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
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
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-royal dark:text-sky">
                01 / Products
              </p>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold tracking-[-0.02em] text-navy dark:text-white">
                Enterprise <span className="font-serif italic font-normal text-royal dark:text-sky">Software</span> Suite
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
            <Reveal key={product.slug} delay={idx * 0.08}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 0.22 }}
                className="group relative h-full rounded-card bg-gradient-to-b from-ice/45 to-white border border-sky/30 p-6 flex flex-col justify-between hover:border-royal hover:shadow-blue-lg transition-all duration-200 overflow-hidden dark:from-navy dark:to-navy-deep dark:border-sky/25"
              >
                {/* Top Royal-to-Sky Accent Bar */}
                <span className="absolute inset-x-0 top-0 h-1 bg-sky-gradient scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />

                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl bg-white border border-sky/30 flex items-center justify-center text-royal group-hover:bg-blue-gradient group-hover:text-white group-hover:border-transparent transition-all duration-300 shadow-blue-sm dark:bg-navy-light dark:text-sky">
                      <SolutionIcon name={product.icon} className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-xs px-2.5 py-1 rounded-full bg-ice text-royal font-semibold dark:bg-navy-light dark:text-sky">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="text-lg font-heading font-bold text-navy dark:text-white mb-2">
                    {product.name}
                  </h3>
                  <p className="text-sm text-brand-text dark:text-ice/75 leading-relaxed mb-6">
                    {product.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-sky/20 dark:border-sky/15 flex items-center justify-between">
                  <Link
                    to={`/products/${product.slug}`}
                    className="inline-flex items-center gap-1 text-sm font-heading font-semibold text-royal hover:text-navy dark:text-sky transition-colors"
                  >
                    <span>Explore</span>
                    <FiArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  {onOpenDemo && (
                    <button
                      type="button"
                      onClick={() => onOpenDemo(product.name)}
                      className="font-mono text-xs px-2.5 py-1 rounded-lg bg-ice text-navy hover:bg-royal hover:text-white transition-colors dark:bg-navy-light dark:text-ice"
                    >
                      Demo →
                    </button>
                  )}
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
