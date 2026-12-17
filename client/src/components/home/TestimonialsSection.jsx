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
              <p className="text-xs font-heading font-semibold uppercase tracking-[0.18em] text-royal dark:text-sky">
                Client Feedback
              </p>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold text-navy dark:text-white">
                Trusted by Operations &amp; Tech Leaders
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                ref={prevRef}
                type="button"
                aria-label="Previous testimonial"
                className="w-10 h-10 rounded-lg border border-navy/15 bg-white text-navy hover:border-royal hover:text-royal transition-colors flex items-center justify-center dark:bg-navy dark:border-sky/25 dark:text-sky"
              >
                <FiChevronLeft className="w-5 h-5" />
              </button>
              <button
                ref={nextRef}
                type="button"
                aria-label="Next testimonial"
                className="w-10 h-10 rounded-lg border border-navy/15 bg-white text-navy hover:border-royal hover:text-royal transition-colors flex items-center justify-center dark:bg-navy dark:border-sky/25 dark:text-sky"
              >
                <FiChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </Reveal>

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
              <article className="h-full rounded-card border border-navy/10 bg-ice/30 p-7 flex flex-col justify-between dark:bg-navy dark:border-sky/20">
                <p className="text-sm sm:text-base text-navy/90 dark:text-ice/90 leading-relaxed mb-6">
                  &ldquo;{t.quote}&rdquo;
                </p>

                <div className="pt-4 border-t border-navy/10 dark:border-sky/15">
                  <h3 className="text-sm font-heading font-bold text-navy dark:text-white">{t.author}</h3>
                  <p className="text-xs text-brand-text dark:text-ice/70 mt-0.5">{t.role}</p>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
