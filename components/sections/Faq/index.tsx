'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus, Shield } from 'lucide-react';
import type { FaqSectionData } from '../../types';

export default function Faq({ data }: { data: FaqSectionData }) {
  // First item open by default matching screenshot
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id={data.id} className={`relative py-12 sm:py-14 lg:py-16 ${data.bg_color || 'bg-[#f8fafc]'} overflow-hidden`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Two-Column Layout with Vertical Divider Line */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-0 items-start">
          
          {/* Left Column: Heading, Eyebrow & Dot Matrix (Fixed top-aligned, never moves on toggle) */}
          <div className="lg:col-span-5 lg:pr-14 lg:border-r border-slate-200/90 self-stretch">
            {/* Eyebrow: — 🛡️ FAQS — */}
            <div className="inline-flex items-center gap-2.5 mb-5">
              <span className="h-[2px] w-6 rounded-full bg-[#00bcd4]" />
              <div className="flex h-5 w-5 items-center justify-center rounded bg-[#0a192f] text-white shadow-sm">
                <Shield className="h-3 w-3 fill-white text-[#0a192f]" />
              </div>
              <span className="text-xs font-black tracking-widest text-[#0a192f] uppercase">
                {data.badge}
              </span>
              <span className="h-[2px] w-6 rounded-full bg-[#00bcd4]" />
            </div>

            {/* Heading */}
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0a192f] leading-[1.18] tracking-tight mb-5">
              {data.title_start}
              <br />
              <span className="text-[#00a2ea]">{data.title_highlight}</span>
            </h2>

            {/* Subtitle */}
            <p className="text-slate-500 text-sm sm:text-[15px] leading-relaxed max-w-sm mb-6 sm:mb-7">
              {data.description}
            </p>

            {/* Cyan Dot Matrix Grid Pattern (7 cols × 6 rows = 42 dots, statically positioned) */}
            <div className="hidden lg:grid grid-cols-7 gap-3 w-fit">
              {Array.from({ length: 42 }).map((_, i) => (
                <span
                  key={i}
                  className="h-1.5 w-1.5 rounded-full bg-[#00a2ea]/85 transition-opacity duration-300 hover:opacity-100"
                />
              ))}
            </div>
          </div>

          {/* Right Column: Accordion Cards */}
          <div className="lg:col-span-7 lg:pl-14 flex flex-col gap-3.5">
            {data.items.map((item, idx) => {
              const isOpen = openIndex === idx;

              return (
                <motion.div
                  key={item.question}
                  layout
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                  className={`rounded-[14px] border transition-all duration-200 overflow-hidden ${
                    isOpen
                      ? 'border-slate-200/90 shadow-sm'
                      : 'border-slate-200/90 bg-white hover:border-cyan-300 shadow-[0_1px_3px_rgba(0,0,0,0.03)]'
                  }`}
                >
                  {/* Card Header */}
                  <button
                    type="button"
                    onClick={() => toggle(idx)}
                    className={`w-full flex items-center justify-between px-6 sm:px-7 py-4 sm:py-4.5 text-left transition-colors duration-200 focus:outline-none ${
                      isOpen
                        ? 'bg-gradient-to-r from-[#020d1e] via-[#043366] to-[#009ee2] text-white shadow-sm'
                        : 'bg-white text-[#0a192f] hover:text-[#00a2ea]'
                    }`}
                  >
                    <span className="font-bold text-[15.5px] sm:text-[16.5px] tracking-tight pr-4 leading-snug">
                      {item.question}
                    </span>

                    {/* Toggle Icon: White minus on active gradient, Navy plus on collapsed */}
                    <div className="flex items-center justify-center shrink-0">
                      {isOpen ? (
                        <motion.div
                          initial={{ rotate: -90, opacity: 0 }}
                          animate={{ rotate: 0, opacity: 1 }}
                          exit={{ rotate: 90, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <Minus className="h-5 w-5 text-white stroke-[3]" />
                        </motion.div>
                      ) : (
                        <motion.div
                          initial={{ rotate: 90, opacity: 0 }}
                          animate={{ rotate: 0, opacity: 1 }}
                          exit={{ rotate: -90, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <Plus className="h-5 w-5 text-[#0a192f] stroke-[2.5]" />
                        </motion.div>
                      )}
                    </div>
                  </button>

                  {/* Card Content Drawer */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.04, 0.62, 0.23, 0.98] }}
                        className="overflow-hidden bg-white"
                      >
                        <div className="px-6 sm:px-7 py-5 text-slate-600 text-sm sm:text-[14.5px] leading-relaxed border-t border-slate-100">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
