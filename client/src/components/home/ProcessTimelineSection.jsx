import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Reveal from '../common/Reveal';
import { siteConfig } from '../../data/siteConfig';

export default function ProcessTimelineSection() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 80%', 'end 55%'],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section ref={containerRef} className="section-padding bg-white dark:bg-navy-deep">
      <div className="container-shell">
        <Reveal>
          <div className="max-w-xl space-y-2 mb-14">
            <p className="text-xs font-heading font-semibold uppercase tracking-[0.18em] text-royal dark:text-sky">
              Process
            </p>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-navy dark:text-white">
              From Discovery to Production
            </h2>
          </div>
        </Reveal>

        <div className="relative">
          {/* Desktop Horizontal Progress Line */}
          <div
            className="hidden lg:block absolute top-4 left-0 right-0 h-[2px] bg-ice dark:bg-navy-light overflow-hidden"
            aria-hidden="true"
          >
            <motion.div
              style={{ scaleX: lineScale }}
              className="h-full w-full origin-left bg-royal dark:bg-sky"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 relative z-10">
            {siteConfig.processSteps.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 0.06}>
                <div className="space-y-3">
                  <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white border-2 border-royal text-xs font-heading font-bold text-royal dark:bg-navy dark:border-sky dark:text-sky">
                    {item.step}
                  </div>
                  <h3 className="text-lg font-heading font-bold text-navy dark:text-white">{item.title}</h3>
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
