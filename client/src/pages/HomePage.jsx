import React from 'react';
import { useOutletContext } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import HeroSection from '../components/home/HeroSection';
import ProductsSection from '../components/home/ProductsSection';
import AboutPreviewSection from '../components/home/AboutPreviewSection';
import ServicesSection from '../components/home/ServicesSection';
import WhyChooseUsSection from '../components/home/WhyChooseUsSection';
import ProcessTimelineSection from '../components/home/ProcessTimelineSection';
import TechMarqueeSection from '../components/home/TechMarqueeSection';
import TestimonialsSection from '../components/home/TestimonialsSection';
import ClientsMarqueeSection from '../components/home/ClientsMarqueeSection';
import CtaBannerSection from '../components/home/CtaBannerSection';
import { siteConfig } from '../data/siteConfig';

export default function HomePage() {
  const { openDemo } = useOutletContext() || {};

  return (
    <>
      <Helmet>
        <title>INSICLE | {siteConfig.company.tagline}</title>
        <meta
          name="description"
          content="INSICLE is a Chennai-based IT & digital solutions company delivering custom web/mobile apps, AI automation, BI dashboards, enterprise CRM/HRM/Help Desk/Accounting software, and recruitment outsourcing."
        />
      </Helmet>

      <HeroSection />
      <ProductsSection onOpenDemo={openDemo} />
      <AboutPreviewSection />
      <ServicesSection />
      <WhyChooseUsSection />
      <ProcessTimelineSection />
      <TechMarqueeSection />
      <TestimonialsSection />
      <ClientsMarqueeSection />
      <CtaBannerSection onOpenDemo={openDemo} />
    </>
  );
}
