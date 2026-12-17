import React from 'react';
import Reveal from '../common/Reveal';
import PortraitFrame from '../common/PortraitFrame';
import { siteConfig } from '../../data/siteConfig';

export default function WhyChooseUsSection() {
  return (
    <section className="section-padding bg-ice dark:bg-navy border-y border-navy/10 dark:border-sky/15">
      <div className="container-shell grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Asymmetric Blue Portrait Card */}
        <Reveal className="lg:col-span-5">
          <div className="relative max-w-sm mx-auto">
            <div className="rounded-tl-[72px] rounded-br-[72px] rounded-tr-2xl rounded-bl-2xl overflow-hidden bg-gradient-to-br from-royal to-sky aspect-[4/4.4] shadow-sm">
              <PortraitFrame
                src="/images/growth-specialist.jpg"
                alt="INSICLE engineer working on digital solutions"
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div className="absolute top-6 -left-3 sm:-left-5 px-4 py-2 rounded-full bg-royal text-white text-xs font-heading font-semibold shadow-sm border border-white/25">
              Agile Delivery
            </div>
          </div>
        </Reveal>

        {/* Right Numbered Advantage Grid */}
        <div className="lg:col-span-7 space-y-8">
          <Reveal>
            <div className="space-y-2">
              <p className="text-xs font-heading font-semibold uppercase tracking-[0.18em] text-royal dark:text-sky">
                Why INSICLE
              </p>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold text-navy dark:text-white">
                Built for Long-Term Reliability
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
            {siteConfig.whyChooseUs.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.06}>
                <div className="border-t-2 border-royal/30 hover:border-royal pt-4 transition-colors">
                  <span className="text-xs font-heading font-bold text-royal dark:text-sky">
                    0{idx + 1}
                  </span>
                  <h3 className="text-lg font-heading font-bold text-navy dark:text-white mt-1.5 mb-2">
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
