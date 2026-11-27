'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield } from 'lucide-react';
import type { ServicesSectionData } from '../../types';

export default function Services({ data }: { data: ServicesSectionData }) {
  // Card 2 (index 1) is active by default matching the screenshot
  const [activeCard, setActiveCard] = useState<number>(1);

  const renderServiceIcon = (icon: string, isActive: boolean) => {
    const strokeColor = isActive ? '#ffffff' : '#0a192f';

    switch (icon) {
      case 'radar':
      case 'threat-detection':
        // Card 1: Shield with magnifying glass
        return (
          <svg
            className="h-8 w-8 transition-transform duration-300 group-hover:scale-105"
            viewBox="0 0 24 24"
            fill="none"
            stroke={strokeColor}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
            <circle cx="11" cy="11" r="3" />
            <path d="m16 16-2.5-2.5" />
          </svg>
        );

      case 'laptop-shield':
      case 'endpoint-security':
        // Card 2: Laptop with padlock on screen
        return (
          <svg
            className="h-8 w-8 transition-transform duration-300 group-hover:scale-105"
            viewBox="0 0 24 24"
            fill="none"
            stroke={strokeColor}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect width="18" height="12" x="3" y="4" rx="2" />
            <line x1="2" x2="22" y1="20" y2="20" />
            <rect width="6" height="4" x="9" y="10" rx="1" />
            <path d="M10 10V8a2 2 0 0 1 4 0v2" />
          </svg>
        );

      case 'network-firewall':
      case 'firewall':
        // Card 3: Brick firewall with flame
        return (
          <svg
            className="h-8 w-8 transition-transform duration-300 group-hover:scale-105"
            viewBox="0 0 24 24"
            fill="none"
            stroke={strokeColor}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 2c.6 1.3 1.5 2.3 1.5 3.7 0 1.5-1 2.4-1.5 3.3-.5-.9-1.5-1.8-1.5-3.3 0-1.4.9-2.4 1.5-3.7z" />
            <rect x="3" y="10" width="18" height="11" rx="1" />
            <line x1="3" y1="14" x2="21" y2="14" />
            <line x1="3" y1="18" x2="21" y2="18" />
            <line x1="9" y1="10" x2="9" y2="14" />
            <line x1="15" y1="10" x2="15" y2="14" />
            <line x1="6" y1="14" x2="6" y2="18" />
            <line x1="12" y1="14" x2="12" y2="18" />
            <line x1="18" y1="14" x2="18" y2="18" />
            <line x1="9" y1="18" x2="9" y2="21" />
            <line x1="15" y1="18" x2="15" y2="21" />
          </svg>
        );

      case 'database-lock':
      case 'data-encryption':
        // Card 4: Cylinder database with padlock
        return (
          <svg
            className="h-8 w-8 transition-transform duration-300 group-hover:scale-105"
            viewBox="0 0 24 24"
            fill="none"
            stroke={strokeColor}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <ellipse cx="12" cy="5" rx="8" ry="3" />
            <path d="M4 5v5c0 1.2 3.6 2.5 7 2.9" />
            <path d="M4 10v5c0 1.2 3.6 2.5 7 2.9" />
            <path d="M20 5v4" />
            <rect x="13" y="12" width="8" height="9" rx="1.5" />
            <path d="M15 12V9.5a2 2 0 0 1 4 0V12" />
          </svg>
        );

      case 'cloud-shield':
      case 'cloud-security':
        // Card 5: Cloud with padlock
        return (
          <svg
            className="h-8 w-8 transition-transform duration-300 group-hover:scale-105"
            viewBox="0 0 24 24"
            fill="none"
            stroke={strokeColor}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M6 16.5A5.5 5.5 0 0 1 7.2 6.1 7 7 0 0 1 19.5 8a5 5 0 0 1 1.5 9.5" />
            <rect x="9" y="13" width="8" height="8" rx="1.5" />
            <path d="M11 13v-2a2 2 0 0 1 4 0v2" />
          </svg>
        );

      case 'settings-alert':
      case 'incident-response':
      default:
        // Card 6: Gear/cog with alert triangle
        return (
          <svg
            className="h-8 w-8 transition-transform duration-300 group-hover:scale-105"
            viewBox="0 0 24 24"
            fill="none"
            stroke={strokeColor}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 2a10 10 0 0 0-4.5 1.1L8.5 5l-2.1 1.2-1.3-1.6A10 10 0 0 0 2 12c0 2 .6 3.8 1.6 5.4l1.6-1.3 2.1 1.2-1 2.3A10 10 0 0 0 12 22" />
            <circle cx="12" cy="12" r="3" />
            <path d="m14 11 5 8.5H9L14 11z" />
            <line x1="14" y1="14" x2="14" y2="16" />
            <circle cx="14" cy="17.5" r="0.5" fill="currentColor" />
          </svg>
        );
    }
  };

  return (
    <section id={data.id} className={`relative py-12 sm:py-14 lg:py-16 ${data.bg_color || 'bg-[#f0f6fb]'} overflow-hidden`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          {/* Eyebrow: — 🛡️ OUR SERVICES — */}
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
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-[#0a192f] leading-[1.18] tracking-tight">
            {data.title_start}
            <br />
            {data.title_mid}{' '}
            <span className="text-[#00a2ea]">{data.title_highlight}</span>
          </h2>
        </div>

        {/* 6 Services Grid (3 cols × 2 rows) */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 lg:gap-8"
          onMouseLeave={() => setActiveCard(1)}
        >
          {data.items.map((item, idx) => {
            const isActive = activeCard === idx;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: 'easeOut' }}
                onMouseEnter={() => setActiveCard(idx)}
                className={`relative rounded-[28px] p-8 sm:p-9 transition-all duration-300 flex flex-col justify-start overflow-hidden group cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-br from-[#02132b] via-[#052b57] to-[#0096c7] text-white shadow-xl shadow-cyan-900/15 border-transparent'
                    : 'bg-white text-[#0a192f] border border-slate-200/90 shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:shadow-lg hover:border-cyan-200'
                }`}
              >
                {/* Glowing Cyber Wave Texture at bottom of active card */}
                {isActive && (
                  <div className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none overflow-hidden select-none">
                    <svg
                      className="w-full h-full opacity-70"
                      viewBox="0 0 300 120"
                      preserveAspectRatio="none"
                      fill="none"
                    >
                      <path
                        d="M0,80 C60,40 120,100 180,60 C240,20 270,80 300,50 L300,120 L0,120 Z"
                        fill="url(#cyanWaveGrad1)"
                      />
                      <path
                        d="M0,95 C70,60 140,110 210,75 C260,50 280,90 300,70 L300,120 L0,120 Z"
                        fill="url(#cyanWaveGrad2)"
                        opacity="0.6"
                      />
                      <defs>
                        <linearGradient id="cyanWaveGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#00d4ff" stopOpacity="0.45" />
                          <stop offset="100%" stopColor="#0077b6" stopOpacity="0.1" />
                        </linearGradient>
                        <linearGradient id="cyanWaveGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.35" />
                          <stop offset="100%" stopColor="#0284c7" stopOpacity="0.55" />
                        </linearGradient>
                      </defs>
                    </svg>
                  </div>
                )}

                {/* Icon Container */}
                <div
                  className={`w-16 h-16 rounded-[20px] flex items-center justify-center mb-6 transition-all duration-300 ${
                    isActive
                      ? 'bg-white/10 border border-white/20 backdrop-blur-md shadow-inner'
                      : 'bg-[#e6f4fc] border border-cyan-100/60'
                  }`}
                >
                  {renderServiceIcon(item.icon, isActive)}
                </div>

                {/* Title */}
                <h3
                  className={`text-xl sm:text-[21px] font-extrabold mb-3 tracking-tight leading-snug transition-colors duration-200 ${
                    isActive ? 'text-white' : 'text-[#0a192f]'
                  }`}
                >
                  {item.title}
                </h3>

                {/* Description */}
                <p
                  className={`text-sm sm:text-[14.5px] leading-relaxed transition-colors duration-200 ${
                    isActive ? 'text-cyan-100/90' : 'text-slate-500'
                  }`}
                >
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
