import { useState } from 'react';
import { ArrowRight, Code2 } from 'lucide-react';
import { ABOUT_CONTENT, HERO_CONTENT, HERO_MARQUEE_ITEMS } from '../data/portfolio';
import { MarqueeStrip } from './MarqueeStrip';

export function Hero() {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="inicio" className="bg-[#F8FAFC] overflow-x-clip">
      <div className="min-h-[calc(100svh-4rem)] lg:min-h-[calc(100svh-5rem)] flex flex-col justify-between">
        <div className="max-w-[1380px] w-full mx-auto px-5 sm:px-8 lg:px-12 pt-8 pb-12 sm:pt-12 lg:pt-14 lg:pb-16 flex-1 flex items-center">
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-6 relative">
            {/* Left / Overlapping Giant Typography */}
            <div className="lg:col-span-8 relative z-20 flex flex-col gap-6 sm:gap-7">
              <div className="inline-flex items-center gap-2.5 self-start px-3.5 py-2 rounded-full bg-[#FFFFFF] border border-[#D5DCE8] shadow-card-float">
                <span
                  className="w-2.5 h-2.5 rounded-full bg-[#D9F24A] border border-[#0F172A]/25 animate-pulse shrink-0"
                  aria-hidden="true"
                />
                <span className="font-['JetBrains_Mono'] text-[12px] font-medium text-[#0A2540] uppercase tracking-wide">
                  {HERO_CONTENT.statusLabel}
                </span>
              </div>

              <h1 className="font-['Space_Grotesk'] font-bold text-[clamp(2.75rem,7.6vw,8.75rem)] leading-[0.95] tracking-[-0.04em] text-[#0A2540]">
                {HERO_CONTENT.titleLines.map((line) => {
                  const hasHighlight = line.includes(HERO_CONTENT.highlightWord);
                  if (!hasHighlight) {
                    return (
                      <span key={line} className="block overflow-hidden pb-1">
                        <span className="hero-line-inner block">{line}</span>
                      </span>
                    );
                  }

                  const [before, after] = line.split(HERO_CONTENT.highlightWord);
                  return (
                    <span key={line} className="block overflow-hidden pb-2">
                      <span className="hero-line-inner block">
                        {before}
                        <mark className="bg-[#D9F24A] text-[#0F172A] px-2.5 sm:px-4 rounded-[8px] inline-block">
                          {HERO_CONTENT.highlightWord}
                        </mark>
                        {after}
                      </span>
                    </span>
                  );
                })}
              </h1>

              <p className="font-['Inter'] text-[16px] leading-[1.6] sm:text-[18px] text-[#475569] max-w-xl text-pretty">
                {HERO_CONTENT.subtitle}
              </p>

              <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 pt-1">
                <a
                  href="#projetos"
                  className="group inline-flex items-center justify-center gap-3 min-h-[54px] px-7 py-3.5 rounded-[8px] bg-[#D9F24A] text-[#0F172A] font-['Space_Grotesk'] text-[16px] font-bold hover:bg-[#1D3FBF] hover:text-[#F8FAFC] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D3FBF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8FAFC]"
                >
                  <span>{HERO_CONTENT.primaryCta}</span>
                  <ArrowRight
                    className="w-5 h-5 transition-transform duration-150 group-hover:translate-x-1.5"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href="#contato"
                  className="inline-flex items-center justify-center min-h-[54px] px-7 py-3.5 rounded-[8px] bg-[#FFFFFF] text-[#0A2540] border border-[#D5DCE8] font-['Inter'] text-[15px] font-medium hover:border-[#1D3FBF] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D3FBF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8FAFC]"
                >
                  {HERO_CONTENT.secondaryCta}
                </a>
              </div>
            </div>

            {/* Right Cobalt Portrait Frame + Floating Elements */}
            <div className="lg:col-span-5 lg:col-start-8 relative z-10 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[380px] sm:max-w-[420px] lg:max-w-none">
                <div className="bg-[#1D3FBF] rounded-[24px] p-3 sm:p-4 shadow-editorial">
                  <div className="aspect-[4/5] w-full rounded-[16px] overflow-hidden bg-[#EFF3F8]">
                    {!imageError ? (
                      <img
                        src={ABOUT_CONTENT.photoUrl}
                        alt="Retrato de Eduardo Oliveira"
                        referrerPolicy="no-referrer"
                        onError={() => setImageError(true)}
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-[#EFF3F8] p-6 text-center">
                        <div className="w-20 h-20 rounded-full bg-[#1D3FBF] text-[#F8FAFC] flex items-center justify-center font-['Space_Grotesk'] font-bold text-[28px]">
                          EO<span className="text-[#D9F24A]">.</span>
                        </div>
                        <span className="font-['JetBrains_Mono'] text-[12px] text-[#475569] uppercase">
                          Eduardo Oliveira
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Floating Stack Chips */}
                <div
                  aria-hidden="true"
                  className="hero-float hidden sm:inline-flex items-center px-3.5 py-1.5 rounded-[8px] bg-[#D9F24A] text-[#0F172A] font-['JetBrains_Mono'] text-[12px] font-medium shadow-card-float absolute top-4 -left-4 lg:-left-10 z-30"
                >
                  React
                </div>

                <div
                  aria-hidden="true"
                  className="hero-float hidden sm:inline-flex items-center px-3.5 py-1.5 rounded-[8px] bg-[#FFFFFF] text-[#0A2540] border border-[#D5DCE8] font-['JetBrains_Mono'] text-[12px] font-medium shadow-card-float absolute top-16 -right-3 lg:-right-6 z-30"
                >
                  Django
                </div>

                <div
                  aria-hidden="true"
                  className="hero-float hidden sm:inline-flex items-center px-3.5 py-1.5 rounded-[8px] bg-[#FFFFFF] text-[#0A2540] border border-[#D5DCE8] font-['JetBrains_Mono'] text-[12px] font-medium shadow-card-float absolute bottom-28 -left-4 lg:-left-8 z-30"
                >
                  Next.js
                </div>

                <div
                  aria-hidden="true"
                  className="hero-float hidden sm:inline-flex items-center px-3.5 py-1.5 rounded-[8px] bg-[#D9F24A] text-[#0F172A] font-['JetBrains_Mono'] text-[12px] font-medium shadow-card-float absolute -top-4 right-8 z-30"
                >
                  Figma
                </div>

                {/* Small Floating Code Card */}
                <div
                  aria-hidden="true"
                  className="hero-float hidden sm:flex flex-col gap-1.5 rounded-[14px] bg-[#FFFFFF] border border-[#D5DCE8] p-3.5 shadow-card-float absolute -bottom-5 right-3 lg:-right-5 z-30 max-w-[230px]"
                >
                  <div className="flex items-center gap-2 pb-1.5 border-b border-[#D5DCE8]">
                    <Code2 className="w-3.5 h-3.5 text-[#1D3FBF]" />
                    <span className="font-['JetBrains_Mono'] text-[12px] font-medium text-[#1D3FBF]">
                      {HERO_CONTENT.codeSnippet.file}
                    </span>
                  </div>
                  {HERO_CONTENT.codeSnippet.lines.map((codeLine) => (
                    <code
                      key={codeLine}
                      className="font-['JetBrains_Mono'] text-[12px] text-[#0A2540] whitespace-nowrap"
                    >
                      {codeLine}
                    </code>
                  ))}
                </div>

                {/* Mobile Clean Chip Strip below portrait */}
                <div className="flex sm:hidden flex-wrap gap-2 mt-4">
                  {HERO_CONTENT.floatingChips.map((chip) => (
                    <span
                      key={chip.label}
                      className={`px-3 py-1 rounded-[8px] font-['JetBrains_Mono'] text-[12px] font-medium ${
                        chip.variant === 'lime'
                          ? 'bg-[#D9F24A] text-[#0F172A]'
                          : 'bg-[#FFFFFF] text-[#0A2540] border border-[#D5DCE8]'
                      }`}
                    >
                      {chip.label}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Kinetic Cobalt Marquee at bottom of 100vh Hero */}
        <MarqueeStrip items={HERO_MARQUEE_ITEMS} direction="left" theme="cobalt" />
      </div>
    </section>
  );
}
