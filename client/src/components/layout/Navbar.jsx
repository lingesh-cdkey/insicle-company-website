import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { FiChevronDown, FiMenu, FiMoon, FiSun, FiX, FiArrowRight } from 'react-icons/fi';
import InsicleLogo from '../common/InsicleLogo';
import { siteConfig } from '../../data/siteConfig';
import { useTheme } from '../../context/ThemeContext';

const DROPDOWNS = [
  { key: 'services', label: 'Services', to: '/services', items: siteConfig.navigation.servicesDropdown },
  { key: 'products', label: 'Products', to: '/products', items: siteConfig.navigation.productsDropdown },
  { key: 'careers', label: 'Careers', to: '/careers', items: siteConfig.navigation.careersDropdown },
];

export default function Navbar({ onOpenDemo }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDesktopMenu, setOpenDesktopMenu] = useState(null);
  const [openMobileSection, setOpenMobileSection] = useState(null);
  const { isDark, toggleTheme } = useTheme();
  const location = useLocation();
  const navRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDesktopMenu(null);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpenDesktopMenu(null);
        setMobileOpen(false);
      }
    };
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDesktopMenu(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const navLinkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors duration-200 px-3 py-2 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-royal ${
      isActive
        ? 'text-royal bg-ice dark:bg-navy-light dark:text-sky'
        : 'text-navy hover:text-royal hover:bg-ice/60 dark:text-ice dark:hover:text-sky dark:hover:bg-navy-light/60'
    }`;

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-md shadow-blue-md border-b border-sky/20 dark:bg-navy/90 dark:border-sky/20'
          : 'bg-white/95 border-b border-ice dark:bg-navy dark:border-navy-light'
      }`}
    >
      <nav className="container-shell flex items-center justify-between h-[78px]" aria-label="Main Navigation">
        {/* Brand Logo */}
        <Link
          to="/"
          className="flex items-center shrink-0 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-royal"
          aria-label="INSICLE Home"
        >
          <InsicleLogo variant={isDark ? 'light' : 'dark'} className="h-12 sm:h-[52px] w-auto" />
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-1">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            About
          </NavLink>

          {DROPDOWNS.map((group) => {
            const isOpen = openDesktopMenu === group.key;
            const isActivePath = location.pathname.startsWith(group.to);

            return (
              <div
                key={group.key}
                className="relative"
                onMouseEnter={() => setOpenDesktopMenu(group.key)}
                onMouseLeave={() => setOpenDesktopMenu(null)}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-haspopup="true"
                  onClick={() => setOpenDesktopMenu(isOpen ? null : group.key)}
                  className={`inline-flex items-center gap-1 text-sm font-medium px-3 py-2 rounded-lg transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-royal ${
                    isActivePath || isOpen
                      ? 'text-royal bg-ice dark:bg-navy-light dark:text-sky'
                      : 'text-navy hover:text-royal hover:bg-ice/60 dark:text-ice dark:hover:text-sky dark:hover:bg-navy-light/60'
                  }`}
                >
                  <span>{group.label}</span>
                  <FiChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.98 }}
                      transition={{ duration: 0.16 }}
                      className="absolute left-0 top-full pt-2 w-72 z-50"
                    >
                      <div className="rounded-card bg-white border border-sky/25 shadow-blue-lg p-2 dark:bg-navy dark:border-sky/25">
                        {group.items.map((item, idx) => (
                          <Link
                            key={item.to}
                            to={item.to}
                            className={`flex flex-col px-3.5 py-2.5 rounded-xl transition-colors ${
                              idx === 0
                                ? 'bg-ice/70 hover:bg-ice text-navy font-semibold mb-1 dark:bg-navy-light dark:text-white'
                                : 'hover:bg-ice/60 text-navy dark:text-ice dark:hover:bg-navy-light/70'
                            }`}
                          >
                            <span className="text-sm font-medium flex items-center justify-between">
                              {item.label}
                              {idx === 0 && <FiArrowRight className="w-3.5 h-3.5 text-royal dark:text-sky" />}
                            </span>
                            {item.description && (
                              <span className="text-xs text-brand-text dark:text-sky-light/80 mt-0.5">
                                {item.description}
                              </span>
                            )}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}

          <NavLink to="/blog" className={navLinkClass}>
            Blog
          </NavLink>
          <NavLink to="/contact" className={navLinkClass}>
            Contact
          </NavLink>
        </div>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark navy mode'}
            className="p-2.5 rounded-xl border border-sky/25 text-navy hover:bg-ice hover:text-royal transition-colors dark:text-sky dark:border-sky/30 dark:hover:bg-navy-light focus:outline-none focus-visible:ring-2 focus-visible:ring-royal"
          >
            {isDark ? <FiSun className="w-4 h-4" /> : <FiMoon className="w-4 h-4" />}
          </button>

          <button type="button" onClick={onOpenDemo} className="btn-primary py-2.5 px-5">
            Request a Demo
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark navy mode'}
            className="p-2 rounded-lg border border-sky/25 text-navy dark:text-sky"
          >
            {isDark ? <FiSun className="w-4 h-4" /> : <FiMoon className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="p-2 rounded-lg border border-sky/25 text-navy hover:bg-ice dark:text-white dark:hover:bg-navy-light focus:outline-none focus-visible:ring-2 focus-visible:ring-royal"
          >
            {mobileOpen ? <FiX className="w-5 h-5" /> : <FiMenu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden overflow-hidden bg-white border-t border-ice shadow-blue-md dark:bg-navy dark:border-navy-light"
          >
            <div className="container-shell py-4 flex flex-col gap-1 max-h-[80vh] overflow-y-auto">
              <NavLink to="/" end className={navLinkClass}>
                Home
              </NavLink>
              <NavLink to="/about" className={navLinkClass}>
                About
              </NavLink>

              {DROPDOWNS.map((group) => {
                const expanded = openMobileSection === group.key;
                return (
                  <div key={group.key} className="rounded-xl overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setOpenMobileSection(expanded ? null : group.key)}
                      aria-expanded={expanded}
                      className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-medium text-navy hover:bg-ice/60 rounded-lg dark:text-ice dark:hover:bg-navy-light"
                    >
                      <span>{group.label}</span>
                      <FiChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`}
                      />
                    </button>
                    {expanded && (
                      <div className="pl-4 pr-2 py-1 space-y-1 bg-ice/40 dark:bg-navy-deep/50 rounded-xl mt-1">
                        {group.items.map((item) => (
                          <Link
                            key={item.to}
                            to={item.to}
                            className="block px-3 py-2 text-sm text-navy hover:text-royal rounded-lg dark:text-ice dark:hover:text-sky"
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              <NavLink to="/blog" className={navLinkClass}>
                Blog
              </NavLink>
              <NavLink to="/contact" className={navLinkClass}>
                Contact
              </NavLink>

              <div className="pt-3 mt-2 border-t border-ice dark:border-navy-light">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenDemo();
                  }}
                  className="btn-primary w-full justify-center"
                >
                  Request a Demo
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
