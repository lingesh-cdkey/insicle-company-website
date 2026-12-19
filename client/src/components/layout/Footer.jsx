import React from 'react';
import { Link } from 'react-router-dom';
import {
  FiClock,
  FiGithub,
  FiInstagram,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiPhone,
  FiTwitter,
} from 'react-icons/fi';
import InsicleLogo from '../common/InsicleLogo';
import { siteConfig } from '../../data/siteConfig';

const SOCIAL_ICON_MAP = {
  linkedin: FiLinkedin,
  github: FiGithub,
  twitter: FiTwitter,
  instagram: FiInstagram,
};

export default function Footer({ onOpenDemo }) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy text-white border-t border-sky/20">
      <div className="container-shell py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link to="/" aria-label="INSICLE Home" className="inline-block">
              <InsicleLogo variant="light" className="h-12 sm:h-14 w-auto" />
            </Link>
            <p className="text-sm leading-relaxed text-ice/80">{siteConfig.company.shortBlurb}</p>
            <div className="flex items-center gap-3 pt-1">
              {siteConfig.socials.map((social) => {
                const Icon = SOCIAL_ICON_MAP[social.icon] || FiLinkedin;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.name}
                    className="w-9 h-9 rounded-lg border border-sky/30 flex items-center justify-center text-ice hover:bg-royal hover:border-royal hover:text-white transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-sky mb-4">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm text-ice/85">
              <li>
                <Link to="/about" className="hover:text-sky transition-colors">
                  About INSICLE
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-sky transition-colors">
                  IT &amp; Digital Services
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-sky transition-colors">
                  Enterprise Products
                </Link>
              </li>
              <li>
                <Link to="/careers" className="hover:text-sky transition-colors">
                  Careers &amp; Internships
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-sky transition-colors">
                  Insights &amp; Blog
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-sky transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Solutions Links */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-sky mb-4">
              Solutions
            </h3>
            <ul className="space-y-2.5 text-sm text-ice/85">
              {siteConfig.products.map((prod) => (
                <li key={prod.slug}>
                  <Link to={`/products/${prod.slug}`} className="hover:text-sky transition-colors">
                    {prod.name}
                  </Link>
                </li>
              ))}
              {siteConfig.services.slice(0, 3).map((srv) => (
                <li key={srv.slug}>
                  <Link to={`/services/${srv.slug}`} className="hover:text-sky transition-colors">
                    {srv.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="space-y-4">
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-sky">
              Chennai Office
            </h3>
            <ul className="space-y-3 text-sm text-ice/85">
              <li className="flex items-start gap-2.5">
                <FiMapPin className="w-4 h-4 text-sky shrink-0 mt-1" />
                <span>{siteConfig.contact.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <FiPhone className="w-4 h-4 text-sky shrink-0" />
                <a href={siteConfig.contact.phoneHref} className="hover:text-sky transition-colors">
                  {siteConfig.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <FiMail className="w-4 h-4 text-sky shrink-0" />
                <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-sky transition-colors">
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <FiClock className="w-4 h-4 text-sky shrink-0 mt-1" />
                <div className="space-y-0.5">
                  {siteConfig.contact.hours.map((h) => (
                    <p key={h.days}>
                      {h.days}: {h.time}
                    </p>
                  ))}
                </div>
              </li>
            </ul>

            {onOpenDemo && (
              <button
                type="button"
                onClick={onOpenDemo}
                className="inline-flex items-center justify-center px-4 py-2 rounded-xl text-xs font-heading font-semibold bg-blue-gradient text-white hover:shadow-blue-glow transition-all"
              >
                Schedule a Consultation
              </button>
            )}
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 pt-6 border-t border-sky/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ice/70">
          <p>
            © {year} {siteConfig.company.legalName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-sky transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-sky transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
