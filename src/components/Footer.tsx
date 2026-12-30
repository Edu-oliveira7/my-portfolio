import { RotateCcw } from 'lucide-react';
import { CONTACT_CONTENT } from '../data/portfolio';

interface FooterProps {
  onReplayIntro?: () => void;
}

export function Footer({ onReplayIntro }: FooterProps) {
  return (
    <footer className="bg-canvas-alt text-ink border-t border-line py-10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
          <a
            href="#inicio"
            className="font-display font-bold text-[20px] tracking-tight text-ink hover:text-cobalt transition-colors duration-150 self-start rounded-[8px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:ring-offset-2 focus-visible:ring-offset-canvas-alt"
          >
            <span>Dev</span><span className="text-cobalt">Edu.</span>
          </a>
          <span className="font-body text-[15px] text-ink-soft">
            Eduardo Oliveira — Soluções Digitais
          </span>
        </div>

        <nav aria-label="Links do rodapé" className="flex flex-wrap items-center gap-5">
          {onReplayIntro && (
            <button
              type="button"
              onClick={onReplayIntro}
              className="inline-flex items-center gap-1.5 font-mono text-[12px] font-medium text-cobalt hover:text-ink transition-colors duration-150 rounded-[6px] px-2.5 py-1 border border-line bg-surface hover:border-cobalt cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Rever abertura</span>
            </button>
          )}
          <a
            href={CONTACT_CONTENT.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[13px] font-medium text-ink hover:text-cobalt transition-colors duration-150 rounded-[4px] py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:ring-offset-2 focus-visible:ring-offset-canvas-alt"
          >
            Instagram
          </a>
          <a
            href={`mailto:${CONTACT_CONTENT.email}`}
            className="font-mono text-[13px] font-medium text-ink hover:text-cobalt transition-colors duration-150 rounded-[4px] py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:ring-offset-2 focus-visible:ring-offset-canvas-alt"
          >
            E-mail
          </a>
          <a
            href={CONTACT_CONTENT.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[13px] font-medium text-ink hover:text-cobalt transition-colors duration-150 rounded-[4px] py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:ring-offset-2 focus-visible:ring-offset-canvas-alt"
          >
            LinkedIn
          </a>
          <a
            href={CONTACT_CONTENT.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[13px] font-medium text-ink hover:text-cobalt transition-colors duration-150 rounded-[4px] py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:ring-offset-2 focus-visible:ring-offset-canvas-alt"
          >
            GitHub
          </a>
        </nav>
      </div>
    </footer>
  );
}
