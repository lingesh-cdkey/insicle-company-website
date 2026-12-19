import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Reveal from '../common/Reveal';
import PortraitFrame from '../common/PortraitFrame';
import { siteConfig } from '../../data/siteConfig';

export default function WhyChooseUsSection() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], [28, -28]);
  const badgeX = useTransform(scrollYProgress, [0, 1], [-10, 14]);

  return (
    <section
      ref={sectionRef}
      className="section-padding bg-ice dark:bg-navy border-b border-sky/25 dark:border-sky/15 overflow-hidden"
    >
      <div className="container-shell grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Asymmetric Blue Portrait Card with Scroll Parallax */}
        <Reveal direction="right" className="lg:col-span-5">
          <div className="relative max-w-sm mx-auto">
            <motion.div
              style={{ y: photoY }}
              className="rounded-tl-[72px] rounded-br-[72px] rounded-tr-2xl rounded-bl-2xl overflow-hidden bg-gradient-to-br from-royal to-sky aspect-[4/4.4] shadow-blue-lg border-2 border-white"
            >
              <PortraitFrame
                src="/images/growth-specialist.jpg"
                alt="INSICLE engineer working on digital solutions"
                className="w-full h-full object-cover object-top"
              />
            </motion.div>

            <motion.div
              style={{ x: badgeX }}
              className="absolute top-6 -left-3 sm:-left-5 px-4 py-2 rounded-full bg-navy text-white font-mono text-xs font-semibold shadow-blue-md border border-sky/40"
            >
              Agile Delivery
            </motion.div>
          </div>
        </Reveal>

        {/* Right Numbered Advantage Grid */}
        <div className="lg:col-span-7 space-y-8">
          <Reveal>
            <div className="space-y-2">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-royal dark:text-sky">
                04 / Why INSICLE
              </p>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold tracking-[-0.02em] text-navy dark:text-white">
                Built for <span className="font-serif italic font-normal text-royal dark:text-sky">Long-Term</span> Reliability
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {siteConfig.whyChooseUs.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.08}>
                <div className="h-full rounded-card bg-white border border-sky/25 border-t-2 border-t-royal p-6 shadow-blue-sm hover:-translate-y-1 hover:shadow-blue-md transition-all duration-200 dark:bg-navy-deep dark:border-sky/20">
                  <span className="font-mono text-xs font-semibold text-royal dark:text-sky">
                    0{idx + 1}
                  </span>
                  <h3 className="text-lg font-heading font-bold text-navy dark:text-white mt-2 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-brand-text dark:text-ice/75 leading-relaxed">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
