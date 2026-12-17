import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { FiArrowLeft, FiCalendar, FiClock, FiLink, FiLinkedin, FiTwitter, FiUser } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import PageHero from '../components/common/PageHero';
import Toast from '../components/common/Toast';
import NotFoundPage from './NotFoundPage';
import { siteConfig } from '../data/siteConfig';

export default function BlogPostPage() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    let active = true;
    const apiBase = import.meta.env.VITE_API_URL || '/api';

    fetch(`${apiBase}/blogs/${slug}`)
      .then((res) => {
        if (!res.ok) throw new Error('Not found in API');
        return res.json();
      })
      .then((data) => {
        if (active) setPost(data?.blog || siteConfig.blogs.find((b) => b.slug === slug) || null);
      })
      .catch(() => {
        if (active) setPost(siteConfig.blogs.find((b) => b.slug === slug) || null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="container-shell section-padding max-w-3xl space-y-4 animate-pulse">
        <div className="h-8 w-2/3 bg-ice rounded-lg" />
        <div className="h-4 w-1/3 bg-ice rounded" />
        <div className="h-48 w-full bg-ice rounded-card mt-6" />
      </div>
    );
  }

  if (!post) return <NotFoundPage />;

  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setToast({ type: 'success', message: 'Article link copied to clipboard.' });
    } catch {
      setToast({ type: 'error', message: 'Could not copy link.' });
    }
  };

  return (
    <>
      <Helmet>
        <title>{post.title} | INSICLE Blog</title>
        <meta name="description" content={post.excerpt} />
      </Helmet>

      <PageHero
        badge={post.category}
        title={post.title}
        subtitle={post.excerpt}
        breadcrumbs={[{ label: 'Blog', to: '/blog' }, { label: post.category }]}
      />

      <article className="section-padding bg-white dark:bg-navy-deep">
        <div className="container-shell max-w-3xl">
          {/* Meta & Share Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-ice dark:border-navy-light">
            <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-brand-text dark:text-ice/80">
              <span className="inline-flex items-center gap-1.5">
                <FiUser className="w-4 h-4 text-royal dark:text-sky" /> {post.author}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <FiCalendar className="w-4 h-4 text-royal dark:text-sky" /> {post.date}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <FiClock className="w-4 h-4 text-royal dark:text-sky" /> {post.readingTime}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={copyLink}
                aria-label="Copy article link"
                className="p-2 rounded-lg bg-ice text-navy hover:bg-royal hover:text-white transition-colors dark:bg-navy dark:text-sky"
              >
                <FiLink className="w-4 h-4" />
              </button>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
                target="_blank"
                rel="noreferrer"
                aria-label="Share on LinkedIn"
                className="p-2 rounded-lg bg-ice text-navy hover:bg-royal hover:text-white transition-colors dark:bg-navy dark:text-sky"
              >
                <FiLinkedin className="w-4 h-4" />
              </a>
              <a
                href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(
                  post.title
                )}`}
                target="_blank"
                rel="noreferrer"
                aria-label="Share on X"
                className="p-2 rounded-lg bg-ice text-navy hover:bg-royal hover:text-white transition-colors dark:bg-navy dark:text-sky"
              >
                <FiTwitter className="w-4 h-4" />
              </a>
              <a
                href={`https://wa.me/?text=${encodeURIComponent(`${post.title} ${shareUrl}`)}`}
                target="_blank"
                rel="noreferrer"
                aria-label="Share on WhatsApp"
                className="p-2 rounded-lg bg-ice text-navy hover:bg-royal hover:text-white transition-colors dark:bg-navy dark:text-sky"
              >
                <FaWhatsapp className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Body Content */}
          <div className="space-y-6 text-base text-navy/90 dark:text-ice/90 leading-relaxed">
            {post.content?.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-ice dark:border-navy-light flex items-center justify-between">
            <Link to="/blog" className="btn-outline">
              <FiArrowLeft className="w-4 h-4" />
              <span>All Articles</span>
            </Link>
            <Link to="/contact" className="btn-primary">
              Talk to Our Team
            </Link>
          </div>
        </div>
      </article>

      <Toast toast={toast} onClose={() => setToast(null)} />
    </>
  );
}
