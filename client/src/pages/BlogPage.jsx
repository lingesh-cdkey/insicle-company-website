import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { FiArrowRight, FiCalendar, FiClock } from 'react-icons/fi';
import PageHero from '../components/common/PageHero';
import Reveal from '../components/common/Reveal';
import SkeletonCard from '../components/common/SkeletonCard';
import { siteConfig } from '../data/siteConfig';

const POSTS_PER_PAGE = 6;

export default function BlogPage() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('All');
  const [page, setPage] = useState(1);

  useEffect(() => {
    let active = true;
    const apiBase = import.meta.env.VITE_API_URL || '/api';

    fetch(`${apiBase}/blogs`)
      .then((res) => {
        if (!res.ok) throw new Error('API unavailable');
        return res.json();
      })
      .then((data) => {
        if (active) {
          setBlogs(Array.isArray(data?.blogs) && data.blogs.length > 0 ? data.blogs : siteConfig.blogs);
        }
      })
      .catch(() => {
        if (active) setBlogs(siteConfig.blogs);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const categories = useMemo(() => {
    const set = new Set(blogs.map((b) => b.category));
    return ['All', ...Array.from(set)];
  }, [blogs]);

  const filtered = useMemo(() => {
    return category === 'All' ? blogs : blogs.filter((b) => b.category === category);
  }, [blogs, category]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / POSTS_PER_PAGE));
  const paginated = filtered.slice((page - 1) * POSTS_PER_PAGE, page * POSTS_PER_PAGE);

  return (
    <>
      <Helmet>
        <title>Engineering &amp; Digital Insights Blog | INSICLE</title>
        <meta
          name="description"
          content="Read practical guides from INSICLE engineers on React architecture, applied AI automation, BI analytics, and mobile apps."
        />
      </Helmet>

      <PageHero
        badge="Insights"
        title="Technology & Growth Perspectives"
        subtitle="Field notes from our Chennai engineering, AI, and product strategy teams."
        breadcrumbs={[{ label: 'Blog' }]}
      />

      <section className="section-padding bg-white dark:bg-navy-deep">
        <div className="container-shell">
          <div className="flex flex-wrap items-center gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setCategory(cat);
                  setPage(1);
                }}
                className={`px-4 py-2 rounded-xl text-xs font-heading font-semibold transition-colors ${
                  category === cat
                    ? 'bg-royal text-white'
                    : 'bg-ice text-navy hover:bg-sky/20 dark:bg-navy dark:text-ice'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {loading ? (
            <SkeletonCard count={3} />
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {paginated.map((post, idx) => (
                  <Reveal key={post.slug} delay={idx * 0.05}>
                    <article className="h-full card-surface p-6 flex flex-col justify-between border-t-2 border-t-royal hover:border-royal transition-colors">
                      <div>
                        <div className="flex items-center justify-between gap-3 mb-4 text-xs text-brand-text dark:text-ice/75">
                          <span className="font-heading font-semibold text-royal dark:text-sky">
                            {post.category}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <FiClock className="w-3.5 h-3.5" /> {post.readingTime}
                          </span>
                        </div>

                        <h2 className="text-xl font-heading font-bold text-navy dark:text-white mb-2.5 leading-snug">
                          <Link to={`/blog/${post.slug}`} className="hover:text-royal dark:hover:text-sky transition-colors">
                            {post.title}
                          </Link>
                        </h2>
                        <p className="text-sm text-brand-text dark:text-ice/75 leading-relaxed mb-6">
                          {post.excerpt}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-navy/10 dark:border-sky/15 flex items-center justify-between">
                        <span className="text-xs text-brand-text dark:text-ice/70 inline-flex items-center gap-1.5">
                          <FiCalendar className="w-3.5 h-3.5" /> {post.date} • {post.author}
                        </span>
                        <Link
                          to={`/blog/${post.slug}`}
                          className="inline-flex items-center gap-1 text-sm font-heading font-semibold text-royal hover:text-navy dark:text-sky"
                        >
                          <span>Read</span>
                          <FiArrowRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>

              {totalPages > 1 && (
                <div className="mt-12 flex items-center justify-center gap-2">
                  {Array.from({ length: totalPages }).map((_, i) => {
                    const num = i + 1;
                    return (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setPage(num)}
                        className={`w-10 h-10 rounded-xl font-heading font-semibold text-sm transition-colors ${
                          page === num
                            ? 'bg-royal text-white'
                            : 'bg-ice text-navy hover:bg-sky/25 dark:bg-navy dark:text-ice'
                        }`}
                      >
                        {num}
                      </button>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
}
