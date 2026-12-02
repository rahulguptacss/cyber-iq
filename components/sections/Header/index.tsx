'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import type { HeaderData } from '../../types';

export default function Header({ data }: { data: HeaderData }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(data.links[0]?.href ?? '#home');
  const isClickScrolling = useRef(false);
  const touchStartY = useRef<number | null>(null);

  const scrollTo = useCallback((href: string, updateUrl = true) => {
    setActive(href);
    isClickScrolling.current = true;
    setOpen(false);

    const id = href.replace('#', '');
    const headerOffset = 76;

    if (updateUrl && typeof window !== 'undefined' && href.startsWith('#')) {
      window.history.pushState(null, '', href);
    }

    if (id === 'home' || id === '') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const el = document.getElementById(id);
      if (el) {
        const elementPosition = el.getBoundingClientRect().top;
        const offsetPosition =
          elementPosition + (window.pageYOffset || document.documentElement.scrollTop) - headerOffset;
        window.scrollTo({
          top: Math.max(0, offsetPosition),
          behavior: 'smooth',
        });
      }
    }

    window.setTimeout(() => {
      isClickScrolling.current = false;
    }, 900);
  }, []);

  // Support direct hash navigation & browser back/forward buttons
  useEffect(() => {
    const syncHash = () => {
      const hash = window.location.hash;
      if (hash && hash !== '#') {
        scrollTo(hash, false);
      }
    };

    if (window.location.hash) {
      window.setTimeout(syncHash, 100);
    }

    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, [scrollTo]);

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

  // Track active link on scroll (Note: do NOT toggle body.style.overflow on mobile open so scroll position never jumps to Home)
  useEffect(() => {
    const handleScroll = () => {
      if (isClickScrolling.current) return;

      const scrollY = window.pageYOffset || document.documentElement.scrollTop;
      const windowHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      const contactSection = document.getElementById('contact');
      if (contactSection && contactSection.getBoundingClientRect().top <= 180) {
        setActive('#contact');
        return;
      }

      if (scrollY + windowHeight >= docHeight - 80) {
        const lastLink = data.links[data.links.length - 1];
        if (lastLink) {
          setActive(lastLink.href);
          return;
        }
      }

      if (scrollY < 120) {
        setActive(data.links[0]?.href ?? '#home');
        return;
      }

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
            className="flex items-center focus:outline-none py-1"
          >
            <img
              src={data.logo}
              alt={data.logo_text}
              className="h-11 sm:h-12 md:h-[50px] max-h-[52px] w-auto object-contain"
            />
          </a>

          <span className="hidden lg:block h-7 w-[1.5px] bg-slate-300/80 ml-5 mr-3" />
        </div>

        {/* Center: Desktop Nav Links */}
        <nav className="hidden items-center gap-5 xl:gap-7 lg:flex">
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
                className={`group relative py-2 text-[14px] xl:text-[15px] font-semibold tracking-normal transition-colors duration-200 whitespace-nowrap shrink-0 ${
                  on ? 'text-[#00bcd4]' : 'text-slate-800 hover:text-[#00bcd4]'
                }`}
              >
                <span>{link.name}</span>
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

        {/* Right: Contact Us Pill Button */}
        <div className="hidden lg:flex items-center shrink-0">
          <a
            href={data.button_href}
            onClick={(e) => {
              e.preventDefault();
              scrollTo(data.button_href);
            }}
            className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#00b4d8] via-[#0284c7] to-[#04244c] pl-5 pr-2 py-2 text-sm font-bold text-white shadow-md shadow-cyan-500/20 hover:shadow-lg hover:shadow-cyan-500/30 transition-all duration-200 hover:opacity-95 whitespace-nowrap"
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
            onClick={(e) => {
              e.stopPropagation();
              setOpen((prev) => !prev);
            }}
            aria-label="Toggle navigation menu"
            aria-expanded={open}
            className="p-2 text-slate-800 hover:text-[#00bcd4] focus:outline-none cursor-pointer"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Overlay & Backdrop */}
      {open && (
        <>
          <div
            onClick={() => setOpen(false)}
            className="fixed inset-0 top-[76px] z-40 bg-slate-900/40 backdrop-blur-xs lg:hidden transition-opacity duration-200"
            aria-hidden="true"
          />

          <div
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            className="fixed inset-x-0 top-[76px] z-50 bg-white border-t border-slate-100 shadow-2xl lg:hidden max-h-[calc(100dvh-76px)] overflow-y-auto overscroll-contain transition-all duration-200"
            style={{ WebkitOverflowScrolling: 'touch', touchAction: 'pan-y' }}
          >
            <div
              onClick={() => setOpen(false)}
              className="flex items-center justify-center pt-2.5 pb-1 cursor-pointer select-none group"
              title="Drag up or tap to close"
            >
              <span className="h-1.5 w-12 rounded-full bg-slate-300 group-hover:bg-[#00bcd4] transition-colors" />
            </div>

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
          </div>
        </>
      )}
    </header>
  );
}
