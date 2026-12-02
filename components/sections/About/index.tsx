'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { AboutSectionData } from '../../types';

export default function About({ data }: { data: AboutSectionData }) {
  return (
    <section id={data.id} className={`relative py-12 sm:py-14 lg:py-16 ${data.bg_color || 'bg-[#f8fafc]'} overflow-hidden`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Visual Photo Collage with Dual L-Brackets & Rotating Badge */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="lg:col-span-6 relative"
          >
            <div className="relative mx-auto max-w-[480px] lg:max-w-none pt-3 pb-4 px-3 sm:px-0 sm:pl-10">
              
              {/* Rotating Circular "ABOUT US" Badge */}
              <div className="absolute top-0 left-0 sm:left-4 z-30">
                <div className="relative flex h-28 w-28 sm:h-32 sm:w-32 items-center justify-center rounded-full bg-white shadow-xl border border-slate-100">
                  
                  {/* Rotating Circular Text SVG */}
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 16, ease: 'linear' }}
                    className="absolute inset-0 flex items-center justify-center select-none"
                  >
                    <svg viewBox="0 0 100 100" className="h-full w-full">
                      <path
                        id="aboutCirclePath"
                        d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                        fill="none"
                      />
                      <text className="text-[9.5px] font-black uppercase tracking-[0.24em] fill-[#0a192f]">
                        <textPath href="#aboutCirclePath" startOffset="0%">
                          {data.rotating_text || 'ABOUT US • ABOUT US • ABOUT US •'}
                        </textPath>
                      </text>
                    </svg>
                  </motion.div>

                  {/* Center Cyan Circle with Up-Right Arrow */}
                  <div className="relative z-10 flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-[#00a2ea] text-white shadow-md hover:scale-105 transition-transform duration-200">
                    <ArrowUpRight className="h-6 w-6 sm:h-7 sm:w-7 stroke-[2.5]" />
                  </div>

                </div>
              </div>

              {/* Main Team Photo with Top-Right Cyan & Bottom-Left Navy Brackets */}
              <div className="relative ml-auto w-[82%] sm:w-[80%] z-10 group">
                
                {/* Top-Right Cyan L-Bracket */}
                <div className="absolute -top-3.5 -right-3.5 w-24 h-24 rounded-tr-[36px] border-t-[5px] border-r-[5px] border-[#00a2ea] pointer-events-none z-20" />

                {/* Bottom-Left Dark Navy L-Bracket */}
                <div className="absolute -bottom-3.5 -left-3.5 w-24 h-24 rounded-bl-[32px] border-b-[5px] border-l-[5px] border-[#0a192f] pointer-events-none z-20" />

                <div className="relative rounded-[28px] sm:rounded-[32px] overflow-hidden shadow-2xl border-2 border-white bg-slate-900 aspect-[4/5] transition-transform duration-300 group-hover:scale-[1.01]">
                  <img
                    src={data.image_team}
                    alt="CyberIQ Cybersecurity Specialists"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>

              {/* Secondary Overlapping Analyst Photo */}
              <div className="absolute bottom-2 sm:bottom-0 left-0 sm:left-4 z-20 group">
                <div className="w-[155px] sm:w-[190px] lg:w-[210px] h-[195px] sm:h-[240px] lg:h-[260px] rounded-[24px] sm:rounded-[28px] overflow-hidden shadow-2xl border-4 border-white bg-slate-900 transition-transform duration-300 group-hover:scale-[1.02]">
                  <img
                    src={data.image_analyst}
                    alt="CyberIQ Security Analyst"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>

            </div>
          </motion.div>

          {/* Right Column: Heading, Subtitle & 2 Feature Highlights */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="lg:col-span-6 lg:pl-6"
          >
            {/* Eyebrow: — ABOUT OUR COMPANY */}
            <div className="inline-flex items-center gap-2.5 mb-5">
              <span className="h-[2px] w-6 rounded-full bg-[#00a2ea]" />
              <span className="text-xs font-black tracking-widest text-[#0a192f] uppercase">
                {data.eyebrow}
              </span>
            </div>

            {/* Heading */}
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-[#0a192f] leading-[1.18] tracking-tight mb-5">
              {data.title_start}
              <br />
              <span className="text-[#00a2ea]">{data.title_highlight}</span>{' '}
              {data.title_end}
            </h2>

            {/* Description */}
            <p className="text-slate-500 text-sm sm:text-[15.5px] leading-relaxed mb-6 sm:mb-8 max-w-xl">
              {data.description}
            </p>

            {/* Dynamic Feature Badges from data.json */}
            <div className="flex flex-wrap items-center gap-8 sm:gap-10 pt-2">
              {data.features.map((feature, fIdx) => (
                <div key={feature.title} className="contents">
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-[18px] bg-[#e6f4fc] border border-cyan-100/60 shadow-xs shrink-0">
                      {feature.icon === 'laptop' ? (
                        <svg
                          className="h-7 w-7 text-[#0a192f]"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <rect width="18" height="12" x="3" y="4" rx="2" />
                          <line x1="2" x2="22" y1="20" y2="20" />
                          <path d="M12 14s3-1.5 3-4V7.5L12 6.5 9 7.5V10c0 2.5 3 4 3 4z" />
                        </svg>
                      ) : (
                        <svg
                          className="h-7 w-7 text-[#0a192f]"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
                          <rect x="9.5" y="11" width="5" height="4" rx="1" />
                          <path d="M10.5 11V9.5a1.5 1.5 0 0 1 3 0V11" />
                        </svg>
                      )}
                    </div>
                    <div>
                      <h4 className="font-extrabold text-[16px] text-[#0a192f] leading-snug">
                        {feature.title.includes(' ') ? (
                          <>
                            {feature.title.split(' ')[0]}
                            <br />
                            {feature.title.split(' ').slice(1).join(' ')}
                          </>
                        ) : (
                          feature.title
                        )}
                      </h4>
                    </div>
                  </div>

                  {fIdx < data.features.length - 1 && (
                    <div className="hidden sm:block h-12 w-[1px] bg-slate-200/90" />
                  )}
                </div>
              ))}
            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}
