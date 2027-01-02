import { useEffect, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function usePortfolioAnimations(heroReady: boolean) {
  const heroReadyRef = useRef(heroReady);
  heroReadyRef.current = heroReady;

  // Hide the hero layers before the first paint, so the intro can never expose
  // the portrait before the entrance timeline is ready.
  useLayoutEffect(() => {
    if (heroReady || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.set('.hero-enter-bg', { opacity: 0.4, scale: 1.04, force3D: true });
    gsap.set('.hero-enter-nav', { y: -14, autoAlpha: 0, force3D: true });
    gsap.set(['.hero-enter-name', '.hero-enter-portrait'], {
      y: 36,
      scale: 0.98,
      autoAlpha: 0,
      force3D: true,
    });
    gsap.set('.hero-reveal-item', { y: 22, autoAlpha: 0, force3D: true });
  }, [heroReady]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let disposed = false;
    let revertContext: (() => void) | undefined;

    const initScrollAnimations = () => {
      if (disposed) return;
      const ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>('.reveal-up').forEach((el) => {
          gsap.from(el, {
            y: 24,
            opacity: 0,
            duration: 0.7,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          });
        });

        gsap.utils.toArray<HTMLElement>('.reveal-stagger').forEach((group) => {
          const cards = group.querySelectorAll('.reveal-card');
          if (cards.length === 0) return;

          gsap.from(cards, {
            y: 24,
            opacity: 0,
            duration: 0.65,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: group,
              start: 'top 84%',
              once: true,
            },
          });
        });

        gsap.utils.toArray<HTMLElement>('h2').forEach((heading) => {
          const words = heading.querySelectorAll('.split-word');
          if (words.length === 0) return;
          gsap.from(words, {
            yPercent: 110,
            opacity: 0,
            duration: 0.55,
            stagger: 0.07,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: heading,
              start: 'top 86%',
              once: true,
            },
          });
        });

        gsap.utils.toArray<HTMLElement>('.parallax-num').forEach((numEl) => {
          const parentSection = numEl.closest('section') ?? numEl;
          gsap.to(numEl, {
            y: -48,
            ease: 'none',
            scrollTrigger: {
              trigger: parentSection,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          });
        });

        const portrait = document.querySelector<HTMLElement>('.about-portrait');
        if (portrait) {
          gsap.fromTo(
            portrait,
            { clipPath: 'inset(100% 0 0 0)' },
            {
              clipPath: 'inset(0 0 0 0)',
              duration: 0.85,
              ease: 'power3.inOut',
              clearProps: 'clipPath',
              scrollTrigger: {
                trigger: portrait,
                start: 'top 82%',
                once: true,
              },
            },
          );
        }

        const limeFrame = document.querySelector<HTMLElement>('.about-lime-frame');
        if (limeFrame) {
          gsap.fromTo(
            limeFrame,
            { x: -12, y: -12 },
            {
              x: 0,
              y: 0,
              duration: 0.7,
              ease: 'power3.out',
              clearProps: 'transform',
              scrollTrigger: {
                trigger: limeFrame,
                start: 'top 82%',
                once: true,
              },
            },
          );
        }

        const timeline = document.querySelector('.process-timeline');
        if (timeline) {
          const lineV = timeline.querySelector('.process-line-v');

          if (lineV) {
            gsap.fromTo(
              lineV,
              { scaleY: 0 },
              {
                scaleY: 1,
                ease: 'none',
                scrollTrigger: {
                  trigger: timeline,
                  start: 'top 80%',
                  end: 'bottom 65%',
                  scrub: 0.6,
                },
              },
            );
          }

          gsap.utils.toArray<HTMLElement>('.process-step').forEach((step, index) => {
            const content = step.querySelector<HTMLElement>(':scope > div:first-child');
            if (!content) return;
            gsap.from(content, {
              x: index % 2 === 0 ? -28 : 28,
              y: 12,
              opacity: 0,
              duration: 0.65,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: step,
                start: 'top 82%',
                once: true,
              },
            });
          });

          gsap.utils.toArray<HTMLElement>('.process-step-circle').forEach((circle) => {
            const fill = circle.querySelector<HTMLElement>('.process-step-fill');
            const label = circle.querySelector<HTMLElement>('.process-step-after');
            if (!fill || !label) return;
            ScrollTrigger.create({
              trigger: circle,
              start: 'center 72%',
              once: true,
              onEnter: () => {
                gsap.to(fill, { scale: 1, duration: 0.42, ease: 'power2.out' });
                gsap.to(label, { opacity: 1, duration: 0.24, ease: 'power1.out' });
              },
            });
          });
        }

        gsap.utils.toArray<HTMLUListElement>('ul').forEach((list) => {
          const chips = list.querySelectorAll('.stack-chip');
          if (chips.length === 0) return;
          gsap.from(chips, {
            scale: 0.9,
            opacity: 0,
            duration: 0.45,
            stagger: 0.06,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: list,
              start: 'top 88%',
              once: true,
            },
          });
        });

        gsap.utils.toArray<HTMLImageElement>('.project-preview-image').forEach((image, index) => {
          const article = image.closest('article');
          if (!article) return;
          gsap.fromTo(
            image,
            { yPercent: index % 2 === 0 ? -3 : 3 },
            {
              yPercent: index % 2 === 0 ? 3 : -3,
              ease: 'none',
              scrollTrigger: {
                trigger: article,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.6,
              },
            },
          );
        });

        const contactUnderline = document.querySelector<HTMLElement>('.contact-underline-line');
        if (contactUnderline) {
          gsap.to(contactUnderline, {
            scaleX: 1,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: contactUnderline,
              start: 'top 86%',
              once: true,
            },
          });
        }

        gsap.utils.toArray<HTMLElement>('[data-marquee-track]').forEach((track) => {
          const direction = track.dataset.marqueeDirection;
          const duration = Math.max(track.scrollWidth / 2, 1) / 60;
          const tween =
            direction === 'left'
              ? gsap.to(track, {
                  xPercent: -50,
                  repeat: -1,
                  duration,
                  ease: 'none',
                  paused: true,
                })
              : gsap.fromTo(
                  track,
                  { xPercent: -50 },
                  {
                    xPercent: 0,
                    repeat: -1,
                    duration,
                    ease: 'none',
                    paused: true,
                  },
                );
          ScrollTrigger.create({
            trigger: track,
            start: 'top bottom',
            end: 'bottom top',
            onToggle: (trigger) => {
              if (trigger.isActive) tween.play();
              else tween.pause();
            },
            onUpdate: (trigger) => {
              if (direction === 'right') {
                tween.timeScale(1 + Math.min(Math.abs(trigger.getVelocity()) / 6000, 0.18));
              }
            },
            onLeave: () => tween.timeScale(1),
            onLeaveBack: () => tween.timeScale(1),
          });
          if (ScrollTrigger.isInViewport(track)) tween.play();
        });
      });

      revertContext = () => ctx.revert();
    };

    void document.fonts.ready.then(() => {
      requestAnimationFrame(initScrollAnimations);
    });

    const handleLoad = () => ScrollTrigger.refresh();
    if (document.readyState === 'complete') handleLoad();
    else window.addEventListener('load', handleLoad, { once: true });

    return () => {
      disposed = true;
      window.removeEventListener('load', handleLoad);
      revertContext?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Fluid single-stage Hero entrance: background, "EDUARDO" and the portrait enter
  // together on GPU-composited layers, pause briefly, then reveal navbar and texts.
  useLayoutEffect(() => {
    if (!heroReady) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const context = gsap.context(() => {
      const heroTargets = [
        '.hero-enter-bg',
        '.hero-enter-name',
        '.hero-enter-portrait',
        '.hero-enter-nav',
        '.hero-reveal-item',
      ];

      const tl = gsap.timeline({
        defaults: { force3D: true },
        onComplete: () => {
          gsap.set(heroTargets, { clearProps: 'transform,opacity,visibility,willChange' });
          ScrollTrigger.refresh();
        },
      });

      tl.fromTo(
        '.hero-enter-bg',
        { opacity: 0.4, scale: 1.04 },
        { opacity: 1, scale: 1, duration: 1.0, ease: 'power2.out', immediateRender: true },
        0,
      )
        .fromTo(
          ['.hero-enter-name', '.hero-enter-portrait'],
          { y: 36, scale: 0.98, autoAlpha: 0 },
          { y: 0, scale: 1, autoAlpha: 1, duration: 0.95, ease: 'power3.out', immediateRender: true },
          0,
        )
        .fromTo(
          '.hero-enter-nav',
          { y: -14, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.7, ease: 'power2.out', immediateRender: true },
          1.45,
        )
        .fromTo(
          '.hero-reveal-item',
          { y: 22, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.8,
            stagger: 0.14,
            ease: 'power3.out',
            immediateRender: true,
          },
          1.45,
        );
    });

    return () => {
      context.revert();
    };
  }, [heroReady]);
}
