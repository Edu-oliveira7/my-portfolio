import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ABOUT_CONTENT, HERO_CONTENT, HERO_MARQUEE_ITEMS } from '../data/portfolio';
import { Button } from './ui/Button';
import { MarqueeStrip } from './MarqueeStrip';

export function Hero() {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="inicio" className="overflow-x-clip bg-cobalt md:bg-canvas">
      <div className="flex min-h-[calc(100svh-4rem)] flex-col justify-between lg:min-h-[calc(100svh-5rem)]">
        <div className="mx-auto flex w-full max-w-[1320px] flex-1 items-center px-0 py-0 md:px-8 md:py-8 lg:px-12 lg:py-10">
          <div className="relative grid w-full grid-cols-1 items-center gap-0 md:gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Primary Value Proposition & Hierarchy */}
            <div className="absolute inset-x-0 bottom-0 z-20 flex flex-col gap-3 bg-gradient-to-t from-cobalt via-cobalt/95 to-transparent px-5 pb-8 pt-36 text-canvas sm:px-8 md:static md:order-1 md:gap-5 md:bg-none md:px-0 md:pb-0 md:pt-0 md:text-ink lg:col-span-7">
              <p className="text-center font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-lime md:hidden">
                Eduardo Oliveira · Full Stack e Design
              </p>
              <h1 className="text-center font-display text-[clamp(1.7rem,8vw,2.4rem)] font-bold uppercase leading-[0.98] tracking-[0.015em] text-canvas md:text-left md:text-[clamp(2.5rem,min(5.6vw,10.5svh),5.25rem)] md:normal-case md:leading-[0.96] md:tracking-[-0.04em] md:text-ink">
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
                    <span key={line} className="block overflow-hidden pb-1">
                      <span className="hero-line-inner block">
                        {before}
                        <mark className="inline-block rounded-[6px] bg-lime px-2 text-on-lime sm:px-4 md:rounded-[8px] md:px-2.5">
                          {HERO_CONTENT.highlightWord}
                        </mark>
                        {after}
                      </span>
                    </span>
                  );
                })}
              </h1>

              <p className="mx-auto max-w-xl text-center font-body text-[14px] leading-[1.5] text-cobalt-tint sm:text-[16px] md:mx-0 md:text-left md:text-[16px] md:leading-[1.6] md:text-ink-soft lg:text-[18px]">
                {HERO_CONTENT.subtitle}
              </p>

              <div className="flex flex-col gap-2 pt-1 sm:flex-row sm:items-center md:gap-3">
                <Button
                  href="#projetos"
                  data-magnetic
                  className="group w-full shrink-0 justify-center whitespace-nowrap sm:w-auto"
                >
                  <span>{HERO_CONTENT.primaryCta}</span>
                  <ArrowRight
                    className="h-5 w-5 transition-transform duration-150 group-hover:translate-x-1.5"
                    aria-hidden="true"
                  />
                </Button>

                <Button
                  href="#contato"
                  variant="secondary"
                  className="shrink-0 whitespace-nowrap font-body font-medium"
                >
                  {HERO_CONTENT.secondaryCta}
                </Button>
              </div>

              {/* Scannable Key Pillars Strip */}
              <dl className="mt-2 hidden max-w-2xl grid-cols-1 gap-4 border-t border-line pt-5 sm:grid-cols-3 sm:gap-6 md:grid">
                {HERO_CONTENT.highlights.map((item) => (
                  <div key={item.label} className="flex flex-col gap-1">
                    <dt className="font-mono text-[11px] font-medium uppercase tracking-wider text-cobalt">
                      {item.label}
                    </dt>
                    <dd className="font-display text-[15px] font-bold text-ink">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Clean, Uncluttered Editorial Portrait */}
            <div className="order-1 relative z-10 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end">
              <div className="relative w-full max-w-none pb-0 pr-0 md:max-w-[360px] md:pb-3 md:pr-3 lg:max-w-[420px]">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 hidden translate-x-3 translate-y-3 rounded-[24px] bg-cobalt md:block"
                />
                <div className="hero-photo-frame relative h-[calc(100svh-4rem)] min-h-[540px] max-h-[800px] w-full overflow-hidden bg-canvas-alt md:aspect-[4/5] md:h-auto md:min-h-0 md:max-h-none md:rounded-[24px] md:border-2 md:border-cobalt md:bg-canvas-alt md:shadow-editorial">
                  {!imageError ? (
                    <img
                      src={ABOUT_CONTENT.photoUrl}
                      alt="Retrato de Eduardo Oliveira usando camisa escura, em um espaço interno"
                      width={1000}
                      height={1502}
                      decoding="async"
                      loading="eager"
                      referrerPolicy="no-referrer"
                      onError={() => setImageError(true)}
                      className="hero-photo-image h-full w-full object-cover object-[center_18%] md:object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-canvas-alt to-cobalt-tint p-6 text-center">
                      <div className="hero-photo-image flex h-20 w-20 items-center justify-center rounded-full bg-cobalt font-display text-[28px] font-bold text-on-cobalt">
                        <span>
                          Dev<span className="text-lime">Edu.</span>
                        </span>
                      </div>
                      <span className="font-mono text-[12px] uppercase text-ink-soft">
                        Eduardo Oliveira
                      </span>
                    </div>
                  )}

                </div>
              </div>
            </div>
          </div>
        </div>

        <MarqueeStrip items={HERO_MARQUEE_ITEMS} direction="left" theme="cobalt" />
      </div>
    </section>
  );
}
