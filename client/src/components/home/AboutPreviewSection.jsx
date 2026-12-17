import React from 'react';
import { Link } from 'react-router-dom';
import CountUp from 'react-countup';
import { FiArrowRight, FiCheck } from 'react-icons/fi';
import Reveal from '../common/Reveal';
import PortraitFrame from '../common/PortraitFrame';
import { siteConfig } from '../../data/siteConfig';

const FEATURE_CHIPS = [
  'ISO-Aligned Security',
  'Agile Sprint Transparency',
  'Dedicated Chennai Pods',
  '99.9% Cloud Reliability',
];

export default function AboutPreviewSection() {
  return (
    <section className="section-padding bg-ice dark:bg-navy border-y border-navy/10 dark:border-sky/15">
      <div className="container-shell grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Overlapping Two-Photo Collage + Royal Blue Stat Tile */}
        <Reveal className="lg:col-span-6">
          <div className="relative max-w-lg mx-auto lg:mx-0 pb-12 sm:pb-16">
            <div className="grid grid-cols-12 gap-4 items-start">
              {/* Left Office Collaboration Frame */}
              <div className="col-span-6 rounded-2xl overflow-hidden bg-white border border-navy/10 aspect-[4/5] shadow-sm dark:bg-navy-deep">
                <PortraitFrame
                  src="/images/about-collab.jpg"
                  alt="INSICLE engineers collaborating in Chennai"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Right Consultant Laptop Frame */}
              <div className="col-span-6 mt-8 rounded-2xl overflow-hidden bg-gradient-to-br from-royal to-sky aspect-[4/5] shadow-sm">
                <PortraitFrame
                  src="/images/about-consultant.jpg"
                  alt="INSICLE solutions consultant with laptop"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            {/* Overlapping Royal Blue Stat Tile */}
            <div className="absolute bottom-0 left-1/4 sm:left-[22%] w-48 sm:w-52 rounded-2xl bg-royal text-white p-6 shadow-md text-center">
              <p className="text-3xl font-heading font-bold">
                <CountUp end={180} duration={2} enableScrollSpy scrollSpyOnce />+
              </p>
              <p className="text-xs text-ice mt-1 leading-snug">
                Projects Delivered Across Web, Cloud &amp; AI
              </p>
            </div>
          </div>
        </Reveal>

        {/* Right Narrative + Counters */}
        <Reveal delay={0.08} className="lg:col-span-6 space-y-6">
          <p className="text-xs font-heading font-semibold uppercase tracking-[0.18em] text-royal dark:text-sky">
            About INSICLE
          </p>

          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-navy dark:text-white leading-tight">
            Engineering Discipline Meets Measurable Outcomes
          </h2>

          <p className="text-base text-brand-text dark:text-ice/80 leading-relaxed">
            Founded in {siteConfig.company.foundedYear} in Chennai, INSICLE brings software architects, product
            designers, data engineers, and talent specialists together under one roof to replace fragmented systems with
            dependable digital infrastructure.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            {FEATURE_CHIPS.map((chip) => (
              <div key={chip} className="flex items-center gap-2.5 text-sm font-medium text-navy dark:text-ice">
                <FiCheck className="w-4 h-4 text-royal dark:text-sky shrink-0" />
                <span>{chip}</span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            {siteConfig.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl bg-white border border-navy/10 p-4 text-center dark:bg-navy-deep dark:border-sky/20"
              >
                <div className="text-2xl font-heading font-bold text-navy dark:text-white">
                  <CountUp end={stat.value} duration={2} enableScrollSpy scrollSpyOnce />
                  <span className="text-royal dark:text-sky">{stat.suffix}</span>
                </div>
                <p className="text-[11px] text-brand-text dark:text-ice/75 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="pt-2">
            <Link to="/about" className="btn-primary">
              <span>About Our Company</span>
              <FiArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
