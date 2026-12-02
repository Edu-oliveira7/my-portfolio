import { useEffect } from 'react';

export function usePortfolioAnimations(heroReady: boolean) {
  // General scroll animations, marquees, parallax, and floating elements
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let cleanupContext: (() => void) | undefined;

    const initScrollAnimations = () => {
      const gsap = window.gsap;
      const ScrollTrigger = window.ScrollTrigger;
      if (!gsap || !ScrollTrigger) return;

      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        // Hold hero lines below mask until intro panel finishes rising
        const heroLines = gsap.utils.toArray('.hero-line-inner');
        if (!heroReady && heroLines.length > 0) {
          gsap.set(heroLines, { yPercent: 105 });
        }

        // Hero floating chips & code card gentle loop
        const floatItems = gsap.utils.toArray('.hero-float');
        floatItems.forEach((item, index) => {
          gsap.to(item, {
            y: index % 2 === 0 ? -9 : 9,
            duration: 2.6 + (index % 3) * 0.45,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          });
        });

        // Continuous infinite marquee loops (Hero left, Stack right)
        const leftTrack = gsap.utils.toArray('.marquee-track-left');
        if (leftTrack.length > 0) {
          gsap.to(leftTrack, {
            xPercent: -50,
            repeat: -1,
            duration: 24,
            ease: 'none',
          });
        }

        const rightTrack = gsap.utils.toArray('.marquee-track-right');
        if (rightTrack.length > 0) {
          gsap.fromTo(
            rightTrack,
            { xPercent: -50 },
            {
              xPercent: 0,
              repeat: -1,
              duration: 26,
              ease: 'none',
            },
          );
        }

        // Section fade + 24px rise on scroll
        gsap.utils.toArray('.reveal-up').forEach((el) => {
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

        // Card staggers inside sections
        gsap.utils.toArray('.reveal-stagger').forEach((group) => {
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

        // Giant section numbers subtle parallax
        gsap.utils.toArray('.parallax-num').forEach((numEl) => {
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

        // Process timeline line draw on scroll
        const timeline = document.querySelector('.process-timeline');
        if (timeline) {
          const lineH = timeline.querySelector('.process-line-h');
          const lineV = timeline.querySelector('.process-line-v');

          if (lineH) {
            gsap.fromTo(
              lineH,
              { scaleX: 0 },
              {
                scaleX: 1,
                ease: 'none',
                scrollTrigger: {
                  trigger: timeline,
                  start: 'top 78%',
                  end: 'bottom 65%',
                  scrub: 0.6,
                },
              },
            );
          }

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
        }
      });

      cleanupContext = () => ctx.revert();
    };

    if (window.gsap && window.ScrollTrigger) {
      initScrollAnimations();
    } else {
      window.addEventListener('load', initScrollAnimations, { once: true });
    }

    return () => {
      window.removeEventListener('load', initScrollAnimations);
      cleanupContext?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Hero headline masked reveal triggered at the exact moment intro completes
  useEffect(() => {
    if (!heroReady) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const triggerHeroReveal = () => {
      const gsap = window.gsap;
      if (!gsap) return;
      const heroLines = gsap.utils.toArray('.hero-line-inner');
      if (heroLines.length === 0) return;

      gsap.fromTo(
        heroLines,
        { yPercent: 105 },
        {
          yPercent: 0,
          duration: 0.85,
          stagger: 0.12,
          ease: 'power4.out',
          clearProps: 'transform',
        },
      );
    };

    if (window.gsap) {
      triggerHeroReveal();
    } else {
      window.addEventListener('load', triggerHeroReveal, { once: true });
      return () => window.removeEventListener('load', triggerHeroReveal);
    }
  }, [heroReady]);
}
