import { Database, Globe, Palette, Server } from 'lucide-react';
import { STACK_CONTENT, STACK_MARQUEE_ITEMS } from '../data/portfolio';
import { MarqueeStrip } from './MarqueeStrip';

const STACK_ICONS = [Globe, Server, Database, Palette];

export function Stack() {
  return (
    <section
      id="stack"
      className="relative overflow-hidden bg-[#EFF3F8] pt-20 sm:pt-28 lg:pt-36"
    >
      <span
        aria-hidden="true"
        className="parallax-num pointer-events-none select-none font-['Space_Grotesk'] font-bold text-[160px] sm:text-[240px] lg:text-[320px] leading-none text-[#E8EDFB] absolute -top-6 right-4 lg:right-12"
      >
        {STACK_CONTENT.sectionNumber}
      </span>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pb-16 sm:pb-24 lg:pb-28">
        <div className="reveal-up flex flex-col gap-3 max-w-4xl mb-12 lg:mb-16">
          <span className="font-['JetBrains_Mono'] text-[12px] sm:text-[13px] font-medium text-[#1D3FBF] uppercase tracking-wide">
            {STACK_CONTENT.eyebrow}
          </span>
          <h2 className="font-['Space_Grotesk'] font-bold text-[clamp(2.5rem,5.5vw,5.5rem)] leading-[0.98] tracking-[-0.03em] text-[#1D3FBF] text-balance">
            {STACK_CONTENT.title}
          </h2>
          <p className="font-['Inter'] text-[16px] leading-[1.6] sm:text-[18px] text-[#475569] max-w-2xl text-pretty">
            {STACK_CONTENT.subtitle}
          </p>
        </div>

        {/* Category Grid with Large Interactive-Style Chips */}
        <div className="reveal-stagger grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {STACK_CONTENT.groups.map((group, index) => {
            const Icon = STACK_ICONS[index] ?? Globe;
            return (
              <div
                key={group.id}
                className="reveal-card flex flex-col gap-4 pt-6 border-t border-[#D5DCE8]"
              >
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-[12px] bg-[#1D3FBF] text-[#D9F24A] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-['Space_Grotesk'] font-bold text-[22px] sm:text-[24px] leading-[1.2] text-[#0A2540]">
                    {group.title}
                  </h3>
                </div>

                <ul className="flex flex-wrap gap-3 pt-1">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="px-4 py-2.5 rounded-[12px] bg-[#FFFFFF] border border-[#D5DCE8] hover:border-[#1D3FBF] hover:bg-[#E8EDFB] transition-colors duration-150 font-['Space_Grotesk'] font-semibold text-[16px] text-[#0A2540]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>

      {/* Reversed Second Marquee Strip */}
      <MarqueeStrip items={STACK_MARQUEE_ITEMS} direction="right" theme="tint" />
    </section>
  );
}
