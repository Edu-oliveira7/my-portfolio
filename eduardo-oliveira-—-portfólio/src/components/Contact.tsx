import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { CONTACT_CONTENT } from '../data/portfolio';

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_CONTENT.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contato"
      className="relative overflow-hidden bg-[#1D3FBF] text-[#F8FAFC] py-20 sm:py-28 lg:py-36"
    >
      <span
        aria-hidden="true"
        className="parallax-num pointer-events-none select-none font-['Space_Grotesk'] font-bold text-[160px] sm:text-[240px] lg:text-[320px] leading-none text-[#FFFFFF]/10 absolute -top-6 right-4 lg:right-12"
      >
        {CONTACT_CONTENT.sectionNumber}
      </span>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="reveal-up flex flex-col gap-7">
          <span className="font-['JetBrains_Mono'] text-[12px] sm:text-[13px] font-medium text-[#D9F24A] uppercase tracking-wide">
            {CONTACT_CONTENT.eyebrow}
          </span>

          <h2 className="font-['Space_Grotesk'] font-bold text-[clamp(2.625rem,6.5vw,6.25rem)] leading-[0.96] tracking-[-0.035em] text-[#F8FAFC] text-balance max-w-6xl">
            {CONTACT_CONTENT.title}
          </h2>

          <p className="font-['Inter'] text-[16px] leading-[1.6] sm:text-[20px] text-[#E8EDFB] max-w-2xl text-pretty">
            {CONTACT_CONTENT.subtitle}
          </p>

          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-4 pt-2">
            <a
              href={CONTACT_CONTENT.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2.5 min-h-[56px] px-7 py-4 rounded-[8px] bg-[#D9F24A] text-[#0F172A] border-2 border-transparent font-['Space_Grotesk'] text-[16px] font-bold hover:bg-[#1D3FBF] hover:text-[#F8FAFC] hover:border-[#D9F24A] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D3FBF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFFFF]"
            >
              <span>Instagram ({CONTACT_CONTENT.instagramHandle})</span>
              <ArrowUpRight
                className="w-5 h-5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              href={`mailto:${CONTACT_CONTENT.email}`}
              className="inline-flex items-center justify-center gap-2.5 min-h-[56px] px-7 py-4 rounded-[8px] bg-[#FFFFFF] text-[#0A2540] border-2 border-[#FFFFFF] font-['Space_Grotesk'] text-[16px] font-bold hover:border-[#D9F24A] hover:bg-[#E8EDFB] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D3FBF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFFFF]"
            >
              <Mail className="w-5 h-5 text-[#1D3FBF]" aria-hidden="true" />
              <span>{CONTACT_CONTENT.email}</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copiar endereço de e-mail"
              className="inline-flex items-center justify-center gap-2 min-h-[56px] px-5 py-4 rounded-[8px] bg-[#FFFFFF]/10 text-[#F8FAFC] border border-[#FFFFFF]/25 font-['Inter'] text-[15px] font-medium hover:bg-[#FFFFFF] hover:text-[#0A2540] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D3FBF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFFFF]"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>E-mail copiado</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  <span>Copiar e-mail</span>
                </>
              )}
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-6 pt-6 border-t border-[#FFFFFF]/20 text-[15px] text-[#E8EDFB]">
            <span className="font-['JetBrains_Mono'] text-[12px] uppercase tracking-wide text-[#D9F24A]">
              Outras redes
            </span>
            <a
              href={CONTACT_CONTENT.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-['Inter'] text-[16px] text-[#F8FAFC] hover:text-[#D9F24A] underline underline-offset-4 transition-colors duration-150 rounded-[4px] py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D3FBF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFFFF]"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={CONTACT_CONTENT.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-['Inter'] text-[16px] text-[#F8FAFC] hover:text-[#D9F24A] underline underline-offset-4 transition-colors duration-150 rounded-[4px] py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D3FBF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFFFF]"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
