import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

interface IntroOverlayProps {
  onComplete: () => void;
}

const COLS = 4;
const ROWS = 6;
const FIRST_NAME = 'Eduardo'.split('');
const LAST_NAME = 'Oliveira'.split('');
const TOTAL_FRAGMENTS = COLS * ROWS;
const INTRO_READ_TIME_SECONDS = 2;
const INTRO_READ_TIME_MS = INTRO_READ_TIME_SECONDS * 1000;
const CURTAIN_START_SECONDS = 2.55 + INTRO_READ_TIME_SECONDS;

// Deterministic radial/kinetic scatter vectors for the VEED-style disassembly
function getScatterVector(row: number, col: number) {
  const centerR = (ROWS - 1) / 2;
  const centerC = (COLS - 1) / 2;
  const dr = row - centerR;
  const dc = col - centerC;
  const angle = Math.atan2(dr, dc);
  const dist = Math.hypot(dr, dc) + 0.8;
  const seed = ((row * 7 + col * 13) % 11) - 5;
  const spreadX = 36 + dist * 24;
  const spreadY = 22 + dist * 16;

  return {
    dx: Math.cos(angle) * spreadX + seed * 6,
    dy: Math.sin(angle) * spreadY + (((row + col) % 3) - 1) * 14,
    rot: seed * 5.2,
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

    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        // Slight sub-percent overlap prevents hairline subpixel gaps before disassembly
        const top = Math.max(0, (r / ROWS) * 100 - 0.25);
        const right = Math.max(0, ((COLS - 1 - c) / COLS) * 100 - 0.25);
        const bottom = Math.max(0, ((ROWS - 1 - r) / ROWS) * 100 - 0.25);
        const left = Math.max(0, (c / COLS) * 100 - 0.25);
        const originX = ((c + 0.5) / COLS) * 100;
        const originY = ((r + 0.5) / ROWS) * 100;

        list.push({
          id: r * COLS + c,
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
    ScrollTrigger.refresh();
    onComplete();
  }, [onComplete]);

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
        nameEl.style.transition = 'opacity 400ms ease-out';
        requestAnimationFrame(() => {
          nameEl.style.opacity = '1';
        });
      }
      const holdTimer = window.setTimeout(() => {
        if (panelEl) {
          panelEl.style.transition = 'opacity 250ms ease-out';
          panelEl.style.opacity = '0';
        }
      }, 650 + INTRO_READ_TIME_MS);
      const endTimer = window.setTimeout(finishIntro, 900 + INTRO_READ_TIME_MS);

      return () => {
        window.clearTimeout(holdTimer);
        window.clearTimeout(endTimer);
        document.body.style.overflow = '';
        document.documentElement.style.overflow = '';
      };
    }

    let disposed = false;
    let cleanup: (() => void) | undefined;

    const runAnimation = () => {
      if (disposed) return;
      const overlay = overlayRef.current;
      const eWrapper = eWrapperRef.current;
      const progress = progressRef.current;
      const underline = underlineRef.current;
      const subtitle = subtitleRef.current;
      const nameWrapper = nameWrapperRef.current;

      if (!overlay || !eWrapper || !progress || !nameWrapper) {
        finishIntro();
        return;
      }

      const ctx = gsap.context(() => {
        const fragEls = gsap.utils.toArray<HTMLElement>('.e-fragment', eWrapper);
        const letterEls = gsap.utils.toArray<HTMLElement>('.intro-letter', nameWrapper);

        // Measure after fonts are ready and before GSAP scales down eWrapper
        gsap.set(eWrapper, { scale: 1, opacity: 0 });
        const fragRects = fragEls.map((el) => el.getBoundingClientRect());
        const letterRects = letterEls.map((el) => el.getBoundingClientRect());
        const isMobile = window.innerWidth < 640;
        const scatterScale = isMobile ? 0.56 : 1;

        // Initial states
        gsap.set(eWrapper, { scale: 0.72, opacity: 0 });
        gsap.set(progress, { scaleX: 0 });
        gsap.set(letterEls, { opacity: 0, scale: 0.68, y: 16, color: 'var(--color-lime)' });
        if (underline) gsap.set(underline, { scaleX: 0 });
        if (subtitle) gsap.set(subtitle, { opacity: 0, y: 10 });

        const tl = gsap.timeline({
          onComplete: finishIntro,
        });
        timelineRef.current = tl;

        // Bottom progress hairline completes as the name lockup exits
        tl.to(
          progress,
          {
            scaleX: 1,
            duration: CURTAIN_START_SECONDS,
            ease: 'power1.inOut',
          },
          0,
        );

        // 1. 0.0 - 0.5s: Bold initial "E" snaps cleanly into center
        tl.to(
          eWrapper,
          {
            scale: 1,
            opacity: 1,
            duration: 0.48,
            ease: 'power4.out',
          },
          0,
        );

        // 2. 0.52 - 1.05s: VEED-style kinetic disassembly ("desmonta a letra inicial")
        fragEls.forEach((frag, idx) => {
          const tile = tiles[idx];
          const dx = tile.scatter.dx * scatterScale;
          const dy = tile.scatter.dy * scatterScale;

          tl.to(
            frag,
            {
              keyframes: [
                {
                  x: (idx % 2 === 0 ? 4 : -4) * scatterScale,
                  y: (idx % 3 === 0 ? -3 : 3) * scatterScale,
                  duration: 0.1,
                  ease: 'power1.inOut',
                },
                {
                  x: dx,
                  y: dy,
                  rotation: tile.scatter.rot,
                  scale: 0.88,
                  duration: 0.42,
                  ease: 'power3.out',
                },
              ],
            },
            0.52 + (idx % 4) * 0.014,
          );
        });

        // 3. 1.0 - 2.1s: Disassembled fragments stream into every letter of "Eduardo Oliveira"
        const totalLetters = letterEls.length;
        fragEls.forEach((frag, idx) => {
          const targetIdx = Math.min(
            totalLetters - 1,
            Math.floor((idx / TOTAL_FRAGMENTS) * totalLetters),
          );
          const fRect = fragRects[idx];
          const lRect = letterRects[targetIdx];
          const tile = tiles[idx];

          const fragCenterX = fRect.left + fRect.width * ((tile.col + 0.5) / COLS);
          const fragCenterY = fRect.top + fRect.height * ((tile.row + 0.5) / ROWS);
          const targetCenterX = lRect.left + lRect.width / 2;
          const targetCenterY = lRect.top + lRect.height / 2;

          const destX = targetCenterX - fragCenterX;
          const destY = targetCenterY - fragCenterY;
          const startX = tile.scatter.dx * scatterScale;
          const startY = tile.scatter.dy * scatterScale;

          const arcSign = idx % 2 === 0 ? -1 : 1;
          const midX = (startX + destX) * 0.5 + arcSign * (isMobile ? 16 : 32);
          const midY = (startY + destY) * 0.5 - (isMobile ? 20 : 40);

          const letterDelay = 0.98 + targetIdx * 0.05;

          tl.to(
            frag,
            {
              keyframes: [
                {
                  x: midX,
                  y: midY,
                  scale: 0.58,
                  rotation: tile.scatter.rot * 0.35,
                  opacity: 0.95,
                  duration: 0.22,
                  ease: 'sine.inOut',
                },
                {
                  x: destX,
                  y: destY,
                  scale: 0.18,
                  rotation: 0,
                  opacity: 0,
                  duration: 0.2,
                  ease: 'power2.in',
                },
              ],
            },
            letterDelay,
          );
        });

        // Letters pop in Electric Lime and settle to Canvas White as fragments land
        letterEls.forEach((letterEl, idx) => {
          const startAt = 1.15 + idx * 0.052;
          tl.to(
            letterEl,
            {
              opacity: 1,
              scale: 1,
              y: 0,
              duration: 0.22,
              ease: 'back.out(1.7)',
            },
            startAt,
          );
          tl.to(
            letterEl,
            {
              color: 'var(--color-canvas)',
              duration: 0.16,
              ease: 'power1.out',
            },
            startAt + 0.13,
          );
        });

        // 4. 2.1 - 2.55s: Full name lockup + Lime underline + role mono subtitle
        if (underline) {
          tl.to(
            underline,
            {
              scaleX: 1,
              duration: 0.32,
              ease: 'power3.out',
            },
            2.08,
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
            2.18,
          );
        }

        // 5. Hold the full name lockup for reading before the curtain reveals the Hero
        tl.to(
          overlay,
          {
            yPercent: -100,
            duration: 0.55,
            ease: 'power4.inOut',
          },
          CURTAIN_START_SECONDS,
        );
      }, overlay);

      cleanup = () => ctx.revert();
    };

    void document.fonts.ready.then(() => {
      requestAnimationFrame(runAnimation);
    });

    const handleLoad = () => ScrollTrigger.refresh();
    if (document.readyState === 'complete') handleLoad();
    else window.addEventListener('load', handleLoad, { once: true });

    return () => {
      disposed = true;
      window.removeEventListener('load', handleLoad);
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
      className="fixed inset-0 z-[100] bg-cobalt flex flex-col items-center justify-center overflow-hidden select-none px-5"
    >
      {/* Subtle Architectural Corner Guides */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 sm:inset-10 border border-canvas/10 rounded-[20px]"
      />

      {/* Giant Initial "E" that disassembles into kinetic shards */}
      {!reducedMotion && (
        <div
          ref={eWrapperRef}
          aria-hidden="true"
          className="relative w-[30vh] h-[38vh] max-w-[78vw] flex items-center justify-center pointer-events-none opacity-0"
        >
          {tiles.map((tile) => (
            <div
              key={tile.id}
              style={{
                clipPath: tile.clipPath,
                transformOrigin: tile.origin,
              }}
              className="e-fragment absolute inset-0 flex items-center justify-center"
            >
              <span className="font-display font-bold text-[38vh] leading-none text-lime block">
                E
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Assembled Full Name Lockup */}
      <div
        ref={nameWrapperRef}
        className="absolute inset-x-5 flex flex-col items-center justify-center text-center pointer-events-none"
      >
        <div className="font-display font-bold text-[12vw] sm:text-[7.5vw] lg:text-[6.5vw] leading-[0.98] tracking-[-0.03em] text-canvas flex flex-col sm:flex-row sm:gap-[0.26em] items-center justify-center">
          <span className="inline-flex">
            {FIRST_NAME.map((char, idx) => (
              <span
                key={`fn-${idx}`}
                className={`intro-letter inline-block ${
                  reducedMotion ? 'text-canvas' : 'opacity-0'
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
                  reducedMotion ? 'text-canvas' : 'opacity-0'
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
              className="h-[3px] w-24 sm:w-36 bg-lime origin-center rounded-full scale-x-0"
            />
            <p
              ref={subtitleRef}
              className="font-mono text-[12px] sm:text-[13px] font-medium text-canvas/90 uppercase tracking-[0.14em] opacity-0"
            >
              Sistemas · Aplicações Web · UI/UX
            </p>
          </div>
        )}
      </div>

      {/* Bottom 2px Lime Progress Line */}
      {!reducedMotion && (
        <div
          ref={progressRef}
          aria-hidden="true"
          className="absolute bottom-0 left-0 w-full h-[2px] bg-lime origin-left"
        />
      )}
    </div>
  );
}
