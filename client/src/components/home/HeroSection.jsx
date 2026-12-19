import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import MagneticButton from '../common/MagneticButton';
import PortraitFrame from '../common/PortraitFrame';
import { siteConfig } from '../../data/siteConfig';

const ROTATING_WORDS = ['Web', 'Apps', 'AI', 'Cloud'];

export default function HeroSection() {
  const sectionRef = useRef(null);
  const [wordIndex, setWordIndex] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const badgeTopY = useTransform(scrollYProgress, [0, 1], [0, -32]);
  const badgeBottomY = useTransform(scrollYProgress, [0, 1], [0, 28]);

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
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-b from-white via-[#F4F9FF] to-ice dark:bg-none dark:bg-navy-deep pt-14 pb-20 md:pt-20 md:pb-28 border-b border-sky/25 dark:border-sky/15"
    >
      {/* Subtle Blue Ambient Depth */}
      <div
        className="absolute -top-32 right-0 w-[460px] h-[460px] rounded-full bg-sky/15 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="container-shell relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Editorial Column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 space-y-6"
        >
          <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-royal dark:text-sky">
            // Chennai • IT &amp; Digital Engineering
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-heading font-bold leading-[1.08] tracking-[-0.03em] text-navy dark:text-white">
            Building{' '}
            <span className="font-serif italic font-normal text-royal dark:text-sky text-[1.15em] tracking-normal">
              {typedText || '\u00A0'}
            </span>
            <span className="inline-block w-[2px] h-9 sm:h-11 bg-royal ml-0.5 align-middle animate-pulse" aria-hidden="true" />{' '}
            Systems for Modern Growth
          </h1>

          <p className="text-lg text-navy/90 dark:text-ice font-medium max-w-xl leading-snug">
            {siteConfig.company.tagline}.
          </p>

          <p className="text-base text-brand-text dark:text-ice/75 max-w-lg leading-relaxed">
            INSICLE designs and engineers custom software, enterprise SaaS suites, AI workflows, and BI platforms
            with architectural clarity and predictable delivery.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <MagneticButton>
              <Link to="/contact" className="btn-primary bg-blue-gradient shadow-blue-md px-7 py-3.5">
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
        </motion.div>

        {/* Right Parallax Portrait Composition */}
        <motion.div
          style={{ y: imageY }}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <div className="relative mx-auto max-w-md aspect-[4/4.5] flex items-center justify-center">
            <div className="w-full h-full rounded-3xl overflow-hidden bg-white dark:bg-navy border-2 border-sky/30 shadow-blue-lg">
              <PortraitFrame
                src="/images/hero-specialist.jpg"
                alt="INSICLE IT & Digital Solutions Specialist"
                className="w-full h-full object-cover object-top"
              />
            </div>

            <motion.div
              style={{ y: badgeTopY }}
              className="absolute top-6 left-2 sm:-left-5 px-4 py-2 rounded-full bg-royal text-white font-mono text-xs font-medium shadow-blue-md"
            >
              Full-Stack &amp; AI
            </motion.div>

            <motion.div
              style={{ y: badgeBottomY }}
              className="absolute bottom-8 right-2 sm:-right-5 px-4 py-2 rounded-full bg-navy text-white font-mono text-xs font-medium shadow-blue-md border border-sky/40"
            >
              Enterprise Cloud
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
