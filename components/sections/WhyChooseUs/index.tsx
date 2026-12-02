'use client';

import { motion } from 'framer-motion';
import { Headphones, Layers, ShieldCheck } from 'lucide-react';
import type { WhyChooseUsSectionData } from '../../types';

export default function WhyChooseUs({ data }: { data: WhyChooseUsSectionData }) {
  const getFeatureIcon = (idx: number) => {
    switch (idx) {
      case 0:
        return <ShieldCheck className="h-5 w-5 text-[#00a2ea] stroke-[2.2]" />;
      case 1:
        return <Headphones className="h-5 w-5 text-[#00a2ea] stroke-[2.2]" />;
      case 2:
      default:
        return <Layers className="h-5 w-5 text-[#00a2ea] stroke-[2.2]" />;
    }
  };

  const imageFront = data.image_front || data.image || '/img/why-choose-consultant.webp';
  const imageBack = data.image_back || '/img/why-choose-engineer.webp';

  return (
    <section id={data.id} className={`relative py-12 sm:py-14 lg:py-16 ${data.bg_color || 'bg-[#f8fafc]'} overflow-hidden`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          
          {/* Left Column: Heading, Subtitle & Highlights Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            {/* Eyebrow Badge Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200/90 shadow-[0_1px_4px_rgba(0,0,0,0.04)] mb-5">
              <div className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#00a2ea] text-white">
                <span className="h-1.5 w-1.5 rounded-full bg-white" />
              </div>
              <span className="text-xs font-bold text-[#0a192f] tracking-tight">
                {data.eyebrow}
              </span>
            </div>

            {/* Heading */}
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-[#0a192f] leading-[1.18] tracking-tight mb-4">
              {data.title_start}
              <br />
              {data.title_mid}{' '}
              <span className="text-[#00a2ea]">{data.title_highlight}</span>
            </h2>

            {/* Description */}
            <p className="text-slate-500 text-sm sm:text-[15.5px] leading-relaxed mb-7 max-w-xl">
              {data.description}
            </p>

            {/* Feature Card */}
            <div className="rounded-[24px] bg-white p-6 sm:p-7 border border-slate-200/90 shadow-[0_2px_14px_rgba(0,0,0,0.03)] flex flex-col sm:flex-row items-center gap-6 sm:gap-8 max-w-xl">
              
              {/* Circular Gauge: 95% Client Trust */}
              <div className="flex flex-col items-center justify-center shrink-0">
                <div className="relative flex h-28 w-28 items-center justify-center rounded-full">
                  <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 36 36">
                    {/* Background track */}
                    <path
                      className="text-[#e2eaf2]"
                      strokeWidth="3.2"
                      stroke="currentColor"
                      fill="none"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                    {/* Animated Progress Arc with vibrant cyan gradient */}
                    <motion.path
                      initial={{ strokeDasharray: '0, 100' }}
                      whileInView={{ strokeDasharray: '95, 100' }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, ease: 'easeOut', delay: 0.2 }}
                      strokeWidth="3.2"
                      strokeLinecap="round"
                      stroke="url(#gaugeCyanGradient)"
                      fill="none"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                    <defs>
                      <linearGradient id="gaugeCyanGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#00a2ea" />
                        <stop offset="100%" stopColor="#00d4ff" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="text-center relative z-10 flex flex-col items-center">
                    <span className="text-[26px] font-extrabold text-[#0a192f] leading-none mb-1">
                      {data.metric_value}
                    </span>
                    <span className="text-[11px] font-medium text-slate-500 leading-tight">
                      {data.metric_label}
                    </span>
                  </div>
                </div>
              </div>

              {/* Vertical Divider Line */}
              <div className="hidden sm:block h-20 w-[1px] bg-slate-300/80" />

              {/* 3 Features with horizontal dividers */}
              <div className="flex flex-col w-full sm:flex-1">
                {data.features.map((feature, idx) => (
                  <div key={feature}>
                    <div className="flex items-center gap-3.5 py-2.5">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#e0f2fe] shrink-0 text-[#00a2ea] shadow-xs">
                        {getFeatureIcon(idx)}
                      </div>
                      <span className="text-sm sm:text-[15px] font-bold text-[#0a192f]">
                        {feature}
                      </span>
                    </div>
                    {idx < data.features.length - 1 && (
                      <div className="h-[1px] bg-slate-200/80 w-full" />
                    )}
                  </div>
                ))}
              </div>

            </div>

          </motion.div>

          {/* Right Column: Dual Images with Cyan Accent L-Brackets & Dot Matrix */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="lg:col-span-5 relative"
          >
            {/* Center-Top Cyan Dot Matrix Grid (6 cols × 6 rows = 36 dots) */}
            <div className="absolute -top-6 left-1 sm:-left-6 z-0 grid grid-cols-6 gap-2.5 pointer-events-none">
              {Array.from({ length: 36 }).map((_, i) => (
                <span key={i} className="h-1.5 w-1.5 rounded-full bg-[#00a2ea]/80" />
              ))}
            </div>

            {/* Dual Images Container - Padded so outer cyan curved corners never clip on mobile */}
            <div className="relative flex items-center justify-center sm:justify-end px-4 sm:px-5 pt-7 pb-7">
              
              {/* Back Image (Image 2: Engineer in Server Room) */}
              <div className="relative group ml-auto z-0">
                {/* Top-Right Cyan L-Bracket */}
                <div className="absolute -top-3 -right-3 w-20 h-20 sm:w-24 sm:h-24 rounded-tr-[32px] sm:rounded-tr-[36px] border-t-[4px] border-r-[4px] sm:border-t-[5px] sm:border-r-[5px] border-[#00a2ea] pointer-events-none z-10" />

                <div className="w-[185px] sm:w-[240px] lg:w-[255px] h-[260px] sm:h-[340px] lg:h-[360px] rounded-[24px] sm:rounded-[26px] overflow-hidden shadow-xl border-2 border-white bg-slate-900 transition-transform duration-300 group-hover:scale-[1.01]">
                  <img
                    src={imageBack}
                    alt="Cybersecurity Engineer"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>

              {/* Front Image (Image 1: Consultant with Shield Hologram) */}
              <div className="absolute left-4 sm:left-5 lg:left-2 bottom-3 sm:bottom-2 z-10 group">
                {/* Bottom-Left Cyan L-Bracket */}
                <div className="absolute -bottom-3 -left-3 w-20 h-20 sm:w-24 sm:h-24 rounded-bl-[32px] sm:rounded-bl-[36px] border-b-[4px] border-l-[4px] border-[#00a2ea] pointer-events-none z-20" />

                <div className="w-[185px] sm:w-[240px] lg:w-[255px] h-[260px] sm:h-[340px] lg:h-[360px] rounded-[24px] sm:rounded-[26px] overflow-hidden shadow-2xl border-2 border-white bg-slate-900 transition-transform duration-300 group-hover:scale-[1.02]">
                  <img
                    src={imageFront}
                    alt="Cybersecurity Consultant"
                    className="w-full h-full object-cover object-[55%_35%]"
                  />
                </div>
              </div>

            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}
