import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ABOUT_CONTENT, STACK_CONTENT, STACK_MARQUEE_ITEMS } from '../data/portfolio';
import { MarqueeStrip } from './MarqueeStrip';
import { Eyebrow } from './ui/Eyebrow';
import { SplitWords } from './ui/SplitWords';
import { TechIcon } from './ui/TechIcon';

export function About() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="sobre"
      className="relative overflow-hidden bg-cobalt text-canvas pt-20 sm:pt-24 lg:pt-32"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pb-16 sm:pb-20 lg:pb-24">
        <div className="reveal-up flex flex-col gap-3 max-w-4xl mb-12 lg:mb-14">
          <Eyebrow tone="lime">{ABOUT_CONTENT.eyebrow}</Eyebrow>
          <h2 className="font-display font-bold text-[clamp(2.125rem,4.4vw,4rem)] leading-[1.02] tracking-[-0.03em] text-canvas text-balance">
            <SplitWords text={ABOUT_CONTENT.title} />
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Coluna esquerda: Card da foto com nome e papel embaixo */}
          <div className="reveal-up lg:col-span-5">
            <div className="relative pb-3 pr-3 max-w-[420px]">
              <div
                aria-hidden="true"
                className="about-lime-frame absolute inset-0 translate-x-3 translate-y-3 rounded-[24px] bg-lime"
              />
              <div className="about-portrait relative rounded-[24px] overflow-hidden bg-surface border border-surface/25 shadow-editorial">
                <div className="aspect-[3/4] w-full bg-canvas-alt overflow-hidden">
                  {!imageError ? (
                    <img
                      src={ABOUT_CONTENT.photoUrl}
                      alt="Retrato de Eduardo Oliveira"
                      width={1000}
                      height={1502}
                      decoding="async"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() => setImageError(true)}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center gap-3 p-6 bg-canvas-alt text-center">
                      <div className="w-20 h-20 rounded-full bg-cobalt text-canvas flex items-center justify-center font-display font-bold text-[28px]">
                        <span>Dev</span>
                        <span className="text-lime">Edu.</span>
                      </div>
                      <span className="font-mono text-[12px] text-ink-soft uppercase tracking-wide">
                        Eduardo Oliveira
                      </span>
                    </div>
                  )}
                </div>

                <div className="p-5 sm:p-6 bg-surface border-t border-line">
                  <p className="font-display font-bold text-[20px] leading-[1.3] text-ink">
                    {ABOUT_CONTENT.name}
                  </p>
                  <p className="font-mono text-[12px] font-medium text-cobalt uppercase tracking-wide mt-1">
                    {ABOUT_CONTENT.roleLabel}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Coluna direita: Textos, pilares e CTA */}
          <div className="lg:col-span-7 flex flex-col gap-7 lg:pt-1">
            <div className="reveal-up flex flex-col gap-4 max-w-prose">
              <p className="font-body text-[16px] sm:text-[18px] leading-[1.65] text-canvas text-pretty">
                {ABOUT_CONTENT.bio}
              </p>
              <p className="font-body text-[15px] sm:text-[17px] leading-[1.65] text-cobalt-tint text-pretty">
                {ABOUT_CONTENT.bioSecondary}
              </p>
            </div>

            <div className="reveal-stagger grid grid-cols-1 md:grid-cols-2 gap-6">
              {ABOUT_CONTENT.pillars.map((pillar) => (
                <article
                  key={pillar.title}
                  className="reveal-card rounded-[20px] bg-surface/10 border border-surface/20 backdrop-blur-md p-6 sm:p-7 flex flex-col gap-3"
                >
                  <h3 className="font-display font-bold text-[20px] leading-[1.25] text-lime">
                    {pillar.title}
                  </h3>
                  <p className="font-body text-[15px] sm:text-[16px] leading-[1.6] text-canvas/95 text-pretty">
                    {pillar.description}
                  </p>
                </article>
              ))}
            </div>

            <div className="reveal-up pt-1">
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
        </div>

        {/* Stack integrada ao final da seção Sobre, com ícone + nome */}
        <div id="stack" className="mt-16 pt-14 border-t border-surface/20">
          <div className="reveal-up flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
            <div className="flex flex-col gap-2">
              <Eyebrow tone="lime">{STACK_CONTENT.eyebrow}</Eyebrow>
              <h3 className="font-display font-bold text-[26px] sm:text-[32px] leading-[1.1] tracking-[-0.02em] text-canvas">
                {STACK_CONTENT.title}
              </h3>
            </div>
            <p className="font-body text-[15px] sm:text-[16px] text-cobalt-tint max-w-md text-pretty">
              {STACK_CONTENT.subtitle}
            </p>
          </div>

          <div className="reveal-stagger grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {STACK_CONTENT.groups.map((group) => (
              <div
                key={group.id}
                className="reveal-card rounded-[20px] bg-surface/10 border border-surface/20 backdrop-blur-md p-5 sm:p-6 flex flex-col gap-4"
              >
                <h4 className="font-display font-bold text-[18px] leading-[1.2] text-lime pb-3 border-b border-surface/15">
                  {group.title}
                </h4>

                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="stack-chip inline-flex items-center gap-2 px-3 py-1.5 rounded-[8px] bg-surface/12 border border-surface/20 hover:border-lime hover:bg-surface/20 transition-colors duration-150 font-mono text-[12.5px] font-medium text-canvas"
                    >
                      <TechIcon name={item} className="w-3.5 h-3.5 text-lime shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Faixa de transição entre Sobre e Contato */}
      <MarqueeStrip items={STACK_MARQUEE_ITEMS} direction="right" theme="tint" />
    </section>
  );
}
