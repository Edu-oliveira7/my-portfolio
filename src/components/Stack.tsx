import { Database, Globe, Palette, Server } from 'lucide-react';
import { STACK_CONTENT, STACK_MARQUEE_ITEMS } from '../data/portfolio';
import { MarqueeStrip } from './MarqueeStrip';
import { Eyebrow } from './ui/Eyebrow';
import { SectionHeader } from './ui/SectionHeader';
import { SectionNumber } from './ui/SectionNumber';
import { SplitWords } from './ui/SplitWords';

const STACK_ICONS = [Globe, Server, Database, Palette];

export function Stack() {
  return (
    <section
      id="stack"
      className="relative overflow-hidden bg-canvas-alt pt-20 sm:pt-24 lg:pt-28"
    >
      <SectionNumber>{STACK_CONTENT.sectionNumber}</SectionNumber>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pb-16 sm:pb-20 lg:pb-24">
        <div className="reveal-up flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <SectionHeader
            eyebrow={<Eyebrow>{STACK_CONTENT.eyebrow}</Eyebrow>}
            title={<SplitWords text={STACK_CONTENT.title} />}
            className="max-w-3xl"
            titleClassName="text-cobalt"
          />
          <p className="font-body text-[16px] leading-[1.6] sm:text-[18px] text-ink-soft max-w-md text-pretty">
            {STACK_CONTENT.subtitle}
          </p>
        </div>

        {/* Clean 4-Column Stack Bento */}
        <div className="reveal-stagger grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STACK_CONTENT.groups.map((group, index) => {
            const Icon = STACK_ICONS[index] ?? Globe;
            return (
              <div
                key={group.id}
                className="reveal-card rounded-[20px] bg-surface border border-line p-6 flex flex-col gap-5 shadow-card-float"
              >
                <div className="flex items-center gap-3 pb-4 border-b border-line">
                  <div className="w-10 h-10 rounded-[10px] bg-cobalt text-lime flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display font-bold text-[19px] leading-[1.2] text-ink">
                    {group.title}
                  </h3>
                </div>

                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="stack-chip px-3 py-1.5 rounded-[8px] bg-canvas border border-line hover:border-cobalt hover:bg-cobalt-tint transition-colors duration-150 font-mono text-[13px] font-medium text-ink"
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
