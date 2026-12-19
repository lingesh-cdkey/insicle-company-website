import React, { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import 'swiper/css';
import 'swiper/css/pagination';
import Reveal from '../common/Reveal';
import { siteConfig } from '../../data/siteConfig';

export default function TestimonialsSection() {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  return (
    <section className="section-padding bg-white dark:bg-navy-deep">
      <div className="container-shell">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-xl space-y-2">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-royal dark:text-sky">
                06 / Client Feedback
              </p>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold tracking-[-0.02em] text-navy dark:text-white">
                Trusted by <span className="font-serif italic font-normal text-royal dark:text-sky">Operations</span> &amp; Tech Leaders
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                ref={prevRef}
                type="button"
                aria-label="Previous testimonial"
                className="w-10 h-10 rounded-lg border border-sky/35 bg-white text-navy hover:bg-royal hover:text-white hover:border-royal transition-colors flex items-center justify-center dark:bg-navy dark:border-sky/25 dark:text-sky"
              >
                <FiChevronLeft className="w-5 h-5" />
              </button>
              <button
                ref={nextRef}
                type="button"
                aria-label="Next testimonial"
                className="w-10 h-10 rounded-lg border border-sky/35 bg-white text-navy hover:bg-royal hover:text-white hover:border-royal transition-colors flex items-center justify-center dark:bg-navy dark:border-sky/25 dark:text-sky"
              >
                <FiChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </Reveal>

        <Reveal direction="scale" delay={0.08}>
          <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            spaceBetween={24}
            slidesPerView={1}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            autoplay={{ delay: 5500, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            navigation={{ prevEl: prevRef.current, nextEl: nextRef.current }}
            onBeforeInit={(swiper) => {
              swiper.params.navigation.prevEl = prevRef.current;
              swiper.params.navigation.nextEl = nextRef.current;
            }}
            className="insicle-swiper pb-12"
          >
            {siteConfig.testimonials.map((t) => (
              <SwiperSlide key={t.author} className="h-auto">
                <article className="h-full rounded-card border border-sky/30 border-t-2 border-t-royal bg-gradient-to-b from-ice/50 to-white p-7 flex flex-col justify-between shadow-blue-sm dark:from-navy dark:to-navy-deep dark:border-sky/25">
                  <p className="text-sm sm:text-base text-navy/90 dark:text-ice/90 leading-relaxed mb-6">
                    &ldquo;{t.quote}&rdquo;
                  </p>

                  <div className="pt-4 border-t border-sky/20 dark:border-sky/15">
                    <h3 className="text-sm font-heading font-bold text-navy dark:text-white">{t.author}</h3>
                    <p className="text-xs text-royal dark:text-sky mt-0.5">{t.role}</p>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </Reveal>
      </div>
    </section>
  );
}
