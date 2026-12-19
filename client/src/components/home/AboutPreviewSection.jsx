import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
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
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const leftCardY = useTransform(scrollYProgress, [0, 1], [24, -24]);
  const rightCardY = useTransform(scrollYProgress, [0, 1], [-16, 26]);
  const statTileY = useTransform(scrollYProgress, [0, 1], [18, -18]);

  return (
    <section
      ref={sectionRef}
      className="section-padding bg-ice dark:bg-navy border-y border-sky/25 dark:border-sky/15 overflow-hidden"
    >
      <div className="container-shell grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Overlapping Two-Photo Collage with Scroll Parallax */}
        <Reveal direction="right" className="lg:col-span-6">
          <div className="relative max-w-lg mx-auto lg:mx-0 pb-14 sm:pb-16">
            <div className="grid grid-cols-12 gap-4 items-start">
              <motion.div
                style={{ y: leftCardY }}
                className="col-span-6 rounded-2xl overflow-hidden bg-white border-2 border-white aspect-[4/5] shadow-blue-md dark:bg-navy-deep"
              >
                <PortraitFrame
                  src="/images/about-collab.jpg"
                  alt="INSICLE engineers collaborating in Chennai"
                  className="w-full h-full object-cover"
                />
              </motion.div>

              <motion.div
                style={{ y: rightCardY }}
                className="col-span-6 mt-8 rounded-2xl overflow-hidden bg-gradient-to-br from-royal to-sky border-2 border-white aspect-[4/5] shadow-blue-md"
              >
                <PortraitFrame
                  src="/images/about-consultant.jpg"
                  alt="INSICLE solutions consultant with laptop"
                  className="w-full h-full object-cover object-top"
                />
              </motion.div>
            </div>

            <motion.div
              style={{ y: statTileY }}
              className="absolute bottom-0 left-1/4 sm:left-[22%] w-52 rounded-2xl bg-blue-gradient text-white p-6 shadow-blue-lg text-center border border-sky/30"
            >
              <p className="text-3xl font-heading font-bold">
                <CountUp end={180} duration={2} enableScrollSpy scrollSpyOnce />+
              </p>
              <p className="text-xs text-ice mt-1 leading-snug">
                Projects Delivered Across Web, Cloud &amp; AI
              </p>
            </motion.div>
          </div>
        </Reveal>

        {/* Right Narrative + Counters */}
        <Reveal direction="left" delay={0.1} className="lg:col-span-6 space-y-6">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-royal dark:text-sky">
            02 / About INSICLE
          </p>

          <h2 className="text-3xl sm:text-4xl font-heading font-bold tracking-[-0.02em] text-navy dark:text-white leading-tight">
            Engineering <span className="font-serif italic font-normal text-royal dark:text-sky">Discipline</span> Meets Measurable Outcomes
          </h2>

          <p className="text-base text-brand-text dark:text-ice/80 leading-relaxed">
            Founded in {siteConfig.company.foundedYear} in Chennai, INSICLE brings software architects, product
            designers, data engineers, and talent specialists together under one roof to replace fragmented systems with
            dependable digital infrastructure.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            {FEATURE_CHIPS.map((chip) => (
              <div
                key={chip}
                className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-white border border-sky/25 text-sm font-medium text-navy shadow-blue-sm dark:bg-navy-deep dark:text-ice"
              >
                <FiCheck className="w-4 h-4 text-royal dark:text-sky shrink-0" />
                <span>{chip}</span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            {siteConfig.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl bg-navy text-white p-4 text-center shadow-blue-sm border border-sky/20"
              >
                <div className="text-2xl font-heading font-bold">
                  <CountUp end={stat.value} duration={2} enableScrollSpy scrollSpyOnce />
                  <span className="text-sky">{stat.suffix}</span>
                </div>
                <p className="text-xs text-ice/80 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="pt-2">
            <Link to="/about" className="btn-primary bg-blue-gradient shadow-blue-sm">
              <span>About Our Company</span>
              <FiArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
