'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';
import type { HeaderData } from '../../types';

export default function Header({ data }: { data: HeaderData }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(data.links[0]?.href ?? '#home');
  const isClickScrolling = useRef(false);
  const touchStartY = useRef<number | null>(null);

  const scrollTo = (href: string) => {
    setActive(href);
    isClickScrolling.current = true;
    setOpen(false);
    document.body.style.overflow = '';

    const id = href.replace('#', '');
    const headerOffset = 76;

    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const el = document.getElementById(id);
      if (el) {
        const elementPosition = el.getBoundingClientRect().top;
        const offsetPosition =
          elementPosition + (window.pageYOffset || document.documentElement.scrollTop) - headerOffset;
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth',
        });
      }
    }

    window.setTimeout(() => {
      isClickScrolling.current = false;
    }, 900);
  };

  // Close menu on screen resize to desktop or on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Lock body scroll when mobile drawer is open so dragging/swiping scrolls the menu smoothly
  useEffect(() => {
    if (open) {
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prevOverflow;
      };
    }
  }, [open]);

  // Track active link on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (isClickScrolling.current) return;

      const scrollY = window.pageYOffset || document.documentElement.scrollTop;
      const windowHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      // If scrolled near the bottom, activate the last link (FAQs)
      if (scrollY + windowHeight >= docHeight - 80) {
        const lastLink = data.links[data.links.length - 1];
        if (lastLink) {
          setActive(lastLink.href);
          return;
        }
      }

      // If near the top, activate the first link (Home)
      if (scrollY < 120) {
        setActive(data.links[0]?.href ?? '#home');
        return;
      }

      // Determine active section based on scroll offset
      const headerOffset = 160;
      let currentActive = data.links[0]?.href ?? '#home';

      for (let i = 0; i < data.links.length; i++) {
        const link = data.links[i];
        const sectionId = link.href.replace('#', '');
        const section = document.getElementById(sectionId);
        if (section) {
          const rect = section.getBoundingClientRect();
          if (rect.top <= headerOffset) {
            currentActive = link.href;
          }
        }
      }

      setActive(currentActive);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [data.links]);

  // Swipe up to dismiss gesture handling for mobile drawer
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartY.current === null) return;
    const currentY = e.touches[0].clientY;
    const diff = currentY - touchStartY.current;

    // If dragged upward by more than 50px when at the top of the menu, close it
    if (e.currentTarget.scrollTop <= 0 && diff < -50) {
      setOpen(false);
      touchStartY.current = null;
    }
  };

  const handleTouchEnd = () => {
    touchStartY.current = null;
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-[0_2px_14px_rgba(0,0,0,0.04)] border-b border-slate-100">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Left: Logo & Vertical Divider Line */}
        <div className="flex items-center">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('#home');
            }}
            className="flex items-center focus:outline-none py-1 group"
          >
            <img
              src={data.logo}
              alt={data.logo_text}
              className="h-11 sm:h-12 md:h-[50px] max-h-[52px] w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]"
            />
          </a>

          {/* Vertical Divider Line next to Logo */}
          <span className="hidden lg:block h-7 w-[1.5px] bg-slate-300/80 ml-5 mr-3" />
        </div>

        {/* Center: Desktop Nav Links with Hover Underline & Active Scroll Highlight */}
        <nav className="hidden items-center gap-6 xl:gap-8 lg:flex">
          {data.links.map((link) => {
            const on = active === link.href;
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(link.href);
                }}
                className={`group relative py-2 text-[15px] font-semibold tracking-normal transition-colors duration-200 ${
                  on ? 'text-[#00bcd4]' : 'text-slate-800 hover:text-[#00bcd4]'
                }`}
              >
                <span>{link.name}</span>

                {/* Underline bar */}
                <span
                  className={`absolute bottom-0 left-0 h-[2.5px] rounded-full bg-[#00bcd4] transition-all duration-200 ease-out ${
                    on
                      ? 'w-full opacity-100'
                      : 'w-0 opacity-0 group-hover:w-full group-hover:opacity-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Right: Pill Button with Cyan-to-Navy Gradient & Arrow Icon Circle */}
        <div className="hidden lg:flex items-center">
          <a
            href={data.button_href}
            onClick={(e) => {
              e.preventDefault();
              scrollTo(data.button_href);
            }}
            className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#00b4d8] via-[#0284c7] to-[#04244c] pl-5 pr-2 py-2 text-sm font-bold text-white shadow-md shadow-cyan-500/20 hover:shadow-lg hover:shadow-cyan-500/30 transition-all duration-200 hover:opacity-95"
          >
            <span className="tracking-tight">{data.button_text}</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#04244c] shadow-sm transition-transform duration-200 group-hover:translate-x-0.5">
              <ArrowRight className="h-4 w-4 stroke-[2.5]" />
            </span>
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex lg:hidden items-center">
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label="Toggle navigation menu"
            className="p-2 text-slate-800 hover:text-[#00bcd4] focus:outline-none cursor-pointer"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Overlay & Backdrop with full drag / scroll support */}
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop: Tap or drag backdrop to close */}
            <motion.div
              key="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 top-[76px] z-40 bg-slate-900/40 backdrop-blur-xs lg:hidden"
            />

            {/* Mobile Drawer: Fixed overlay, fully draggable / scrollable on touch */}
            <motion.div
              key="mobile-drawer"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              className="fixed inset-x-0 top-[76px] z-50 bg-white border-t border-slate-100 shadow-2xl lg:hidden max-h-[calc(100dvh-76px)] overflow-y-auto overscroll-contain"
              style={{ WebkitOverflowScrolling: 'touch', touchAction: 'pan-y' }}
            >
              {/* Drag Pill Handle */}
              <div
                onClick={() => setOpen(false)}
                className="flex items-center justify-center pt-2.5 pb-1 cursor-pointer select-none group"
                title="Drag up or tap to close"
              >
                <span className="h-1.5 w-12 rounded-full bg-slate-300 group-hover:bg-[#00bcd4] transition-colors" />
              </div>

              {/* Navigation Links */}
              <div className="flex flex-col gap-2 px-6 pt-2 pb-6">
                {data.links.map((link) => {
                  const on = active === link.href;
                  return (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollTo(link.href);
                      }}
                      className={`relative rounded-xl px-4 py-2.5 text-base font-semibold transition-colors cursor-pointer select-none ${
                        on
                          ? 'bg-cyan-50 text-[#00bcd4]'
                          : 'text-slate-800 hover:bg-slate-50 hover:text-[#00bcd4]'
                      }`}
                    >
                      <span>{link.name}</span>
                      {on && (
                        <span className="absolute left-0 top-2 bottom-2 w-1 rounded-r-full bg-[#00bcd4]" />
                      )}
                    </a>
                  );
                })}

                {/* Contact Us CTA Button in mobile drawer */}
                <div className="pt-4 mt-2 border-t border-slate-100">
                  <a
                    href={data.button_href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(data.button_href);
                    }}
                    className="flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#00b4d8] to-[#04244c] py-3 text-center text-sm font-bold text-white shadow-md cursor-pointer hover:opacity-95 transition-opacity"
                  >
                    <span>{data.button_text}</span>
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#04244c]">
                      <ArrowRight className="h-3.5 w-3.5 stroke-[2.5]" />
                    </span>
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
