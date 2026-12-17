import React from 'react';
import { siteConfig } from '../../data/siteConfig';

export default function TechMarqueeSection() {
  const items = [...siteConfig.techStack, ...siteConfig.techStack];

  return (
    <section className="py-12 bg-ice dark:bg-navy border-y border-navy/10 dark:border-sky/15 overflow-hidden">
      <div className="container-shell mb-6">
        <p className="text-center text-xs font-heading font-semibold uppercase tracking-[0.2em] text-brand-text dark:text-sky">
          Core Technologies
        </p>
      </div>

      <div className="marquee-wrapper">
        <div className="animate-marquee gap-4 py-1">
          {items.map((tech, idx) => (
            <div
              key={`${tech}-${idx}`}
              className="inline-flex items-center px-5 py-2.5 rounded-xl bg-white border border-navy/10 text-navy font-heading font-semibold text-sm hover:border-royal hover:text-royal transition-colors dark:bg-navy-deep dark:text-ice dark:border-sky/20 shrink-0"
            >
              {tech}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
