import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

interface IntroOverlayProps {
  onComplete: () => void;
}

const GRID_SIZE = 6;
const FIRST_NAME = 'Eduardo'.split('');
const LAST_NAME = 'Oliveira'.split('');
const TOTAL_FRAGMENTS = GRID_SIZE * GRID_SIZE;

// Deterministic scatter vectors for the 6x6 fragments so the breakup feels organic yet balanced
function getScatterVector(row: number, col: number) {
  const centerR = (GRID_SIZE - 1) / 2;
  const centerC = (GRID_SIZE - 1) / 2;
  const dr = row - centerR;
  const dc = col - centerC;
  const angle = Math.atan2(dr, dc);
  const dist = Math.hypot(dr, dc) + 0.7;
  const seed = ((row * 7 + col * 13) % 11) - 5;
  const spread = 24 + dist * 16;

  return {
    dx: Math.cos(angle) * spread + seed * 4,
    dy: Math.sin(angle) * spread + (((row + col) % 3) - 1) * 14,
    rot: seed * 3.2,
  };
}

export function IntroOverlay({ onComplete }: IntroOverlayProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const eWrapperRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const underlineRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const nameWrapperRef = useRef<HTMLDivElement>(null);
  const completedRef = useRef(false);
  const timelineRef = useRef<{ kill: () => void } | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  const tiles = useMemo(() => {
    const list: Array<{
      id: number;
      row: number;
      col: number;
      clipPath: string;
      origin: string;
      scatter: { dx: number; dy: number; rot: number };
    }> = [];

    for (let r = 0; r < GRID_SIZE; r++) {
      for (let c = 0; c < GRID_SIZE; c++) {
        const top = (r / GRID_SIZE) * 100;
        const right = ((GRID_SIZE - 1 - c) / GRID_SIZE) * 100;
        const bottom = ((GRID_SIZE - 1 - r) / GRID_SIZE) * 100;
        const left = (c / GRID_SIZE) * 100;
        const originX = ((c + 0.5) / GRID_SIZE) * 100;
        const originY = ((r + 0.5) / GRID_SIZE) * 100;

        list.push({
          id: r * GRID_SIZE + c,
          row: r,
          col: c,
          clipPath: `inset(${top}% ${right}% ${bottom}% ${left}%)`,
          origin: `${originX}% ${originY}%`,
          scatter: getScatterVector(r, c),
        });
      }
    }
    return list;
  }, []);

  const finishIntro = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    timelineRef.current?.kill();
    document.body.style.overflow = '';
    document.documentElement.style.overflow = '';
    onComplete();
  }, [onComplete]);

  const handleSkip = useCallback(() => {
    const gsap = window.gsap;
    const panel = overlayRef.current;
    if (gsap && panel && !completedRef.current) {
      timelineRef.current?.kill();
      gsap.to(panel, {
        yPercent: -100,
        duration: 0.4,
        ease: 'power3.inOut',
        onComplete: finishIntro,
      });
    } else {
      finishIntro();
    }
  }, [finishIntro]);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setReducedMotion(prefersReduced);

    if (prefersReduced) {
      const nameEl = nameWrapperRef.current;
      const panelEl = overlayRef.current;
      if (nameEl) {
        nameEl.style.opacity = '0';
        nameEl.style.transition = 'opacity 500ms ease-out';
        requestAnimationFrame(() => {
          nameEl.style.opacity = '1';
        });
      }
      const holdTimer = window.setTimeout(() => {
        if (panelEl) {
          panelEl.style.transition = 'opacity 300ms ease-out';
          panelEl.style.opacity = '0';
        }
      }, 800);
      const endTimer = window.setTimeout(finishIntro, 1100);

      return () => {
        window.clearTimeout(holdTimer);
        window.clearTimeout(endTimer);
        document.body.style.overflow = '';
        document.documentElement.style.overflow = '';
      };
    }

    let cleanup: (() => void) | undefined;

    const runAnimation = () => {
      const gsap = window.gsap;
      const overlay = overlayRef.current;
      const eWrapper = eWrapperRef.current;
      const progress = progressRef.current;
      const underline = underlineRef.current;
      const subtitle = subtitleRef.current;
      const nameWrapper = nameWrapperRef.current;

      if (!gsap || !overlay || !eWrapper || !progress || !nameWrapper) {
        finishIntro();
        return;
      }

      const ctx = gsap.context(() => {
        const fragEls = gsap.utils.toArray<HTMLElement>('.e-fragment', eWrapper);
        const letterEls = gsap.utils.toArray<HTMLElement>('.intro-letter', nameWrapper);

        // Ensure accurate screen coordinates before timeline runs
        const fragRects = fragEls.map((el) => el.getBoundingClientRect());
        const letterRects = letterEls.map((el) => el.getBoundingClientRect());
        const isMobile = window.innerWidth < 640;
        const scatterScale = isMobile ? 0.58 : 1;

        // Initial states
        gsap.set(eWrapper, { scale: 0.8, opacity: 0 });
        gsap.set(progress, { scaleX: 0 });
        gsap.set(letterEls, { opacity: 0, scale: 0.72, y: 14, color: '#D9F24A' });
        if (underline) gsap.set(underline, { scaleX: 0 });
        if (subtitle) gsap.set(subtitle, { opacity: 0, y: 8 });

        const tl = gsap.timeline({
          onComplete: finishIntro,
        });
        timelineRef.current = tl;

        // Progress bar across 0.0s -> 2.9s
        tl.to(
          progress,
          {
            scaleX: 1,
            duration: 2.9,
            ease: 'power1.inOut',
          },
          0,
        );

        // 1. 0.0 - 0.6s: Giant "E" scales 0.8 -> 1 and fades in
        tl.to(
          eWrapper,
          {
            scale: 1,
            opacity: 1,
            duration: 0.6,
            ease: 'power3.out',
          },
          0,
        );

        // 2. 0.6 - 1.2s: "E" fragments tremble lightly and scatter outward
        fragEls.forEach((frag, idx) => {
          const tile = tiles[idx];
          const dx = tile.scatter.dx * scatterScale;
          const dy = tile.scatter.dy * scatterScale;

          tl.to(
            frag,
            {
              keyframes: [
                {
                  x: (idx % 2 === 0 ? 3 : -3) * scatterScale,
                  y: (idx % 3 === 0 ? -2 : 2) * scatterScale,
                  duration: 0.14,
                  ease: 'power1.inOut',
                },
                {
                  x: dx,
                  y: dy,
                  rotation: tile.scatter.rot,
                  duration: 0.46,
                  ease: 'power2.out',
                },
              ],
            },
            0.6 + (idx % 6) * 0.012,
          );
        });

        // 3. 1.2 - 2.4s: Fragments curve into letter positions & letters form staggered (~60ms each)
        const totalLetters = letterEls.length;
        fragEls.forEach((frag, idx) => {
          const targetIdx = Math.min(
            totalLetters - 1,
            Math.floor((idx / TOTAL_FRAGMENTS) * totalLetters),
          );
          const fRect = fragRects[idx];
          const lRect = letterRects[targetIdx];
          const tile = tiles[idx];

          const fragCenterX = fRect.left + fRect.width * ((tile.col + 0.5) / GRID_SIZE);
          const fragCenterY = fRect.top + fRect.height * ((tile.row + 0.5) / GRID_SIZE);
          const targetCenterX = lRect.left + lRect.width / 2;
          const targetCenterY = lRect.top + lRect.height / 2;

          const destX = targetCenterX - fragCenterX;
          const destY = targetCenterY - fragCenterY;
          const startX = tile.scatter.dx * scatterScale;
          const startY = tile.scatter.dy * scatterScale;

          // Smooth curved arc midpoint
          const arcSign = idx % 2 === 0 ? -1 : 1;
          const midX = (startX + destX) * 0.5 + arcSign * (isMobile ? 16 : 28);
          const midY = (startY + destY) * 0.5 - (isMobile ? 22 : 42);

          const letterDelay = 1.2 + targetIdx * 0.055;

          tl.to(
            frag,
            {
              keyframes: [
                {
                  x: midX,
                  y: midY,
                  scale: 0.65,
                  rotation: tile.scatter.rot * 0.4,
                  opacity: 0.95,
                  duration: 0.24,
                  ease: 'sine.inOut',
                },
                {
                  x: destX,
                  y: destY,
                  scale: 0.22,
                  rotation: 0,
                  opacity: 0,
                  duration: 0.22,
                  ease: 'power2.in',
                },
              ],
            },
            letterDelay,
          );
        });

        // Letters stagger in lime then turn crisp white (#F8FAFC) as each completes
        letterEls.forEach((letterEl, idx) => {
          const startAt = 1.38 + idx * 0.06;
          tl.to(
            letterEl,
            {
              opacity: 1,
              scale: 1,
              y: 0,
              duration: 0.22,
              ease: 'back.out(1.6)',
            },
            startAt,
          );
          tl.to(
            letterEl,
            {
              color: '#F8FAFC',
              duration: 0.16,
              ease: 'power1.out',
            },
            startAt + 0.14,
          );
        });

        // 4. 2.4 - 2.9s: Steady full name + lime underline + "Soluções digitais" mono subtitle
        if (underline) {
          tl.to(
            underline,
            {
              scaleX: 1,
              duration: 0.32,
              ease: 'power3.out',
            },
            2.42,
          );
        }

        if (subtitle) {
          tl.to(
            subtitle,
            {
              opacity: 1,
              y: 0,
              duration: 0.28,
              ease: 'power2.out',
            },
            2.52,
          );
        }

        // 5. 2.9 - 3.5s: Cobalt panel slides up out of viewport (-100%) with strong easing
        tl.to(
          overlay,
          {
            yPercent: -100,
            duration: 0.6,
            ease: 'power4.inOut',
          },
          2.9,
        );
      }, overlay);

      cleanup = () => ctx.revert();
    };

    if (window.gsap) {
      runAnimation();
    } else {
      const fallbackTimer = window.setTimeout(() => {
        if (window.gsap) {
          runAnimation();
        } else {
          finishIntro();
        }
      }, 250);

      const onLoad = () => {
        window.clearTimeout(fallbackTimer);
        runAnimation();
      };
      window.addEventListener('load', onLoad, { once: true });

      return () => {
        window.clearTimeout(fallbackTimer);
        window.removeEventListener('load', onLoad);
        cleanup?.();
        document.body.style.overflow = '';
        document.documentElement.style.overflow = '';
      };
    }

    return () => {
      cleanup?.();
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, [finishIntro, tiles]);

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label="Abertura do portfólio de Eduardo Oliveira"
      className="fixed inset-0 z-[100] bg-[#1D3FBF] flex flex-col items-center justify-center overflow-hidden select-none px-5"
    >
      {/* Fragmented Giant "E" (~40vh height) */}
      {!reducedMotion && (
        <div
          ref={eWrapperRef}
          aria-hidden="true"
          className="relative w-[32vh] h-[40vh] max-w-[78vw] flex items-center justify-center pointer-events-none opacity-0"
        >
          {tiles.map((tile) => (
            <div
              key={tile.id}
              style={{
                clipPath: tile.clipPath,
                transformOrigin: tile.origin,
              }}
              className="e-fragment absolute inset-0 flex items-center justify-center will-change-transform"
            >
              <span className="font-['Space_Grotesk'] font-bold text-[40vh] leading-none text-[#D9F24A] block">
                E
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Final Full Name Centered (8-10vw desktop, 2 lines on mobile) */}
      <div
        ref={nameWrapperRef}
        className="absolute inset-x-5 flex flex-col items-center justify-center text-center pointer-events-none"
      >
        <div className="font-['Space_Grotesk'] font-bold text-[12.5vw] sm:text-[8.5vw] leading-[0.98] tracking-[-0.03em] text-[#F8FAFC] flex flex-col sm:flex-row sm:gap-[0.26em] items-center justify-center">
          <span className="inline-flex">
            {FIRST_NAME.map((char, idx) => (
              <span
                key={`fn-${idx}`}
                className={`intro-letter inline-block ${
                  reducedMotion ? 'text-[#F8FAFC]' : 'opacity-0'
                }`}
              >
                {char}
              </span>
            ))}
          </span>
          <span className="inline-flex">
            {LAST_NAME.map((char, idx) => (
              <span
                key={`ln-${idx}`}
                className={`intro-letter inline-block ${
                  reducedMotion ? 'text-[#F8FAFC]' : 'opacity-0'
                }`}
              >
                {char}
              </span>
            ))}
          </span>
        </div>

        {!reducedMotion && (
          <div className="flex flex-col items-center gap-3 mt-4 sm:mt-5">
            <div
              ref={underlineRef}
              aria-hidden="true"
              className="h-[3px] w-24 sm:w-32 bg-[#D9F24A] origin-center rounded-full scale-x-0"
            />
            <p
              ref={subtitleRef}
              className="font-['JetBrains_Mono'] text-[13px] font-medium text-[#F8FAFC] tracking-[0.06em] opacity-0"
            >
              Soluções digitais
            </p>
          </div>
        )}
      </div>

      {/* Discreet "Pular" Button */}
      <button
        type="button"
        onClick={handleSkip}
        className="absolute bottom-5 right-5 sm:bottom-7 sm:right-8 z-20 min-h-[40px] px-3 py-2 rounded-[8px] font-['JetBrains_Mono'] text-[12px] font-medium text-[#F8FAFC]/70 hover:text-[#D9F24A] transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9F24A]"
      >
        Pular
      </button>

      {/* 2px Lime Progress Line at Bottom */}
      {!reducedMotion && (
        <div
          ref={progressRef}
          aria-hidden="true"
          className="absolute bottom-0 left-0 w-full h-[2px] bg-[#D9F24A] origin-left"
        />
      )}
    </div>
  );
}
