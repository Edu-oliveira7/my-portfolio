import { CONTACT_CONTENT } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="bg-[#EFF3F8] text-[#0A2540] border-t border-[#D5DCE8] py-10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
          <a
            href="#inicio"
            className="font-['Space_Grotesk'] font-bold text-[20px] tracking-tight text-[#0A2540] hover:text-[#1D3FBF] transition-colors duration-150 self-start rounded-[8px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D3FBF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#EFF3F8]"
          >
            EO<span className="text-[#1D3FBF]">.</span>
          </a>
          <span className="font-['Inter'] text-[14px] text-[#475569]">
            Eduardo Oliveira — Soluções Digitais
          </span>
        </div>

        <nav aria-label="Links do rodapé" className="flex flex-wrap items-center gap-5">
          <a
            href={CONTACT_CONTENT.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-['JetBrains_Mono'] text-[13px] font-medium text-[#0A2540] hover:text-[#1D3FBF] transition-colors duration-150 rounded-[4px] py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D3FBF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#EFF3F8]"
          >
            Instagram
          </a>
          <a
            href={`mailto:${CONTACT_CONTENT.email}`}
            className="font-['JetBrains_Mono'] text-[13px] font-medium text-[#0A2540] hover:text-[#1D3FBF] transition-colors duration-150 rounded-[4px] py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D3FBF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#EFF3F8]"
          >
            E-mail
          </a>
          <a
            href={CONTACT_CONTENT.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-['JetBrains_Mono'] text-[13px] font-medium text-[#0A2540] hover:text-[#1D3FBF] transition-colors duration-150 rounded-[4px] py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D3FBF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#EFF3F8]"
          >
            LinkedIn
          </a>
          <a
            href={CONTACT_CONTENT.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-['JetBrains_Mono'] text-[13px] font-medium text-[#0A2540] hover:text-[#1D3FBF] transition-colors duration-150 rounded-[4px] py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D3FBF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#EFF3F8]"
          >
            GitHub
          </a>
        </nav>
      </div>
    </footer>
  );
}
