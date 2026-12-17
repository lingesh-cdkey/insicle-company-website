import React, { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './Navbar';
import Footer from './Footer';
import ScrollProgressBar from './ScrollProgressBar';
import DemoModal from '../common/DemoModal';
import FloatingWidgets from '../common/FloatingWidgets';
import Preloader from '../common/Preloader';
import SeoJsonLd from '../common/SeoJsonLd';

export default function MainLayout() {
  const [demoModal, setDemoModal] = useState({ open: false, service: '' });
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  const openDemo = (service = '') => setDemoModal({ open: true, service });
  const closeDemo = () => setDemoModal({ open: false, service: '' });

  return (
    <div className="min-h-screen flex flex-col bg-white text-brand-text dark:bg-navy-deep dark:text-ice">
      <SeoJsonLd />
      <Preloader />
      <ScrollProgressBar />
      <Navbar onOpenDemo={() => openDemo('')} />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            <Outlet context={{ openDemo }} />
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer onOpenDemo={() => openDemo('')} />
      <FloatingWidgets onOpenDemo={openDemo} />
      <DemoModal isOpen={demoModal.open} onClose={closeDemo} defaultService={demoModal.service} />
    </div>
  );
}
