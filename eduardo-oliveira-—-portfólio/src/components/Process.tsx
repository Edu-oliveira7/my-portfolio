import { PROCESS_CONTENT } from '../data/portfolio';

export function Process() {
  return (
    <section
      id="processo"
      className="relative overflow-hidden bg-[#F8FAFC] border-b border-[#D5DCE8] py-20 sm:py-28 lg:py-36"
    >
      <span
        aria-hidden="true"
        className="parallax-num pointer-events-none select-none font-['Space_Grotesk'] font-bold text-[160px] sm:text-[240px] lg:text-[320px] leading-none text-[#E8EDFB] absolute -top-6 right-4 lg:right-12"
      >
        {PROCESS_CONTENT.sectionNumber}
      </span>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="reveal-up flex flex-col gap-3 max-w-4xl mb-14 lg:mb-20">
          <span className="font-['JetBrains_Mono'] text-[12px] sm:text-[13px] font-medium text-[#1D3FBF] uppercase tracking-wide">
            {PROCESS_CONTENT.eyebrow}
          </span>
          <h2 className="font-['Space_Grotesk'] font-bold text-[clamp(2.5rem,5.5vw,5.5rem)] leading-[0.98] tracking-[-0.03em] text-[#1D3FBF] text-balance">
            {PROCESS_CONTENT.title}
          </h2>
          <p className="font-['Inter'] text-[16px] leading-[1.6] sm:text-[18px] text-[#475569] max-w-xl text-pretty">
            {PROCESS_CONTENT.subtitle}
          </p>
        </div>

        <div className="process-timeline relative">
          {/* Desktop Horizontal Connecting Line */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-8 left-[calc(12.5%-16px)] right-[calc(12.5%-16px)] h-[3px] bg-[#D5DCE8] rounded-full overflow-hidden"
          >
            <div className="process-line-h w-full h-full bg-[#1D3FBF] origin-left" />
          </div>

          {/* Mobile Vertical Connecting Line */}
          <div
            aria-hidden="true"
            className="lg:hidden absolute left-7 top-8 bottom-8 w-[3px] bg-[#D5DCE8] rounded-full overflow-hidden"
          >
            <div className="process-line-v w-full h-full bg-[#1D3FBF] origin-top" />
          </div>

          <ol className="reveal-stagger grid grid-cols-1 lg:grid-cols-4 gap-10 lg:gap-8 relative z-10">
            {PROCESS_CONTENT.steps.map((item) => (
              <li
                key={item.step}
                className="reveal-card flex flex-row lg:flex-col items-start gap-5 lg:gap-6"
              >
                <div className="w-14 h-14 lg:w-16 lg:h-16 rounded-full bg-[#1D3FBF] border-4 border-[#F8FAFC] flex items-center justify-center shrink-0 lg:mx-auto">
                  <span className="font-['Space_Grotesk'] font-bold text-[18px] lg:text-[20px] text-[#D9F24A] tabular-nums">
                    {item.step}
                  </span>
                </div>

                <div className="flex flex-col gap-2 lg:text-center lg:items-center pt-1 lg:pt-0">
                  <h3 className="font-['Space_Grotesk'] font-bold text-[24px] leading-[1.2] text-[#0A2540]">
                    {item.title}
                  </h3>
                  <p className="font-['Inter'] text-[16px] leading-[1.6] text-[#475569] max-w-xs">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
