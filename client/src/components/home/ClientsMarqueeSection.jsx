import React from 'react';
import { siteConfig } from '../../data/siteConfig';

export default function ClientsMarqueeSection() {
  const logos = [...siteConfig.clients, ...siteConfig.clients];

  return (
    <section className="py-12 bg-ice/60 dark:bg-navy border-t border-navy/10 dark:border-sky/15 overflow-hidden">
      <div className="container-shell mb-6">
        <p className="text-center text-xs font-heading font-semibold uppercase tracking-[0.2em] text-brand-text dark:text-sky">
          Trusted by Growing Teams
        </p>
      </div>

      <div className="marquee-wrapper">
        <div className="animate-marquee-reverse gap-8 py-1">
          {logos.map((client, idx) => (
            <div
              key={`${client}-${idx}`}
              className="group inline-flex items-center gap-2.5 px-5 py-2.5 rounded-xl bg-white/80 border border-navy/10 opacity-65 grayscale hover:opacity-100 hover:grayscale-0 hover:border-royal/40 transition-all duration-200 dark:bg-navy-deep dark:border-sky/20 shrink-0"
            >
              <span className="w-2 h-2 rounded-full bg-navy group-hover:bg-royal transition-colors dark:bg-sky" />
              <span className="font-heading font-semibold text-sm text-navy group-hover:text-royal transition-colors dark:text-ice dark:group-hover:text-sky">
                {client}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
