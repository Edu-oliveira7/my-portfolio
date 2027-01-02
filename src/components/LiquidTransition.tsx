import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const VIEW_WIDTH = 1440;
const VIEW_HEIGHT = 240;

/**
 * Generates an organic multi-crest cubic Bezier liquid wave path anchored to the
 * bottom edge of the SVG (y = VIEW_HEIGHT), rising upward as `surge` increases.
 */
function buildWavePath(
  baseY: number,
  amplitude: number,
  phase: number,
  segments = 6,
): string {
  const step = VIEW_WIDTH / segments;
  const startY = baseY + Math.sin(phase) * amplitude * 0.55;
  let d = `M 0 ${VIEW_HEIGHT} L 0 ${startY.toFixed(2)}`;

  let prevX = 0;
  let prevY = startY;

  for (let i = 1; i <= segments; i++) {
    const x = i * step;
    const angle = phase + i * 1.18;
    const wave = Math.sin(angle) + Math.cos(angle * 0.65 - phase * 0.35) * 0.45;
    const y = Math.max(8, Math.min(VIEW_HEIGHT, baseY + wave * amplitude));

    const cp1x = prevX + step * 0.48;
    const cp1y = prevY;
    const cp2x = x - step * 0.48;
    const cp2y = y;

    d += ` C ${cp1x.toFixed(2)} ${cp1y.toFixed(2)}, ${cp2x.toFixed(2)} ${cp2y.toFixed(2)}, ${x.toFixed(2)} ${y.toFixed(2)}`;
    prevX = x;
    prevY = y;
  }

  d += ` L ${VIEW_WIDTH} ${VIEW_HEIGHT} Z`;
  return d;
}

const DROPLETS = [
  { x: 165, r: 9, offset: 0.4, speed: 1.25, fill: '#D9F24A' },
  { x: 420, r: 6, offset: 1.7, speed: 1.05, fill: '#E8EDFB' },
  { x: 690, r: 12, offset: 2.6, speed: 1.4, fill: '#D9F24A' },
  { x: 960, r: 7, offset: 0.9, speed: 1.15, fill: '#D9F24A' },
  { x: 1210, r: 10, offset: 3.8, speed: 1.3, fill: '#E8EDFB' },
];

export function LiquidTransition() {
  const anchorRef = useRef<HTMLDivElement>(null);
  const limePathRef = useRef<SVGPathElement>(null);
  const mistPathRef = useRef<SVGPathElement>(null);
  const bodyPathRef = useRef<SVGPathElement>(null);
  const dropletRefs = useRef<Array<SVGCircleElement | null>>([]);

  useEffect(() => {
    const anchor = anchorRef.current;
    const limePath = limePathRef.current;
    const mistPath = mistPathRef.current;
    const bodyPath = bodyPathRef.current;
    if (!anchor || !limePath || !mistPath || !bodyPath) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      limePath.setAttribute('d', `M 0 ${VIEW_HEIGHT} L ${VIEW_WIDTH} ${VIEW_HEIGHT} Z`);
      mistPath.setAttribute('d', `M 0 ${VIEW_HEIGHT} L ${VIEW_WIDTH} ${VIEW_HEIGHT} Z`);
      bodyPath.setAttribute('d', buildWavePath(VIEW_HEIGHT - 22, 10, 0.6));
      return;
    }

    const triggerEl = anchor.parentElement ?? anchor;
    const heroShell = document.querySelector<HTMLElement>('[data-hero-shell]');
    const heroVeil = document.querySelector<HTMLElement>('[data-hero-veil]');

    let targetProgress = 0;
    let smoothProgress = 0;
    let velocityEnergy = 0;
    let driftPhase = 0;
    let wasSettled = false;

    const renderFrame = (time: number, force = false) => {
      // Smoothly chase target scroll progress so liquid has organic inertia
      smoothProgress += (targetProgress - smoothProgress) * 0.14;
      velocityEnergy *= 0.9;

      const atStart = targetProgress === 0 && smoothProgress < 0.001 && velocityEnergy < 0.006;
      const atEnd = targetProgress === 1 && smoothProgress > 0.999 && velocityEnergy < 0.006;
      if (!force && (atStart || atEnd)) {
        if (wasSettled) return;
        wasSettled = true;
        smoothProgress = targetProgress;
        velocityEnergy = 0;
        const flatPath = `M 0 ${VIEW_HEIGHT} L ${VIEW_WIDTH} ${VIEW_HEIGHT} Z`;
        limePath.setAttribute('d', flatPath);
        mistPath.setAttribute('d', flatPath);
        bodyPath.setAttribute('d', flatPath);
        DROPLETS.forEach((_, idx) => {
          const el = dropletRefs.current[idx];
          if (el) el.setAttribute('opacity', '0');
        });
        if (heroShell) {
          heroShell.style.transform =
            targetProgress === 1 ? 'translate3d(0, -26px, 0) scale(0.945)' : '';
        }
        if (heroVeil) {
          heroVeil.style.opacity = targetProgress === 1 ? '0.34' : '0';
        }
        return;
      }

      wasSettled = false;
      driftPhase = time * 1.15;

      const p = Math.max(0, Math.min(1, smoothProgress));
      // Bell-shaped surge: 0 at rest, peaks dramatically mid-transition, settles flat at 1
      const surge = Math.sin(p * Math.PI);
      const activeFactor = Math.min(1, surge * 1.25);
      const wobble = Math.min(48, velocityEnergy * 28);

      // Leading electric-lime crest surges slightly higher ahead of the main liquid
      const limeBaseY = VIEW_HEIGHT - activeFactor * 155 - wobble * 0.55;
      const limeAmp = (28 + wobble * 0.95) * activeFactor;
      limePath.setAttribute(
        'd',
        buildWavePath(limeBaseY, limeAmp, driftPhase * 1.05 + p * 3.8),
      );

      // Translucent mist wave trails slightly behind for layered fluid depth
      const mistBaseY = VIEW_HEIGHT - activeFactor * 124 - wobble * 0.35;
      const mistAmp = (24 + wobble * 0.72) * activeFactor;
      mistPath.setAttribute(
        'd',
        buildWavePath(mistBaseY, mistAmp, -driftPhase * 0.85 + p * 4.9 + 1.4),
      );

      // Main solid canvas-alt (#EFF3F8) body merges seamlessly into #projetos
      const bodyBaseY = VIEW_HEIGHT - activeFactor * 94 - wobble * 0.2;
      const bodyAmp = (19 + wobble * 0.52) * activeFactor;
      bodyPath.setAttribute(
        'd',
        buildWavePath(bodyBaseY, bodyAmp, driftPhase * 0.7 + p * 3.1 + 2.6),
      );

      // Subtle rising liquid droplets floating just off the crest while surging
      DROPLETS.forEach((drop, idx) => {
        const el = dropletRefs.current[idx];
        if (!el) return;
        const opacity = Math.max(0, Math.min(0.95, (surge - 0.14) * 1.55));
        const bob = Math.sin(driftPhase * 1.3 + drop.offset) * 10;
        const lift = surge * (145 * drop.speed + wobble * 0.9);
        const cy = Math.max(-24, VIEW_HEIGHT - lift + bob);
        const scale = 0.5 + surge * 0.7;

        el.setAttribute('cy', cy.toFixed(1));
        el.setAttribute('r', (drop.r * scale).toFixed(2));
        el.setAttribute('opacity', opacity.toFixed(2));
      });

      // Subtle depth pull-back on the sticky Hero as the liquid rises over it
      if (heroShell) {
        const scale = 1 - p * 0.055;
        const yOffset = -p * 26;
        heroShell.style.transform =
          p > 0.002 ? `translate3d(0, ${yOffset.toFixed(1)}px, 0) scale(${scale.toFixed(4)})` : '';
      }
      if (heroVeil) {
        heroVeil.style.opacity = (p * 0.34).toFixed(3);
      }
    };

    const ctx = gsap.context(() => {
      const st = ScrollTrigger.create({
        trigger: triggerEl,
        start: 'top bottom',
        end: 'top 12%',
        onUpdate: (self) => {
          targetProgress = self.progress;
          const v = Math.min(2.2, Math.abs(self.getVelocity()) / 1100);
          if (v > velocityEnergy) velocityEnergy = v;
        },
        onLeaveBack: () => {
          targetProgress = 0;
        },
        onLeave: () => {
          targetProgress = 1;
        },
      });

      targetProgress = st.progress;
      smoothProgress = st.progress;
      renderFrame(0, true);
    }, anchor);

    const onTick = (time: number) => {
      renderFrame(time);
    };
    gsap.ticker.add(onTick);

    return () => {
      gsap.ticker.remove(onTick);
      if (heroShell) heroShell.style.transform = '';
      if (heroVeil) heroVeil.style.opacity = '0';
      ctx.revert();
    };
  }, []);

  return (
    <div
      ref={anchorRef}
      aria-hidden="true"
      className="pointer-events-none select-none absolute left-0 right-0 bottom-full -mb-[2px] w-full h-[150px] sm:h-[210px] lg:h-[250px] overflow-visible z-20"
    >
      <svg
        viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
        preserveAspectRatio="none"
        className="block w-full h-full overflow-visible"
      >
        <path ref={limePathRef} fill="#D9F24A" fillOpacity="0.95" d="" />
        <path ref={mistPathRef} fill="#E8EDFB" fillOpacity="0.92" d="" />
        <path ref={bodyPathRef} fill="#EFF3F8" d="" />
        {DROPLETS.map((drop, idx) => (
          <circle
            key={`${drop.x}-${drop.offset}`}
            ref={(el) => {
              dropletRefs.current[idx] = el;
            }}
            cx={drop.x}
            cy={VIEW_HEIGHT}
            r={drop.r}
            fill={drop.fill}
            opacity="0"
          />
        ))}
      </svg>
    </div>
  );
}
