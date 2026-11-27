'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Shield, Star } from 'lucide-react';
import type { TestimonialsSectionData } from '../../types';

export default function Testimonials({ data }: { data: TestimonialsSectionData }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [visibleCards, setVisibleCards] = useState(3);

  // Responsive card count detection
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setVisibleCards(3);
      } else if (window.innerWidth >= 768) {
        setVisibleCards(2);
      } else {
        setVisibleCards(1);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Auto-slide every 4 seconds
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % data.items.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isPaused, data.items.length]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? data.items.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % data.items.length);
  };

  // Extended array to enable seamless wrap-around sliding
  const extendedItems = [...data.items, ...data.items, ...data.items];

  return (
    <section id={data.id} className={`relative py-12 sm:py-14 lg:py-16 ${data.bg_color || 'bg-[#eef5fc]'} overflow-hidden`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Eyebrow, Heading & Subtitle */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          {/* Eyebrow: — 🛡️ TESTIMONIALS — */}
          <div className="inline-flex items-center gap-2.5 mb-4">
            <span className="h-[2px] w-6 rounded-full bg-[#00bcd4]" />
            <div className="flex h-5 w-5 items-center justify-center rounded bg-[#0a192f] text-white shadow-sm">
              <Shield className="h-3 w-3 fill-white text-[#0a192f]" />
            </div>
            <span className="text-xs font-black tracking-widest text-[#0a192f] uppercase">
              {data.eyebrow}
            </span>
            <span className="h-[2px] w-6 rounded-full bg-[#00bcd4]" />
          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-[#0a192f] leading-[1.18] tracking-tight mb-4">
            {data.title_start}{' '}
            <span className="text-[#00a2ea]">{data.title_highlight}</span>
          </h2>

          {/* Subtitle */}
          <p className="text-slate-500 text-sm sm:text-[15.5px] leading-relaxed max-w-2xl mx-auto">
            {data.subtitle}
          </p>
        </div>

        {/* Carousel Outer Wrapper with Left & Right Navigation Arrows */}
        <div className="relative px-2 sm:px-4">
          
          {/* Left Arrow Button */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous testimonial"
            className="absolute -left-2 sm:-left-4 lg:-left-6 top-1/2 -translate-y-1/2 z-20 flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-white border border-slate-200/90 text-[#0a192f] shadow-[0_4px_16px_rgba(0,0,0,0.08)] hover:bg-[#00a2ea] hover:text-white hover:border-[#00a2ea] hover:shadow-cyan-500/30 transition-all duration-300 focus:outline-none cursor-pointer group"
          >
            <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6 stroke-[2.2] group-hover:-translate-x-0.5 transition-transform" />
          </button>

          {/* Right Arrow Button */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next testimonial"
            className="absolute -right-2 sm:-right-4 lg:-right-6 top-1/2 -translate-y-1/2 z-20 flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-white border border-slate-200/90 text-[#0a192f] shadow-[0_4px_16px_rgba(0,0,0,0.08)] hover:bg-[#00a2ea] hover:text-white hover:border-[#00a2ea] hover:shadow-cyan-500/30 transition-all duration-300 focus:outline-none cursor-pointer group"
          >
            <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6 stroke-[2.2] group-hover:translate-x-0.5 transition-transform" />
          </button>

          {/* Carousel Track Container */}
          <div
            className="relative overflow-hidden"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <motion.div
              className="flex -mx-3.5"
              animate={{
                x: `-${currentIndex * (100 / visibleCards)}%`,
              }}
              transition={{
                duration: 0.65,
                ease: [0.25, 1, 0.5, 1],
              }}
            >
              {extendedItems.map((item, idx) => (
                <div
                  key={`${item.id}-${idx}`}
                  className="w-full md:w-1/2 lg:w-1/3 px-3.5 shrink-0"
                >
                  {/* Testimonial Card matching screenshot */}
                  <div className="relative rounded-[22px] bg-white p-7 sm:p-8 border border-slate-200/90 shadow-[0_2px_14px_rgba(0,0,0,0.03)] hover:shadow-lg transition-all duration-300 h-full flex flex-col justify-between overflow-hidden group">
                    
                    {/* Left Cyan Vertical Indicator Bar */}
                    <span className="absolute left-0 top-[52%] -translate-y-1/2 w-[3px] h-9 bg-[#00a2ea] rounded-r-full" />

                    {/* Bottom-Right Soft Cyan Decorative Swoosh */}
                    <div className="absolute -bottom-10 -right-10 w-36 h-36 rounded-full bg-gradient-to-tl from-[#e0f2fe]/80 via-[#f0f9ff]/40 to-transparent pointer-events-none" />
                    <svg
                      className="absolute bottom-0 right-0 w-28 h-16 pointer-events-none opacity-25"
                      viewBox="0 0 100 60"
                      fill="none"
                    >
                      <path
                        d="M0 60 C40 55 65 35 100 0 L100 60 Z"
                        fill="#38bdf8"
                      />
                    </svg>

                    {/* Card Content Top Area */}
                    <div>
                      {/* Top Row: Avatar + Name/Date + Double Quote */}
                      <div className="flex items-center justify-between gap-4 mb-6">
                        <div className="flex items-center gap-3.5">
                          <div className="relative shrink-0">
                            <img
                              src={item.avatar}
                              alt={item.name}
                              className="h-14 w-14 rounded-full object-cover ring-2 ring-[#00a2ea] ring-offset-2 ring-offset-white shadow-sm"
                            />
                          </div>
                          <div>
                            <h3 className="font-bold text-[16.5px] text-[#0a192f] leading-snug">
                              {item.name}
                            </h3>
                            <p className="text-xs text-slate-400 font-medium mt-0.5">
                              {item.date || item.role}
                            </p>
                          </div>
                        </div>

                        {/* Modern Double Quote Icon */}
                        <svg
                          className="h-8 w-8 text-[#bae6fd] shrink-0 select-none group-hover:text-[#7dd3fc] transition-colors"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179zm10 0C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179z" />
                        </svg>
                      </div>

                      {/* Rating Stars: 5 Vibrant Blue Stars */}
                      <div className="flex items-center gap-1 mb-5">
                        {Array.from({ length: item.rating }).map((_, starIdx) => (
                          <Star
                            key={starIdx}
                            className="h-4 w-4 fill-[#0080ff] text-[#0080ff]"
                          />
                        ))}
                      </div>

                      {/* Quote Text */}
                      <p className="text-slate-700 text-sm sm:text-[14.5px] leading-relaxed">
                        &ldquo;{item.quote}&rdquo;
                      </p>
                    </div>

                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Carousel Pagination Dots */}
        <div className="flex items-center justify-center gap-2.5 mt-7 sm:mt-8">
          {data.items.map((_, dotIdx) => {
            const isActive = currentIndex % data.items.length === dotIdx;

            return (
              <button
                key={dotIdx}
                type="button"
                onClick={() => setCurrentIndex(dotIdx)}
                aria-label={`Go to slide ${dotIdx + 1}`}
                className={`transition-all duration-300 rounded-full focus:outline-none cursor-pointer ${
                  isActive
                    ? 'w-2.5 h-2.5 bg-[#00a2ea] scale-110 shadow-sm'
                    : 'w-2.5 h-2.5 bg-slate-300/80 hover:bg-slate-400'
                }`}
              />
            );
          })}
        </div>

      </div>
    </section>
  );
}
