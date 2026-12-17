import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import Reveal from '../common/Reveal';

export default function CtaBannerSection({ onOpenDemo }) {
  return (
    <section className="section-padding bg-white dark:bg-navy-deep">
      <div className="container-shell">
        <Reveal>
          <div className="rounded-2xl bg-navy text-white p-8 sm:p-12 md:p-14 border border-sky/20 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-heading font-semibold uppercase tracking-[0.18em] text-sky">
                Start a Conversation
              </p>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white leading-tight">
                Ready to Build With INSICLE?
              </h2>
              <p className="text-base text-ice/80">
                Schedule a 30-minute architecture call or live product demo with our Chennai engineering team.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <button
                type="button"
                onClick={() => onOpenDemo && onOpenDemo('')}
                className="px-6 py-3 rounded-xl font-heading font-semibold text-sm bg-white text-navy hover:bg-ice transition-colors"
              >
                Request a Demo
              </button>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-heading font-semibold text-sm border border-white/30 text-white hover:bg-white/10 transition-colors"
              >
                <span>Contact Us</span>
                <FiArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
