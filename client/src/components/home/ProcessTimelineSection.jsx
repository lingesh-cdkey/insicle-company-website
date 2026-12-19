import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Reveal from '../common/Reveal';
import { siteConfig } from '../../data/siteConfig';

export default function ProcessTimelineSection() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 80%', 'end 50%'],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section ref={containerRef} className="section-padding bg-white dark:bg-navy-deep">
      <div className="container-shell">
        <Reveal>
          <div className="max-w-xl space-y-2 mb-14">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-royal dark:text-sky">
              05 / Process
            </p>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold tracking-[-0.02em] text-navy dark:text-white">
              From <span className="font-serif italic font-normal text-royal dark:text-sky">Discovery</span> to Production
            </h2>
          </div>
        </Reveal>

        <div className="relative">
          {/* Desktop Horizontal Scroll Progress Line */}
          <div
            className="hidden lg:block absolute top-5 left-0 right-0 h-1 bg-ice dark:bg-navy-light rounded-full overflow-hidden"
            aria-hidden="true"
          >
            <motion.div
              style={{ scaleX: lineScale }}
              className="h-full w-full origin-left bg-sky-gradient rounded-full"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 relative z-10">
            {siteConfig.processSteps.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 0.1}>
                <div className="space-y-4">
                  <motion.div
                    initial={{ scale: 0.8 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.35, delay: idx * 0.08 }}
                    className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-blue-gradient text-white font-mono text-xs font-bold shadow-blue-sm border-2 border-white dark:border-navy-deep"
                  >
                    {item.step}
                  </motion.div>
                  <div className="rounded-card bg-ice/45 border border-sky/25 p-5 dark:bg-navy dark:border-sky/20">
                    <h3 className="text-lg font-heading font-bold text-navy dark:text-white mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-sm text-brand-text dark:text-ice/75 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
