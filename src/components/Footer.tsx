import { CONTACT_CONTENT } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="bg-surface text-ink border-t border-line py-10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
          <a
            href="#inicio"
            className="font-display text-[20px] lg:text-[22px] font-bold tracking-tight text-ink hover:text-cobalt transition-colors duration-150 whitespace-nowrap shrink-0 self-start sm:self-auto rounded-[8px] px-1 py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          >
            <span>Dev</span>
            <span className="text-cobalt">Edu</span>
          </a>
          <span className="font-body text-[15px] text-ink-soft">
            Eduardo Oliveira — Soluções Digitais
          </span>
        </div>

        <nav aria-label="Links do rodapé" className="flex flex-wrap items-center gap-5">
          <a
            href={CONTACT_CONTENT.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[13px] font-medium text-ink hover:text-cobalt transition-colors duration-150 rounded-[4px] py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          >
            Instagram
          </a>
          <a
            href={`mailto:${CONTACT_CONTENT.email}`}
            className="font-mono text-[13px] font-medium text-ink hover:text-cobalt transition-colors duration-150 rounded-[4px] py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          >
            E-mail
          </a>
          <a
            href={CONTACT_CONTENT.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[13px] font-medium text-ink hover:text-cobalt transition-colors duration-150 rounded-[4px] py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          >
            LinkedIn
          </a>
          <a
            href={CONTACT_CONTENT.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[13px] font-medium text-ink hover:text-cobalt transition-colors duration-150 rounded-[4px] py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          >
            GitHub
          </a>
        </nav>
      </div>
    </footer>
  );
}
