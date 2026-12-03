import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { CONTACT_CONTENT } from '../data/portfolio';
import { Eyebrow } from './ui/Eyebrow';
import { SectionNumber } from './ui/SectionNumber';
import { SplitWords } from './ui/SplitWords';

export function Contact() {
  const [copyStatus, setCopyStatus] = useState<'copied' | 'failed' | null>(null);
  const copyButtonRef = useRef<HTMLButtonElement>(null);
  const copyFeedbackTimeoutRef = useRef<number | null>(null);
  const copyTweenRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    return () => {
      if (copyFeedbackTimeoutRef.current !== null) {
        window.clearTimeout(copyFeedbackTimeoutRef.current);
      }
      copyTweenRef.current?.kill();
      if (copyButtonRef.current) {
        gsap.set(copyButtonRef.current, { clearProps: 'transform,opacity' });
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_CONTENT.email);
      setCopyStatus('copied');
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && copyButtonRef.current) {
        copyTweenRef.current?.kill();
        copyTweenRef.current = gsap.fromTo(
          copyButtonRef.current,
          { scale: 0.96, opacity: 0.8 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.3,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          },
        );
      }
    } catch {
      setCopyStatus('failed');
    }

    if (copyFeedbackTimeoutRef.current !== null) {
      window.clearTimeout(copyFeedbackTimeoutRef.current);
    }
    copyFeedbackTimeoutRef.current = window.setTimeout(() => setCopyStatus(null), 2500);
  };

  return (
    <section
      id="contato"
      className="relative overflow-hidden bg-cobalt text-canvas py-20 sm:py-24 lg:py-32"
    >
      <SectionNumber tone="light">{CONTACT_CONTENT.sectionNumber}</SectionNumber>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="reveal-up flex flex-col gap-7">
          <Eyebrow tone="lime">
            {CONTACT_CONTENT.eyebrow}
          </Eyebrow>

          <h2 className="font-display font-bold text-[clamp(2.35rem,5.5vw,5.25rem)] leading-[0.98] tracking-[-0.035em] text-canvas text-balance max-w-5xl">
            <SplitWords
              text={CONTACT_CONTENT.title}
              renderWord={(word) =>
                word === 'tirar' ? (
                  <span className="contact-underline-word relative inline-block">
                    tirar
                    <span
                      aria-hidden="true"
                      className="contact-underline-line absolute -bottom-1 left-0 h-[3px] w-full origin-left scale-x-0 bg-lime"
                    />
                  </span>
                ) : (
                  word
                )
              }
            />
          </h2>

          <p className="font-body text-[16px] leading-[1.6] sm:text-[19px] text-cobalt-tint max-w-2xl text-pretty">
            {CONTACT_CONTENT.subtitle}
          </p>

          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-4 pt-2">
            <a
              href={CONTACT_CONTENT.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2.5 min-h-[54px] px-7 py-3.5 rounded-[8px] bg-lime text-on-lime border-2 border-transparent font-display text-[16px] font-bold hover:bg-cobalt hover:text-on-cobalt hover:border-lime transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-2 focus-visible:ring-offset-cobalt"
            >
              <span>Instagram ({CONTACT_CONTENT.instagramHandle})</span>
              <ArrowUpRight
                className="w-5 h-5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              href={`mailto:${CONTACT_CONTENT.email}`}
              className="inline-flex min-w-0 max-w-full flex-wrap items-center justify-center gap-2.5 min-h-[54px] px-5 py-3.5 rounded-[8px] bg-surface text-ink border-2 border-surface font-display text-[16px] font-bold hover:border-lime hover:bg-cobalt-tint transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-2 focus-visible:ring-offset-cobalt"
            >
              <Mail className="w-5 h-5 shrink-0 text-cobalt" aria-hidden="true" />
              <span className="min-w-0 max-w-full break-all">{CONTACT_CONTENT.email}</span>
            </a>

            <button
              ref={copyButtonRef}
              type="button"
              onClick={handleCopyEmail}
              aria-live="polite"
              aria-label={
                copyStatus === 'copied'
                  ? 'E-mail copiado'
                  : copyStatus === 'failed'
                    ? 'Não foi possível copiar o e-mail'
                    : 'Copiar endereço de e-mail'
              }
              className="inline-flex items-center justify-center gap-2 min-h-[54px] px-5 py-3.5 rounded-[8px] bg-surface/10 text-on-cobalt border border-surface/25 font-body text-[16px] font-medium hover:bg-surface hover:text-ink transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-2 focus-visible:ring-offset-cobalt"
            >
              {copyStatus === 'copied' ? (
                <>
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>E-mail copiado</span>
                </>
              ) : copyStatus === 'failed' ? (
                <>
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  <span>Não foi possível copiar</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  <span>Copiar e-mail</span>
                </>
              )}
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-6 pt-6 border-t border-surface/20 text-[16px] text-cobalt-tint">
            <span className="font-mono text-[12px] uppercase tracking-wide text-lime">
              Outras redes
            </span>
            <a
              href={CONTACT_CONTENT.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-body text-[16px] text-canvas hover:text-lime underline underline-offset-4 transition-colors duration-150 rounded-[4px] py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-2 focus-visible:ring-offset-cobalt"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={CONTACT_CONTENT.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-body text-[16px] text-canvas hover:text-lime underline underline-offset-4 transition-colors duration-150 rounded-[4px] py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-2 focus-visible:ring-offset-cobalt"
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
