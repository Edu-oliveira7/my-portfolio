import { useState } from 'react';
import { ABOUT_CONTENT } from '../data/portfolio';

export function About() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="sobre"
      className="relative overflow-hidden bg-[#1D3FBF] text-[#F8FAFC] py-20 sm:py-28 lg:py-36"
    >
      {/* Giant Parallax Section Number */}
      <span
        aria-hidden="true"
        className="parallax-num pointer-events-none select-none font-['Space_Grotesk'] font-bold text-[160px] sm:text-[240px] lg:text-[320px] leading-none text-[#FFFFFF]/10 absolute -top-6 right-4 lg:right-12"
      >
        {ABOUT_CONTENT.sectionNumber}
      </span>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="reveal-up flex flex-col gap-3 max-w-4xl mb-12 lg:mb-16">
          <span className="font-['JetBrains_Mono'] text-[12px] sm:text-[13px] font-medium text-[#D9F24A] uppercase tracking-wide">
            {ABOUT_CONTENT.eyebrow}
          </span>
          <h2 className="font-['Space_Grotesk'] font-bold text-[clamp(2.5rem,5.5vw,5.5rem)] leading-[0.98] tracking-[-0.03em] text-[#F8FAFC] text-balance">
            {ABOUT_CONTENT.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Portrait with 12px Offset Lime Frame */}
          <div className="reveal-up lg:col-span-5">
            <div className="relative pb-3 pr-3 max-w-[440px]">
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-3 translate-y-3 rounded-[24px] bg-[#D9F24A]"
              />
              <div className="relative rounded-[24px] overflow-hidden bg-[#FFFFFF] border border-[#FFFFFF]/25">
                <div className="aspect-[3/4] w-full bg-[#EFF3F8] overflow-hidden">
                  {!imageError ? (
                    <img
                      src={ABOUT_CONTENT.photoUrl}
                      alt="Retrato de Eduardo Oliveira"
                      referrerPolicy="no-referrer"
                      onError={() => setImageError(true)}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center gap-3 p-6 bg-[#EFF3F8] text-center">
                      <div className="w-20 h-20 rounded-full bg-[#1D3FBF] text-[#F8FAFC] flex items-center justify-center font-['Space_Grotesk'] font-bold text-[28px]">
                        EO<span className="text-[#D9F24A]">.</span>
                      </div>
                      <span className="font-['JetBrains_Mono'] text-[12px] text-[#475569] uppercase tracking-wide">
                        Eduardo Oliveira
                      </span>
                    </div>
                  )}
                </div>

                <div className="p-5 sm:p-6 bg-[#FFFFFF] border-t border-[#D5DCE8]">
                  <p className="font-['Space_Grotesk'] font-bold text-[20px] leading-[1.3] text-[#0A2540]">
                    {ABOUT_CONTENT.name}
                  </p>
                  <p className="font-['JetBrains_Mono'] text-[12px] font-medium text-[#1D3FBF] uppercase tracking-wide mt-1">
                    {ABOUT_CONTENT.roleLabel}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Bio + 2 Glass Cards */}
          <div className="lg:col-span-7 flex flex-col gap-8 lg:pt-2">
            <p className="reveal-up font-['Inter'] text-[16px] leading-[1.7] sm:text-[20px] sm:leading-[1.6] text-[#F8FAFC] max-w-prose text-pretty">
              {ABOUT_CONTENT.bio}
            </p>

            <div className="reveal-stagger grid grid-cols-1 md:grid-cols-2 gap-6">
              {ABOUT_CONTENT.pillars.map((pillar) => (
                <article
                  key={pillar.title}
                  className="reveal-card rounded-[20px] bg-[#FFFFFF]/10 border border-[#FFFFFF]/20 backdrop-blur-md p-6 sm:p-8 flex flex-col gap-3"
                >
                  <h3 className="font-['Space_Grotesk'] font-bold text-[20px] leading-[1.3] text-[#D9F24A]">
                    {pillar.title}
                  </h3>
                  <p className="font-['Inter'] text-[16px] leading-[1.6] text-[#F8FAFC] text-pretty">
                    {pillar.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
