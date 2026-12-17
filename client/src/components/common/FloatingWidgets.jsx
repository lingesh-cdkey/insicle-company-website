import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiArrowUp, FiMessageCircle, FiPhone, FiSend, FiX } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { siteConfig } from '../../data/siteConfig';

const FAQ_BOT_ITEMS = [
  {
    q: 'Services offered?',
    a: 'Web & App Development, Mobile Apps, AI & Automation, BI, Digital Marketing, Integration, and Recruitment Outsourcing.',
  },
  {
    q: 'Software products?',
    a: 'INSICLE CRM, HRM, Help Desk, and Accounting—all customizable for growing businesses.',
  },
  {
    q: 'Chennai office hours?',
    a: 'Mon–Sat 9:00 AM – 7:00 PM (Sunday closed).',
  },
  {
    q: 'Careers & internships?',
    a: 'Open roles in Python, Java Full Stack, MERN, Digital Marketing, HR, and BDE on the Careers page.',
  },
];

export default function FloatingWidgets({ onOpenDemo }) {
  const [showTop, setShowTop] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: 'Hello! Pick a quick topic below or ask about INSICLE services, products, or our Chennai office.',
    },
  ]);
  const [input, setInput] = useState('');

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleFaqClick = (item) => {
    setMessages((prev) => [...prev, { sender: 'user', text: item.q }, { sender: 'bot', text: item.a }]);
  };

  const handleCustomSend = (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    const lower = trimmed.toLowerCase();
    let reply =
      'Use "Request a Demo" in the navigation bar or visit our Contact page to speak with our Chennai team.';
    if (lower.includes('intern') || lower.includes('career') || lower.includes('job')) {
      reply = FAQ_BOT_ITEMS[3].a;
    } else if (lower.includes('crm') || lower.includes('hrm') || lower.includes('product')) {
      reply = FAQ_BOT_ITEMS[1].a;
    } else if (lower.includes('location') || lower.includes('chennai') || lower.includes('hour')) {
      reply = FAQ_BOT_ITEMS[2].a;
    }
    setMessages((prev) => [...prev, { sender: 'user', text: trimmed }, { sender: 'bot', text: reply }]);
    setInput('');
  };

  const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    siteConfig.contact.whatsappMessage
  )}`;

  return (
    <>
      <div className="fixed bottom-5 left-5 z-50 flex flex-col gap-2.5">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat with INSICLE on WhatsApp"
          className="w-11 h-11 rounded-xl bg-royal text-white shadow-md flex items-center justify-center hover:bg-royal-hover transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-royal"
        >
          <FaWhatsapp className="w-5 h-5" />
        </a>
        <a
          href={siteConfig.contact.phoneHref}
          aria-label="Call INSICLE Chennai office"
          className="w-11 h-11 rounded-xl bg-navy text-white border border-sky/30 shadow-md flex items-center justify-center hover:bg-royal transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky"
        >
          <FiPhone className="w-4 h-4" />
        </a>
      </div>

      <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2.5">
        <AnimatePresence>
          {showTop && (
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Scroll back to top"
              className="w-10 h-10 rounded-xl bg-white border border-navy/15 text-navy shadow-sm hover:border-royal hover:text-royal transition-colors flex items-center justify-center dark:bg-navy dark:text-sky"
            >
              <FiArrowUp className="w-4 h-4" />
            </motion.button>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {chatOpen && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              className="w-80 sm:w-96 rounded-card bg-white border border-navy/15 shadow-lg overflow-hidden dark:bg-navy dark:border-sky/25"
              role="dialog"
              aria-label="INSICLE Quick Assistant"
            >
              <div className="bg-navy text-white px-4 py-3 flex items-center justify-between">
                <div>
                  <p className="font-heading font-semibold text-sm">INSICLE Assistant</p>
                  <p className="text-[11px] text-ice/75">Quick answers</p>
                </div>
                <button
                  type="button"
                  onClick={() => setChatOpen(false)}
                  aria-label="Close assistant"
                  className="p-1.5 rounded-lg hover:bg-white/10"
                >
                  <FiX className="w-4 h-4" />
                </button>
              </div>

              <div className="p-4 max-h-60 overflow-y-auto space-y-2.5 bg-ice/35 dark:bg-navy-deep">
                {messages.map((m, idx) => (
                  <div key={idx} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div
                      className={`max-w-[85%] rounded-xl px-3.5 py-2 text-xs leading-relaxed ${
                        m.sender === 'user'
                          ? 'bg-royal text-white'
                          : 'bg-white border border-navy/10 text-navy dark:bg-navy dark:text-ice'
                      }`}
                    >
                      {m.text}
                    </div>
                  </div>
                ))}
              </div>

              <div className="px-3 py-2 bg-white border-t border-navy/10 dark:bg-navy dark:border-navy-light flex flex-wrap gap-1.5">
                {FAQ_BOT_ITEMS.map((item) => (
                  <button
                    key={item.q}
                    type="button"
                    onClick={() => handleFaqClick(item)}
                    className="text-[11px] font-medium px-2.5 py-1 rounded-lg bg-ice text-navy hover:bg-royal hover:text-white transition-colors dark:bg-navy-light dark:text-sky"
                  >
                    {item.q}
                  </button>
                ))}
                {onOpenDemo && (
                  <button
                    type="button"
                    onClick={() => {
                      setChatOpen(false);
                      onOpenDemo('');
                    }}
                    className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-navy text-white"
                  >
                    Request a Demo
                  </button>
                )}
              </div>

              <form
                onSubmit={handleCustomSend}
                className="flex items-center gap-2 p-2.5 border-t border-navy/10 bg-white dark:bg-navy dark:border-navy-light"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask a question..."
                  className="flex-1 text-xs px-3 py-2 rounded-lg border border-navy/15 bg-ice/30 text-navy focus:outline-none focus:ring-2 focus:ring-royal dark:bg-navy-deep dark:text-white"
                />
                <button
                  type="submit"
                  aria-label="Send message"
                  className="p-2 rounded-lg bg-royal text-white hover:bg-royal-hover transition-colors"
                >
                  <FiSend className="w-4 h-4" />
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => setChatOpen((prev) => !prev)}
          aria-label={chatOpen ? 'Close FAQ chat' : 'Open FAQ chat'}
          className="h-11 px-4 rounded-xl bg-navy text-white border border-sky/25 shadow-md flex items-center gap-2 font-heading font-semibold text-xs hover:bg-royal transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-royal"
        >
          <FiMessageCircle className="w-4 h-4" />
          <span className="hidden sm:inline">Help</span>
        </button>
      </div>
    </>
  );
}
