import type { ReactNode } from 'react';
import { ChevronRight, Mail, MapPin, Phone } from 'lucide-react';
import type { FooterData } from '../../types';

export default function Footer({ data }: { data: FooterData }) {
  const getSocialIcon = (name: string): ReactNode => {
    const n = name.toLowerCase();
    if (n.includes('facebook')) {
      return (
        <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      );
    }
    if (n.includes('twitter') || n.includes('x')) {
      return (
        <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    }
    if (n.includes('linkedin')) {
      return (
        <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      );
    }
    if (n.includes('instagram')) {
      return (
        <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      );
    }
    return (
      <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    );
  };

  return (
    <footer className="relative bg-[#041124] text-white pt-10 sm:pt-12 pb-6 overflow-hidden">
      {/* Top Cyan Neon Horizon Glow Line */}
      <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#00bcd4]/60 to-transparent shadow-[0_0_16px_rgba(0,188,212,0.8)] z-20" />

      {/* Panoramic Glowing Cyber Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-bottom bg-no-repeat opacity-85 pointer-events-none"
        style={{ backgroundImage: `url('${data.bg_image || '/img/footer-bg.webp'}')` }}
      />

      {/* Top Contrast Overlay to guarantee 100% crystal-clear readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#041124]/90 via-[#041124]/65 to-transparent pointer-events-none" />

      {/* Ambient Radial Cyber Glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-cyan-500/10 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full bg-sky-500/10 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* All 4 Columns in One Row with Clean Vertical Dividers */}
        <div className="flex flex-col lg:flex-row items-stretch gap-8 lg:gap-0">

          {/* Column 1: Brand Info (32% width) - Increased Logo Size */}
          <div className="w-full lg:w-[32%] lg:pr-8 lg:border-r border-slate-700/60 flex flex-col justify-start">
            <a href="#home" className="inline-block mb-3.5 focus:outline-none group">
              <img
                src={data.logo}
                alt={data.logo_text}
                className="h-16 sm:h-20 w-auto max-w-[290px] object-contain transition-transform duration-200 group-hover:scale-[1.02]"
              />
            </a>
            <p className="text-slate-300 text-sm sm:text-[14.5px] leading-relaxed max-w-xs">
              {data.description}
            </p>
          </div>

          {/* Column 2: Quick Links (20% width) */}
          <div className="w-full lg:w-[20%] lg:px-8 lg:border-r border-slate-700/60 flex flex-col justify-start">
            <h4 className="text-base sm:text-lg font-bold text-white tracking-tight">
              {data.quick_links_title}
            </h4>
            {/* Cyan Underline Bar */}
            <span className="block h-[2.5px] w-9 rounded-full bg-[#00bcd4] mt-1.5 mb-4" />

            <ul className="space-y-2.5">
              {data.quick_links.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm text-slate-300 hover:text-[#00bcd4] transition-colors"
                  >
                    <ChevronRight className="h-3.5 w-3.5 text-[#00bcd4] stroke-[2.5] transition-transform duration-200 group-hover:translate-x-1" />
                    <span>{link.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Our Solutions (20% width) */}
          <div className="w-full lg:w-[20%] lg:px-8 lg:border-r border-slate-700/60 flex flex-col justify-start">
            <h4 className="text-base sm:text-lg font-bold text-white tracking-tight">
              {data.solutions_title}
            </h4>
            {/* Cyan Underline Bar */}
            <span className="block h-[2.5px] w-9 rounded-full bg-[#00bcd4] mt-1.5 mb-4" />

            <ul className="space-y-2.5">
              {data.solutions_links.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm text-slate-300 hover:text-[#00bcd4] transition-colors"
                  >
                    <ChevronRight className="h-3.5 w-3.5 text-[#00bcd4] stroke-[2.5] transition-transform duration-200 group-hover:translate-x-1" />
                    <span>{link.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Info (28% width) */}
          <div className="w-full lg:w-[28%] lg:pl-8 flex flex-col justify-start">
            <h4 className="text-base sm:text-lg font-bold text-white tracking-tight">
              {data.contact_info_title}
            </h4>
            {/* Cyan Underline Bar */}
            <span className="block h-[2.5px] w-9 rounded-full bg-[#00bcd4] mt-1.5 mb-4" />

            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#092244]/90 text-[#00bcd4] border border-cyan-500/30 shrink-0 shadow-[0_0_12px_rgba(0,188,212,0.12)]">
                  <MapPin className="h-3.5 w-3.5" />
                </div>
                <span>{data.location}</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#092244]/90 text-[#00bcd4] border border-cyan-500/30 shrink-0 shadow-[0_0_12px_rgba(0,188,212,0.12)]">
                  <Phone className="h-3.5 w-3.5" />
                </div>
                <a
                  href={`tel:${data.phone.replace(/\s+/g, '')}`}
                  className="hover:text-[#00bcd4] transition-colors"
                >
                  {data.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#092244]/90 text-[#00bcd4] border border-cyan-500/30 shrink-0 shadow-[0_0_12px_rgba(0,188,212,0.12)]">
                  <Mail className="h-3.5 w-3.5" />
                </div>
                <a
                  href={`mailto:${data.email}`}
                  className="hover:text-[#00bcd4] transition-colors"
                >
                  {data.email}
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Full-width Divider Line with Reduced Margin */}
        <div className="h-[1px] w-full bg-slate-700/60 mt-8 sm:mt-10 mb-5" />

        {/* Bottom Bar: Copyright on Left & Social Media Icons on Right */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-300 text-xs sm:text-sm font-medium tracking-normal text-center sm:text-left">
            {data.copyright}
          </p>

          {data.socials && data.socials.length > 0 && (
            <div className="flex items-center gap-2.5 pr-14 sm:pr-16 md:pr-20">
              {data.socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-[#092244]/90 text-slate-300 hover:text-white hover:bg-[#00bcd4] border border-cyan-500/30 hover:border-[#00bcd4] shadow-[0_0_10px_rgba(0,188,212,0.12)] transition-all duration-200 hover:scale-110"
                >
                  {getSocialIcon(social.name)}
                </a>
              ))}
            </div>
          )}
        </div>

      </div>
    </footer>
  );
}
