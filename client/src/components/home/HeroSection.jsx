import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import MagneticButton from '../common/MagneticButton';
import PortraitFrame from '../common/PortraitFrame';
import { siteConfig } from '../../data/siteConfig';

const ROTATING_WORDS = ['Web', 'Apps', 'AI', 'Cloud'];

export default function HeroSection() {
  const [wordIndex, setWordIndex] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = ROTATING_WORDS[wordIndex];
    const speed = isDeleting ? 55 : 105;

    const timer = setTimeout(() => {
      if (!isDeleting && typedText === currentWord) {
        setTimeout(() => setIsDeleting(true), 1200);
      } else if (isDeleting && typedText === '') {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % ROTATING_WORDS.length);
      } else {
        const nextLen = isDeleting ? typedText.length - 1 : typedText.length + 1;
        setTypedText(currentWord.slice(0, nextLen));
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, wordIndex]);

  return (
    <section className="bg-white dark:bg-navy-deep pt-14 pb-16 md:pt-20 md:pb-24 border-b border-navy/10 dark:border-sky/15">
      <div className="container-shell grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Editorial Column */}
        <div className="lg:col-span-6 space-y-6">
          <p className="text-xs font-heading font-semibold uppercase tracking-[0.2em] text-royal dark:text-sky">
            Chennai • IT &amp; Digital Engineering
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-heading font-bold leading-[1.12] text-navy dark:text-white">
            Building Reliable{' '}
            <span className="text-royal dark:text-sky inline-block min-w-[115px]">
              {typedText}
              <span className="inline-block w-[2px] h-9 sm:h-11 bg-royal ml-1 align-middle animate-pulse" aria-hidden="true" />
            </span>{' '}
            Systems for Growing Businesses
          </h1>

          <p className="text-lg text-navy/85 dark:text-ice font-medium max-w-xl">
            {siteConfig.company.tagline}.
          </p>

          <p className="text-base text-brand-text dark:text-ice/75 max-w-lg leading-relaxed">
            INSICLE designs and engineers custom software, enterprise SaaS suites, AI workflows, and BI platforms
            with architectural clarity and predictable delivery.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <MagneticButton>
              <Link to="/contact" className="btn-primary px-7 py-3.5">
                <span>Reach Out</span>
                <FiArrowRight className="w-4 h-4" />
              </Link>
            </MagneticButton>
            <MagneticButton>
              <Link to="/services" className="btn-outline px-7 py-3.5">
                <span>Our Services</span>
              </Link>
            </MagneticButton>
          </div>
        </div>

        {/* Right Clean Studio Portrait Composition */}
        <div className="lg:col-span-6">
          <div className="relative mx-auto max-w-md aspect-[4/4.5] flex items-center justify-center">
            <div className="w-full h-full rounded-3xl overflow-hidden bg-white dark:bg-navy border border-navy/10 dark:border-sky/20">
              <PortraitFrame
                src="/images/hero-specialist.jpg"
                alt="INSICLE IT & Digital Solutions Specialist"
                className="w-full h-full object-cover object-top"
              />
            </div>

            {/* Clean Top-Left Pill */}
            <div className="absolute top-6 left-2 sm:-left-5 px-4 py-2 rounded-full bg-royal text-white text-xs font-heading font-semibold shadow-sm">
              Full-Stack &amp; AI Solutions
            </div>

            {/* Clean Bottom-Right Pill */}
            <div className="absolute bottom-8 right-2 sm:-right-5 px-4 py-2 rounded-full bg-navy text-white text-xs font-heading font-semibold shadow-sm border border-sky/25">
              Enterprise Engineering
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
