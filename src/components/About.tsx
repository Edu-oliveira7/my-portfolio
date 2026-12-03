import { ArrowRight } from 'lucide-react';
import { ABOUT_CONTENT } from '../data/portfolio';
import { Eyebrow } from './ui/Eyebrow';
import { SectionNumber } from './ui/SectionNumber';
import { SplitWords } from './ui/SplitWords';

export function About() {
  return (
    <section
      id="sobre"
      className="relative overflow-hidden bg-cobalt text-canvas py-20 sm:py-24 lg:py-32"
    >
      <SectionNumber tone="light">{ABOUT_CONTENT.sectionNumber}</SectionNumber>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Editorial Manifesto & Bio (No Duplicate Photo) */}
          <div className="reveal-up lg:col-span-6 flex flex-col gap-6">
            <Eyebrow tone="lime">
              {ABOUT_CONTENT.eyebrow}
            </Eyebrow>

            <h2 className="font-display font-bold text-[clamp(2.125rem,4.4vw,4rem)] leading-[1.02] tracking-[-0.03em] text-canvas text-balance">
              <SplitWords text={ABOUT_CONTENT.title} />
            </h2>

            <div className="flex flex-col gap-4 max-w-prose">
              <p className="font-body text-[16px] sm:text-[18px] leading-[1.65] text-canvas text-pretty">
                {ABOUT_CONTENT.bio}
              </p>
              <p className="font-body text-[15px] sm:text-[17px] leading-[1.65] text-cobalt-tint text-pretty">
                {ABOUT_CONTENT.bioSecondary}
              </p>
            </div>

            <div className="pt-2">
              <a
                href="#contato"
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-[8px] bg-lime text-on-lime font-display text-[15px] font-bold hover:bg-surface hover:text-ink transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-2 focus-visible:ring-offset-cobalt"
              >
                <span>Vamos conversar sobre seu projeto</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Right Column: Structured Glass Pillars */}
          <div className="reveal-stagger lg:col-span-6 flex flex-col gap-6 lg:pt-2">
            {ABOUT_CONTENT.pillars.map((pillar, index) => (
              <article
                key={pillar.title}
                className="reveal-card rounded-[20px] bg-surface/10 border border-surface/20 backdrop-blur-md p-6 sm:p-8 flex flex-col gap-3"
              >
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-display font-bold text-[22px] leading-[1.2] text-lime">
                    {pillar.title}
                  </h3>
                  <span className="font-mono text-[12px] font-medium text-canvas/60">
                    0{index + 1}
                  </span>
                </div>
                <p className="font-body text-[15px] sm:text-[16px] leading-[1.65] text-canvas/95 text-pretty">
                  {pillar.description}
                </p>
              </article>
            ))}

            <div className="reveal-card rounded-[20px] bg-surface/5 border border-surface/15 px-6 py-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-display font-bold text-[18px] text-canvas">
                  {ABOUT_CONTENT.name}
                </p>
                <p className="font-mono text-[12px] uppercase tracking-wide text-lime mt-0.5">
                  {ABOUT_CONTENT.roleLabel}
                </p>
              </div>
              <span className="px-3 py-1.5 rounded-full bg-lime/15 border border-lime/40 font-mono text-[11px] font-medium uppercase tracking-wide text-lime">
                Baseado no Brasil
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
