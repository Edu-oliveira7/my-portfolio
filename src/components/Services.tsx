import { SERVICES_CONTENT, type ServiceItem } from '../data/portfolio';
import { Process } from './Process';
import { Eyebrow } from './ui/Eyebrow';
import { SectionHeader } from './ui/SectionHeader';
import { SplitWords } from './ui/SplitWords';

function getBentoClasses(variant: ServiceItem['variant']): {
  span: string;
  card: string;
  eyebrow: string;
  title: string;
  body: string;
  divider: string;
  tag: string;
} {
  switch (variant) {
    case 'featured':
      return {
        span: 'lg:col-span-7',
        card: 'bg-cobalt border-2 border-cobalt shadow-editorial hover:border-lime',
        eyebrow: 'text-lime',
        title: 'text-canvas',
        body: 'text-cobalt-tint',
        divider: 'border-surface/20',
        tag: 'bg-surface/15 text-canvas border border-surface/20',
      };
    case 'accent':
      return {
        span: 'lg:col-span-5',
        card: 'bg-surface border-2 border-cobalt shadow-card-float hover:bg-cobalt-tint/30',
        eyebrow: 'text-cobalt',
        title: 'text-ink',
        body: 'text-ink-soft',
        divider: 'border-line',
        tag: 'bg-cobalt-tint text-cobalt',
      };
    case 'standard':
      return {
        span: 'lg:col-span-6',
        card: 'bg-surface border border-line shadow-card-float hover:border-cobalt',
        eyebrow: 'text-cobalt',
        title: 'text-ink',
        body: 'text-ink-soft',
        divider: 'border-line',
        tag: 'bg-canvas-alt text-ink border border-line',
      };
  }
}

export function Services() {
  return (
    <section
      id="servicos"
      className="relative overflow-hidden bg-canvas border-b border-line py-20 sm:py-24 lg:py-32"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="reveal-up flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-14">
          <SectionHeader
            eyebrow={<Eyebrow>{SERVICES_CONTENT.eyebrow}</Eyebrow>}
            title={<SplitWords text={SERVICES_CONTENT.title} />}
            className="max-w-3xl"
            titleClassName="text-cobalt"
          />

          <p className="font-body text-[16px] leading-[1.6] sm:text-[18px] text-ink-soft max-w-md text-pretty">
            {SERVICES_CONTENT.subtitle}
          </p>
        </div>

        <div className="reveal-stagger grid grid-cols-1 lg:grid-cols-12 gap-6">
          {SERVICES_CONTENT.items.map((service) => {
            const styles = getBentoClasses(service.variant);
            return (
              <article
                key={service.number}
                className={`reveal-card ${styles.span} ${styles.card} rounded-[24px] p-7 sm:p-8 flex flex-col justify-between gap-6 transition-all duration-200 hover:-translate-y-1`}
              >
                <div className="flex flex-col gap-2">
                  <span
                    className={`font-mono text-[12px] font-medium uppercase tracking-wide ${styles.eyebrow}`}
                  >
                    {service.category}
                  </span>
                  <h3
                    className={`font-display font-bold text-[24px] sm:text-[28px] leading-[1.15] tracking-[-0.02em] ${styles.title}`}
                  >
                    {service.title}
                  </h3>
                </div>

                <p className={`font-body text-[15px] sm:text-[16px] leading-[1.6] max-w-prose ${styles.body}`}>
                  {service.description}
                </p>

                <ul className={`flex flex-wrap gap-2 pt-4 border-t ${styles.divider}`}>
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className={`px-3 py-1 rounded-[8px] font-mono text-[12px] font-medium ${styles.tag}`}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        <Process />
      </div>
    </section>
  );
}
