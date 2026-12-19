import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import Reveal from '../common/Reveal';
import { SolutionIcon } from '../common/IconMap';
import { siteConfig } from '../../data/siteConfig';

export default function ServicesSection() {
  return (
    <section className="section-padding bg-navy text-white border-y border-sky/20" id="services">
      <div className="container-shell">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-xl space-y-2">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-sky">
                03 / Services
              </p>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold tracking-[-0.02em] text-white">
                Full-Lifecycle <span className="font-serif italic font-normal text-sky">Digital</span> Solutions
              </h2>
              <p className="text-base text-ice/80">
                Eight core practices covering custom software, mobile, applied AI, BI analytics, marketing, and talent.
              </p>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-heading font-semibold text-sky hover:text-white transition-colors shrink-0"
            >
              <span>All services</span>
              <FiArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {siteConfig.services.map((service, idx) => (
            <Reveal key={service.slug} delay={idx * 0.05}>
              <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.22 }} className="h-full">
                <Link
                  to={`/services/${service.slug}`}
                  className="group relative h-full rounded-card bg-navy-light/55 border border-sky/25 p-6 flex flex-col justify-between hover:bg-navy-light hover:border-sky transition-all duration-200 overflow-hidden"
                >
                  {/* Animated Sky-Blue Bottom Reveal Bar */}
                  <span className="absolute inset-x-0 bottom-0 h-1 bg-sky-gradient scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />

                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-12 h-12 rounded-xl bg-royal/25 border border-sky/30 text-sky flex items-center justify-center group-hover:bg-royal group-hover:text-white transition-colors">
                        <SolutionIcon name={service.icon} className="w-5 h-5" />
                      </div>
                      <span className="font-mono text-xs text-sky/80">0{idx + 1}</span>
                    </div>
                    <h3 className="text-lg font-heading font-bold text-white mb-2">
                      {service.title}
                    </h3>
                    <p className="text-sm text-ice/80 leading-relaxed mb-6">
                      {service.shortDesc}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-sm font-heading font-semibold text-sky group-hover:text-white transition-colors">
                    <span>Learn more</span>
                    <FiArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
