import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Github, Linkedin, Mail } from 'lucide-react';
import { CONTACT_CONTENT, HERO_CONTENT } from '../data/portfolio';

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgLayerRef = useRef<HTMLDivElement>(null);
  const giantNameRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const foregroundRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointerQuery = window.matchMedia('(pointer: fine)');

    let cleanupParallax: (() => void) | undefined;

    const setupParallax = () => {
      cleanupParallax?.();
      cleanupParallax = undefined;

      const layers = [
        { el: bgLayerRef.current, depthX: 8, depthY: 6 },
        { el: giantNameRef.current, depthX: 22, depthY: 12 },
        { el: portraitRef.current, depthX: 42, depthY: 16 },
        { el: foregroundRef.current, depthX: 10, depthY: 5 },
      ].filter((item): item is { el: HTMLDivElement; depthX: number; depthY: number } =>
        Boolean(item.el),
      );

      if (motionQuery.matches || !pointerQuery.matches) {
        layers.forEach(({ el }) => gsap.set(el, { x: 0, y: 0 }));
        return;
      }

      const movers = layers.map(({ el, depthX, depthY }) => ({
        depthX,
        depthY,
        moveX: gsap.quickTo(el, 'x', { duration: 0.75, ease: 'power3.out' }),
        moveY: gsap.quickTo(el, 'y', { duration: 0.75, ease: 'power3.out' }),
      }));

      const handleMove = (event: PointerEvent) => {
        const rect = section.getBoundingClientRect();
        const nx = (event.clientX - rect.left) / rect.width - 0.5;
        const ny = (event.clientY - rect.top) / rect.height - 0.5;

        movers.forEach(({ depthX, depthY, moveX, moveY }) => {
          moveX(-nx * depthX);
          moveY(-ny * depthY);
        });
      };

      const handleLeave = () => {
        movers.forEach(({ moveX, moveY }) => {
          moveX(0);
          moveY(0);
        });
      };

      section.addEventListener('pointermove', handleMove, { passive: true });
      section.addEventListener('pointerleave', handleLeave);

      cleanupParallax = () => {
        section.removeEventListener('pointermove', handleMove);
        section.removeEventListener('pointerleave', handleLeave);
        layers.forEach(({ el }) => {
          gsap.killTweensOf(el);
          gsap.set(el, { x: 0, y: 0 });
        });
      };
    };

    setupParallax();
    motionQuery.addEventListener('change', setupParallax);
    pointerQuery.addEventListener('change', setupParallax);

    return () => {
      motionQuery.removeEventListener('change', setupParallax);
      pointerQuery.removeEventListener('change', setupParallax);
      cleanupParallax?.();
    };
  }, []);

  const socialLinks = [
    {
      label: 'GitHub',
      href: CONTACT_CONTENT.githubUrl,
      icon: Github,
      external: true,
    },
    {
      label: 'LinkedIn',
      href: CONTACT_CONTENT.linkedinUrl,
      icon: Linkedin,
      external: true,
    },
    {
      label: 'Gmail',
      href: `mailto:${CONTACT_CONTENT.email}`,
      icon: Mail,
      external: false,
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="inicio"
      className="relative w-full min-h-[100svh] md:h-[100svh] overflow-hidden bg-cobalt text-white select-none flex flex-col md:block"
    >
      {/* CAMADA 1: Fundo cobalto com profundidade sutil */}
      <div
        ref={bgLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 z-[1]"
      >
        <div
          className="hero-enter-bg h-full w-full"
          style={{
            background:
              'radial-gradient(ellipse 70% 65% at 50% 42%, #2449D8 0%, #1D3FBF 55%, #16329B 100%)',
          }}
        />
      </div>

      {/* CAMADA 2: Nome gigante "EDUARDO" em verde-lima atrás da foto, largo no mobile e desktop */}
      <div className="pointer-events-none relative z-[2] pt-[74px] sm:pt-[86px] shrink-0 md:pt-0 md:absolute md:inset-0">
        <div
          ref={giantNameRef}
          aria-hidden="true"
          className="flex justify-center px-[2.5vw] sm:px-[3vw] md:absolute md:inset-x-0 md:top-[12.5%] lg:top-[14%]"
        >
          <span
            className="hero-enter-name font-display font-bold uppercase leading-[0.86] tracking-[-0.045em] md:tracking-[-0.03em] text-[#D9F24A] whitespace-nowrap block"
            style={{
              fontSize: 'clamp(58px, 21.2vw, 400px)',
            }}
          >
            <span className="block origin-top scale-y-[1.42] md:scale-y-100">EDUARDO</span>
          </span>
        </div>
      </div>

      {/* CAMADA 3: Retrato recortado sem fundo, ancorado na base do conteúdo no mobile e na base da tela no desktop */}
      <div className="pointer-events-none relative z-[3] flex-1 -mt-8 sm:-mt-10 -mb-14 sm:-mb-16 flex items-end justify-center md:flex-none md:mt-0 md:mb-0 md:absolute md:-bottom-3 md:left-1/2 md:-translate-x-1/2 md:h-[calc(78svh+12px)]">
        <div ref={portraitRef} className="w-full h-full flex items-end justify-center">
          <img
            src="/assets/eduardo-hero.png"
            alt="Retrato de Eduardo Oliveira"
            width={1162}
            height={796}
            decoding="async"
            loading="eager"
            className="hero-enter-portrait hero-portrait-mask w-[144vw] max-w-[620px] sm:w-[112vw] sm:max-w-[700px] h-auto shrink-0 md:h-full md:w-auto md:max-w-[92vw] object-contain object-bottom md:drop-shadow-[0_20px_42px_rgba(10,37,64,0.38)]"
          />
        </div>
      </div>

      {/* CAMADA 4: Gradiente de leitura na base */}
      <div
        aria-hidden="true"
        className="hero-bottom-gradient pointer-events-none absolute inset-x-0 bottom-0 z-[4] h-[44%] sm:h-[40%] md:h-[26%]"
      />

      {/* CAMADA 5: Conteúdo de frente */}
      <div
        ref={foregroundRef}
        className="relative z-[5] w-full px-5 sm:px-10 pt-3 pb-5 sm:pb-6 shrink-0 md:h-full md:max-w-[1440px] md:mx-auto md:px-10 lg:px-14 md:py-0"
      >
        {/* Bloco inferior esquerdo (texto principal da referência + botões de mesmo tamanho) */}
        <div className="hero-reveal-item md:absolute md:left-10 lg:left-14 md:bottom-[22px] lg:bottom-[28px] md:max-w-[430px] flex flex-col items-start">
          <span className="md:hidden font-mono text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#EAFF38] drop-shadow-[0_0_14px_rgba(234,255,56,0.35)] mb-1.5">
            Full Stack Developer
          </span>

          <h1 className="font-display font-bold uppercase text-[clamp(20px,5.2vw,25px)] md:text-[clamp(21px,2.15vw,32px)] leading-[1.06] tracking-[-0.025em] text-white">
            {HERO_CONTENT.titleLines.map((line) => {
              const hasHighlight = line.includes(HERO_CONTENT.highlightWord);
              if (!hasHighlight) {
                return (
                  <span key={line} className="block">
                    {line}
                  </span>
                );
              }

              const [before, after] = line.split(HERO_CONTENT.highlightWord);
              return (
                <span key={line} className="block">
                  {before}
                  <mark className="inline-block rounded-[6px] bg-[#D9F24A] px-2 py-0 text-[#0F172A]">
                    {HERO_CONTENT.highlightWord}
                  </mark>
                  {after}
                </span>
              );
            })}
          </h1>

          <p className="font-body text-[12.5px] sm:text-[13.5px] leading-[1.45] text-white/80 max-w-[330px] md:max-w-[360px] mt-2">
            Desenvolvo sistemas, aplicações e experiências digitais que unem tecnologia,
            funcionalidade e design.
          </p>

          {/* Dois botões exatamente do mesmo tamanho */}
          <div className="mt-3.5 grid grid-cols-2 gap-2.5 sm:gap-3 w-full sm:w-max pointer-events-auto">
            <a
              href={CONTACT_CONTENT.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-[#D9F24A] text-[#0F172A] min-h-[40px] sm:min-h-[42px] px-2.5 sm:px-5 py-2 font-display text-[11px] sm:text-[13px] font-bold text-center whitespace-nowrap hover:brightness-105 transition duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Conversar no Instagram
            </a>

            <a
              href="#projetos"
              className="inline-flex items-center justify-center rounded-full border border-white/55 text-white min-h-[40px] sm:min-h-[42px] px-2.5 sm:px-5 py-2 font-body text-[11px] sm:text-[13px] font-medium text-center whitespace-nowrap hover:border-[#EAFF38] hover:text-[#EAFF38] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EAFF38]"
            >
              Ver projetos
            </a>
          </div>

          {/* Links diretos com ícones no mobile */}
          <nav
            aria-label="Links diretos mobile"
            className="md:hidden mt-3 pt-2.5 border-t border-white/15 w-full flex items-center justify-between text-[12px] font-medium text-white/90 pointer-events-auto"
          >
            {socialLinks.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  className="inline-flex items-center gap-1.5 hover:text-[#EAFF38] transition-colors py-0.5"
                >
                  <Icon className="w-3.5 h-3.5 text-[#EAFF38]" aria-hidden="true" />
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>
        </div>

        {/* Bloco inferior direito (desktop) com cor mais viva e ícones */}
        <div className="hero-reveal-item hidden md:flex flex-col items-end text-right absolute right-10 lg:right-14 bottom-[22px] lg:bottom-[28px]">
          <p className="font-display font-bold text-[clamp(22px,2.4vw,36px)] leading-[1.06] tracking-[-0.02em] text-[#EAFF38] drop-shadow-[0_0_18px_rgba(234,255,56,0.32)]">
            Full Stack
            <br />
            Developer
          </p>

          <nav
            aria-label="Links diretos"
            className="mt-3.5 flex items-center gap-5 pointer-events-auto"
          >
            {socialLinks.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  className="group inline-flex items-center gap-1.5 font-body text-[12.5px] lg:text-[13px] font-medium text-white/90 hover:text-[#EAFF38] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EAFF38] rounded-[4px]"
                >
                  <Icon
                    className="w-4 h-4 text-[#EAFF38] group-hover:scale-110 transition-transform duration-150"
                    aria-hidden="true"
                  />
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>
        </div>
      </div>
    </section>
  );
}
