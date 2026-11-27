import { ArrowRight } from 'lucide-react';
import type { HeroSectionData } from '../../types';

export default function Hero({ data }: { data: HeroSectionData }) {
  return (
    <section id={data.id} className="relative pt-6 pb-12 lg:pt-8 lg:pb-16 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          
          {/* Left Card: Dark Tech Command Center */}
          <div className="rounded-[28px] sm:rounded-[36px] bg-[#051329] p-8 sm:p-12 lg:p-14 flex flex-col justify-between relative overflow-hidden shadow-xl min-h-[460px] lg:min-h-[520px]">
            {/* Glowing cyan digital wave overlay at bottom */}
            <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-[#00bcd4]/20 via-transparent to-transparent" />
            <div className="absolute -bottom-16 -right-16 w-80 h-80 rounded-full bg-[#00bcd4]/15 blur-3xl pointer-events-none" />

            {/* Content Top */}
            <div className="relative z-10">
              {/* Pill Eyebrow */}
              <div className="inline-flex items-center gap-2 mb-6">
                <span className="h-[1px] w-5 bg-cyan-400" />
                <span className="text-[11px] sm:text-xs font-bold tracking-widest text-cyan-400 uppercase">
                  {data.badge}
                </span>
                <span className="h-[1px] w-5 bg-cyan-400" />
              </div>

              {/* Headline */}
              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-white leading-[1.18] tracking-tight mb-5">
                {data.title_part1}
                <br />
                {data.title_part2}
                <br />
                <span className="text-[#00c8ff]">{data.title_highlight}</span>{' '}
                {data.title_part3}
              </h1>

              {/* Subtitle */}
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-lg mb-8">
                {data.description}
              </p>
            </div>

            {/* Content Bottom / CTA */}
            <div className="relative z-10 pt-2">
              <a
                href={data.button_href}
                className="group inline-flex items-center gap-3 rounded-full bg-[#00bcd4] hover:bg-[#00acc1] px-6 py-3 text-sm sm:text-base font-semibold text-white shadow-lg shadow-cyan-500/25 transition-all duration-200"
              >
                <span>{data.button_text}</span>
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#00bcd4] transition-transform duration-200 group-hover:translate-x-1">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </a>
            </div>

            {/* Bottom Cyber Wave Mesh Accent */}
            <div className="absolute bottom-0 right-0 left-0 h-16 pointer-events-none bg-gradient-to-t from-[#00bcd4]/10 to-transparent opacity-60" />
          </div>

          {/* Right Card: SOC Analysts with Glowing Holographic HUD */}
          <div className="rounded-[28px] sm:rounded-[36px] overflow-hidden relative shadow-xl min-h-[380px] lg:min-h-[520px] bg-[#030d1d] group">
            <img
              src={data.image}
              alt="CyberIQ Security Operations Center"
              className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
            />
            {/* Subtle tech border gradient */}
            <div className="absolute inset-0 rounded-[28px] sm:rounded-[36px] ring-1 ring-inset ring-white/10 pointer-events-none" />
          </div>

        </div>
      </div>
    </section>
  );
}
