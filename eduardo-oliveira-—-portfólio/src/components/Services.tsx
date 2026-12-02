import { Globe, Layers, Network, Terminal } from 'lucide-react';
import { SERVICES_CONTENT, type ServiceItem } from '../data/portfolio';

const SERVICE_ICONS = [Terminal, Globe, Layers, Network];

function getBentoClasses(variant: ServiceItem['variant']): {
  span: string;
  card: string;
  eyebrow: string;
  title: string;
  body: string;
  iconBox: string;
  divider: string;
  tag: string;
} {
  switch (variant) {
    case 'cobalt':
      return {
        span: 'lg:col-span-7',
        card: 'bg-[#1D3FBF] border-2 border-[#1D3FBF] hover:border-[#D9F24A]',
        eyebrow: 'text-[#D9F24A]',
        title: 'text-[#F8FAFC]',
        body: 'text-[#E8EDFB]',
        iconBox: 'bg-[#FFFFFF]/15 text-[#D9F24A] border border-[#FFFFFF]/20',
        divider: 'border-[#FFFFFF]/20',
        tag: 'bg-[#FFFFFF]/15 text-[#F8FAFC] border border-[#FFFFFF]/20',
      };
    case 'lime':
      return {
        span: 'lg:col-span-5',
        card: 'bg-[#D9F24A] border-2 border-[#D9F24A] hover:border-[#1D3FBF]',
        eyebrow: 'text-[#0F172A]',
        title: 'text-[#0F172A]',
        body: 'text-[#0F172A]',
        iconBox: 'bg-[#FFFFFF] text-[#0F172A] border border-[#0F172A]/15',
        divider: 'border-[#0F172A]/15',
        tag: 'bg-[#FFFFFF] text-[#0A2540]',
      };
    case 'white-sm':
      return {
        span: 'lg:col-span-4',
        card: 'bg-[#FFFFFF] border-2 border-[#D5DCE8] hover:border-[#1D3FBF]',
        eyebrow: 'text-[#1D3FBF]',
        title: 'text-[#0A2540]',
        body: 'text-[#475569]',
        iconBox: 'bg-[#E8EDFB] text-[#1D3FBF]',
        divider: 'border-[#D5DCE8]',
        tag: 'bg-[#E8EDFB] text-[#1D3FBF]',
      };
    case 'white-lg':
      return {
        span: 'lg:col-span-8',
        card: 'bg-[#FFFFFF] border-2 border-[#D5DCE8] hover:border-[#1D3FBF]',
        eyebrow: 'text-[#1D3FBF]',
        title: 'text-[#0A2540]',
        body: 'text-[#475569]',
        iconBox: 'bg-[#E8EDFB] text-[#1D3FBF]',
        divider: 'border-[#D5DCE8]',
        tag: 'bg-[#E8EDFB] text-[#1D3FBF]',
      };
  }
}

export function Services() {
  return (
    <section
      id="servicos"
      className="relative overflow-hidden bg-[#F8FAFC] border-b border-[#D5DCE8] py-20 sm:py-28 lg:py-36"
    >
      <span
        aria-hidden="true"
        className="parallax-num pointer-events-none select-none font-['Space_Grotesk'] font-bold text-[160px] sm:text-[240px] lg:text-[320px] leading-none text-[#E8EDFB] absolute -top-6 right-4 lg:right-12"
      >
        {SERVICES_CONTENT.sectionNumber}
      </span>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="reveal-up flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-16">
          <div className="flex flex-col gap-3 max-w-4xl">
            <span className="font-['JetBrains_Mono'] text-[12px] sm:text-[13px] font-medium text-[#1D3FBF] uppercase tracking-wide">
              {SERVICES_CONTENT.eyebrow}
            </span>
            <h2 className="font-['Space_Grotesk'] font-bold text-[clamp(2.5rem,5.5vw,5.5rem)] leading-[0.98] tracking-[-0.03em] text-[#1D3FBF] text-balance">
              {SERVICES_CONTENT.title}
            </h2>
          </div>

          <p className="font-['Inter'] text-[16px] leading-[1.6] sm:text-[18px] text-[#475569] max-w-md text-pretty">
            {SERVICES_CONTENT.subtitle}
          </p>
        </div>

        <div className="reveal-stagger grid grid-cols-1 lg:grid-cols-12 gap-6">
          {SERVICES_CONTENT.items.map((service, index) => {
            const Icon = SERVICE_ICONS[index] ?? Terminal;
            const styles = getBentoClasses(service.variant);
            return (
              <article
                key={service.number}
                className={`reveal-card ${styles.span} ${styles.card} rounded-[24px] p-7 sm:p-9 flex flex-col justify-between gap-7 transition-all duration-200 hover:-translate-y-1.5`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex flex-col gap-2.5">
                    <span
                      className={`font-['JetBrains_Mono'] text-[12px] font-medium uppercase tracking-wide ${styles.eyebrow}`}
                    >
                      {service.number} · {service.category}
                    </span>
                    <h3
                      className={`font-['Space_Grotesk'] font-bold text-[26px] sm:text-[32px] leading-[1.15] tracking-[-0.02em] ${styles.title}`}
                    >
                      {service.title}
                    </h3>
                  </div>

                  <div
                    className={`w-14 h-14 rounded-[16px] flex items-center justify-center shrink-0 ${styles.iconBox}`}
                  >
                    <Icon className="w-7 h-7" aria-hidden="true" />
                  </div>
                </div>

                <p className={`font-['Inter'] text-[16px] leading-[1.6] sm:text-[18px] max-w-prose ${styles.body}`}>
                  {service.description}
                </p>

                <ul className={`flex flex-wrap gap-2 pt-5 border-t ${styles.divider}`}>
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className={`px-3 py-1.5 rounded-[8px] font-['JetBrains_Mono'] text-[12px] font-medium ${styles.tag}`}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
