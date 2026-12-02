'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowRight,
  Shield,
  ShieldCheck,
  User,
  Layers,
  ChevronDown,
  Check,
} from 'lucide-react';
import type { ContactSectionData } from '../../types';

export default function Contact({ data }: { data: ContactSectionData }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDropdownOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setDropdownOpen(false);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: '',
        message: '',
      });
    }, 5000);
  };

  return (
    <section
      id={data.id}
      className={`relative py-12 sm:py-14 lg:py-16 ${data.bg_color || 'bg-white'} overflow-hidden`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Dark Cyber Command Consultation Form */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6 rounded-[28px] bg-[#051329] p-6 sm:p-8 text-white shadow-xl border border-slate-800 relative"
          >
            {/* Clipped Ambient Glow */}
            <div className="absolute inset-0 overflow-hidden rounded-[28px] pointer-events-none">
              <div className="absolute -bottom-16 -right-16 w-64 h-64 rounded-full bg-[#00bcd4]/15 blur-3xl" />
            </div>

            <div className="relative z-10 mb-5 pb-4 border-b border-white/10">
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#092244] border border-cyan-500/35 text-[10px] font-bold text-[#00c8ff] uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00bcd4] animate-pulse" />
                  {data.form.badge}
                </span>
                <span className="text-[11px] font-semibold text-cyan-300/90">
                  {data.form.sla_badge}
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white leading-tight">
                {data.form.title}
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-300">
                {data.form.subtitle}
              </p>
            </div>

            {submitted ? (
              <div className="relative z-10 p-6 rounded-2xl bg-[#00bcd4]/10 border border-[#00bcd4]/35 text-center space-y-2 my-6">
                <div className="w-12 h-12 rounded-full bg-[#00bcd4]/20 text-[#00c8ff] mx-auto flex items-center justify-center">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h4 className="text-base font-bold text-white">
                  {data.form.success_title}
                </h4>
                <p className="text-xs sm:text-sm text-cyan-100">
                  {data.form.success_message}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="relative z-20 space-y-3.5">
                {/* Row 1: Full Name & Work Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="relative">
                    <User className="w-4 h-4 text-cyan-400/80 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder={data.form.name_placeholder}
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-[#0a192f] border border-slate-700/80 text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none focus:border-[#00bcd4] transition-colors"
                    />
                  </div>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-cyan-400/80 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder={data.form.email_placeholder}
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-[#0a192f] border border-slate-700/80 text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none focus:border-[#00bcd4] transition-colors"
                    />
                  </div>
                </div>

                {/* Row 2: Phone & Custom Security Service Dropdown */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="relative">
                    <Phone className="w-4 h-4 text-cyan-400/80 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder={data.form.phone_placeholder}
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-[#0a192f] border border-slate-700/80 text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none focus:border-[#00bcd4] transition-colors"
                    />
                  </div>

                  <div className="relative" ref={dropdownRef}>
                    <button
                      type="button"
                      onClick={() => setDropdownOpen((prev) => !prev)}
                      aria-expanded={dropdownOpen}
                      aria-haspopup="listbox"
                      className={`w-full pl-10 pr-9 py-2.5 rounded-xl bg-[#0a192f] border text-left text-xs sm:text-sm transition-all cursor-pointer flex items-center justify-between ${
                        dropdownOpen
                          ? 'border-[#00bcd4] ring-2 ring-[#00bcd4]/20'
                          : 'border-slate-700/80 hover:border-cyan-500/60'
                      }`}
                    >
                      <Layers className="w-4 h-4 text-cyan-400/80 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <span
                        className={`truncate ${
                          formData.service ? 'text-white font-medium' : 'text-slate-400'
                        }`}
                      >
                        {formData.service || data.form.service_placeholder}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-cyan-400 absolute right-3 top-1/2 -translate-y-1/2 transition-transform duration-200 pointer-events-none ${
                          dropdownOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    <AnimatePresence>
                      {dropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: -6, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -6, scale: 0.98 }}
                          transition={{ duration: 0.16, ease: 'easeOut' }}
                          role="listbox"
                          className="absolute left-0 right-0 mt-1.5 z-50 rounded-xl bg-[#061830] border border-cyan-500/40 shadow-2xl p-1.5 space-y-0.5"
                        >
                          {data.form.service_options.map((opt, idx) => {
                            const selected = formData.service === opt;
                            return (
                              <button
                                key={idx}
                                type="button"
                                role="option"
                                aria-selected={selected}
                                onClick={() => {
                                  setFormData({ ...formData, service: opt });
                                  setDropdownOpen(false);
                                }}
                                className={`w-full text-left px-3 py-2 rounded-lg text-xs sm:text-[13px] flex items-center justify-between gap-2 transition-all cursor-pointer ${
                                  selected
                                    ? 'bg-gradient-to-r from-[#00b4d8] to-[#0284c7] text-white font-semibold'
                                    : 'text-slate-200 hover:bg-[#0b274b] hover:text-[#00c8ff]'
                                }`}
                              >
                                <span className="truncate">{opt}</span>
                                {selected && <Check className="w-3.5 h-3.5 shrink-0" />}
                              </button>
                            );
                          })}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Row 3: Message */}
                <div>
                  <textarea
                    rows={3}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder={data.form.message_placeholder}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0a192f] border border-slate-700/80 text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none focus:border-[#00bcd4] transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="group w-full inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#00b4d8] via-[#0284c7] to-[#009ee2] py-3 px-6 text-sm font-bold text-white shadow-lg shadow-cyan-500/25 hover:opacity-95 transition-all cursor-pointer"
                >
                  <span>{data.form.submit_button}</span>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#04244c] transition-transform duration-200 group-hover:translate-x-1">
                    <ArrowRight className="h-3.5 w-3.5 stroke-[2.5]" />
                  </span>
                </button>
              </form>
            )}
          </motion.div>

          {/* Right Column: Eyebrow, Heading & Direct Security Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6 space-y-5"
          >
            <div>
              {/* Eyebrow matching FAQ & Testimonials */}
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

              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0a192f] leading-[1.18] tracking-tight mb-3">
                {data.title_start}{' '}
                <span className="text-[#00a2ea] block sm:inline">
                  {data.title_highlight}
                </span>
              </h2>

              <p className="text-slate-500 text-sm sm:text-[15.5px] leading-relaxed">
                {data.subtitle}
              </p>
            </div>

            {/* Direct Security Contact Channels */}
            <div className="space-y-3">
              <a
                href={data.info.phone_href}
                className="flex items-center gap-4 p-4 rounded-2xl bg-[#f8fafc] border border-slate-200/90 hover:border-[#00bcd4] transition-all group"
              >
                <div className="w-11 h-11 rounded-xl bg-[#e0f2fe] text-[#00a2ea] flex items-center justify-center shrink-0 group-hover:bg-[#00bcd4] group-hover:text-white transition-colors">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                    {data.info.phone_title}
                  </div>
                  <div className="text-base font-extrabold text-[#0a192f] group-hover:text-[#00a2ea] transition-colors">
                    {data.info.phone}
                  </div>
                </div>
              </a>

              <a
                href={data.info.email_href}
                className="flex items-center gap-4 p-4 rounded-2xl bg-[#f8fafc] border border-slate-200/90 hover:border-[#00bcd4] transition-all group"
              >
                <div className="w-11 h-11 rounded-xl bg-[#e0f2fe] text-[#00a2ea] flex items-center justify-center shrink-0 group-hover:bg-[#00bcd4] group-hover:text-white transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                    {data.info.email_title}
                  </div>
                  <div className="text-base font-extrabold text-[#0a192f] group-hover:text-[#00a2ea] transition-colors">
                    {data.info.email}
                  </div>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-[#f8fafc] border border-slate-200/90">
                <div className="w-11 h-11 rounded-xl bg-[#e0f2fe] text-[#00a2ea] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                    {data.info.address_title}
                  </div>
                  <div className="text-base font-extrabold text-[#0a192f]">
                    {data.info.address}
                  </div>
                  <div className="text-xs text-slate-500 font-medium flex items-center gap-1.5 mt-0.5">
                    <Clock className="w-3.5 h-3.5 text-[#00a2ea] shrink-0" />
                    <span>{data.info.hours}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* SLA Badges */}
            <div className="grid grid-cols-3 gap-3 pt-1">
              {data.info.badges.map((b, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-[#f0f9ff] border border-cyan-200/70 text-center"
                >
                  <div className="text-[10px] font-bold text-[#00a2ea] uppercase tracking-wider">
                    {b.label}
                  </div>
                  <div className="text-xs font-extrabold text-[#0a192f] mt-0.5">
                    {b.text}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
