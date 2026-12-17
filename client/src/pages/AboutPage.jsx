import React from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { FiAward, FiCompass, FiLayers, FiShield, FiTarget, FiUsers } from 'react-icons/fi';
import PageHero from '../components/common/PageHero';
import Reveal from '../components/common/Reveal';
import CtaBannerSection from '../components/home/CtaBannerSection';
import { siteConfig } from '../data/siteConfig';

const VALUES = [
  {
    icon: FiShield,
    title: 'Engineering Integrity',
    desc: 'Maintainable, tested, security-hardened software—built to last without shortcuts.',
  },
  {
    icon: FiUsers,
    title: 'Client Ownership',
    desc: 'Every milestone is anchored to measurable operational efficiency or revenue growth.',
  },
  {
    icon: FiLayers,
    title: 'Design Clarity',
    desc: 'Complex enterprise workflows transformed into calm, intuitive interfaces.',
  },
  {
    icon: FiAward,
    title: 'Continuous Learning',
    desc: 'Our Chennai squads stay current across React, Cloud, Data Engineering, and applied AI.',
  },
];

export default function AboutPage() {
  const { openDemo } = useOutletContext() || {};

  return (
    <>
      <Helmet>
        <title>About INSICLE | IT &amp; Digital Solutions in Chennai</title>
        <meta
          name="description"
          content="Learn about INSICLE's engineering story, vision, mission, milestones, and leadership team in Chennai."
        />
      </Helmet>

      <PageHero
        badge="Our Story"
        title="Engineering Digital Growth from Chennai"
        subtitle={siteConfig.company.shortBlurb}
        breadcrumbs={[{ label: 'About' }]}
      />

      {/* Story + Vision / Mission */}
      <section className="section-padding bg-white dark:bg-navy-deep">
        <div className="container-shell grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <Reveal className="lg:col-span-6 space-y-5">
            <h2 className="text-3xl font-heading font-bold text-navy dark:text-white">
              Built for Teams That Outgrew Fragile Software
            </h2>
            <p className="text-base text-brand-text dark:text-ice/80 leading-relaxed">
              Founded in {siteConfig.company.foundedYear} in Chennai, INSICLE bridges enterprise-grade software
              architecture with practical, high-ROI digital execution for growing organizations.
            </p>
            <p className="text-base text-brand-text dark:text-ice/80 leading-relaxed">
              Today, our 65+ engineers, designers, BI analysts, and talent specialists partner with startups and
              mid-market enterprises across India, APAC, and Europe—shipping resilient web platforms, mobile apps, AI
              workflows, and turnkey SaaS suites.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link to="/services" className="btn-primary">
                Explore Services
              </Link>
              <Link to="/careers" className="btn-outline">
                Join Our Team
              </Link>
            </div>
          </Reveal>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Reveal delay={0.06}>
              <div className="h-full card-surface p-6 bg-ice/40 dark:bg-navy">
                <div className="w-10 h-10 rounded-xl bg-white border border-navy/10 text-royal flex items-center justify-center mb-4 dark:bg-navy-light dark:text-sky">
                  <FiCompass className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-heading font-bold text-navy dark:text-white mb-2">Our Vision</h3>
                <p className="text-sm text-brand-text dark:text-ice/80 leading-relaxed">
                  To be the most trusted technology and product engineering partner for ambitious enterprises navigating
                  digital transformation.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="h-full card-surface p-6 bg-ice/40 dark:bg-navy">
                <div className="w-10 h-10 rounded-xl bg-white border border-navy/10 text-navy flex items-center justify-center mb-4 dark:bg-navy-light dark:text-sky">
                  <FiTarget className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-heading font-bold text-navy dark:text-white mb-2">Our Mission</h3>
                <p className="text-sm text-brand-text dark:text-ice/80 leading-relaxed">
                  Deliver clean software architecture, intelligent automation, and human-centric UX that accelerate
                  measurable business growth.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section-padding bg-ice dark:bg-navy border-y border-navy/10 dark:border-sky/15">
        <div className="container-shell">
          <Reveal>
            <div className="max-w-xl mb-12 space-y-2">
              <p className="text-xs font-heading font-semibold uppercase tracking-[0.18em] text-royal dark:text-sky">
                Principles
              </p>
              <h2 className="text-3xl font-heading font-bold text-navy dark:text-white">Core Values</h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((val, idx) => {
              const Icon = val.icon;
              return (
                <Reveal key={val.title} delay={idx * 0.06}>
                  <div className="h-full card-surface p-6 hover:border-royal transition-colors">
                    <Icon className="w-5 h-5 text-royal dark:text-sky mb-4" />
                    <h3 className="text-lg font-heading font-bold text-navy dark:text-white mb-2">{val.title}</h3>
                    <p className="text-sm text-brand-text dark:text-ice/75 leading-relaxed">{val.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Milestones Timeline */}
      <section className="section-padding bg-white dark:bg-navy-deep">
        <div className="container-shell max-w-4xl">
          <Reveal>
            <div className="space-y-2 mb-12">
              <p className="text-xs font-heading font-semibold uppercase tracking-[0.18em] text-royal dark:text-sky">
                History
              </p>
              <h2 className="text-3xl font-heading font-bold text-navy dark:text-white">Key Milestones</h2>
            </div>
          </Reveal>

          <div className="relative pl-8 border-l border-navy/15 dark:border-sky/25 space-y-6">
            {siteConfig.milestones.map((m, idx) => (
              <Reveal key={m.year} delay={idx * 0.05}>
                <div className="relative card-surface p-6">
                  <span className="absolute -left-[39px] top-7 w-3 h-3 rounded-full bg-royal border-2 border-white dark:border-navy-deep" />
                  <span className="text-xs font-heading font-bold text-royal dark:text-sky">{m.year}</span>
                  <h3 className="text-lg font-heading font-bold text-navy dark:text-white mt-1">{m.title}</h3>
                  <p className="text-sm text-brand-text dark:text-ice/75 mt-1">{m.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team & Culture */}
      <section id="culture" className="section-padding bg-ice dark:bg-navy border-t border-navy/10 dark:border-sky/15">
        <div className="container-shell">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
              <div className="space-y-2 max-w-xl">
                <p className="text-xs font-heading font-semibold uppercase tracking-[0.18em] text-royal dark:text-sky">
                  Leadership
                </p>
                <h2 className="text-3xl font-heading font-bold text-navy dark:text-white">
                  Meet the Team
                </h2>
              </div>
              <Link to="/careers" className="btn-outline shrink-0">
                Explore Careers
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {siteConfig.team.map((member, idx) => (
              <Reveal key={member.name} delay={idx * 0.06}>
                <div className="group h-full card-surface p-6 flex flex-col justify-between hover:border-royal transition-colors">
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-navy text-white font-heading font-bold text-sm flex items-center justify-center mb-4 group-hover:bg-royal transition-colors">
                      {member.initials}
                    </div>
                    <h3 className="text-lg font-heading font-bold text-navy dark:text-white">{member.name}</h3>
                    <p className="text-xs font-medium text-royal dark:text-sky mt-0.5 mb-3">{member.role}</p>
                    <p className="text-sm text-brand-text dark:text-ice/75 leading-relaxed">{member.bio}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBannerSection onOpenDemo={openDemo} />
    </>
  );
}
