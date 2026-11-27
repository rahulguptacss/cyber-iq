'use client';

import { useEffect, useState } from 'react';
import { ChevronUp } from 'lucide-react';
import type { BackToTopData } from '../../types';

export default function BackToTop({ data }: { data: BackToTopData }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!show) return null;

  return (
    <button
      type="button"
      aria-label={data.aria_label}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-[#00bcd4] hover:bg-[#00acc1] text-white shadow-xl shadow-cyan-500/30 transition-all duration-200 hover:-translate-y-1 focus:outline-none"
    >
      <ChevronUp className="h-6 w-6 stroke-[2.5]" />
    </button>
  );
}
