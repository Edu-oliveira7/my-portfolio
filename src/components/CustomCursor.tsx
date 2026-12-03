import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

type CursorMode = 'default' | 'pointer' | 'view';

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');

  useEffect(() => {
    const pointerQuery = window.matchMedia('(pointer: fine) and (min-width: 64rem)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateEnabled = () => setEnabled(pointerQuery.matches && !motionQuery.matches);
    updateEnabled();
    pointerQuery.addEventListener('change', updateEnabled);
    motionQuery.addEventListener('change', updateEnabled);

    return () => {
      pointerQuery.removeEventListener('change', updateEnabled);
      motionQuery.removeEventListener('change', updateEnabled);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const el = cursorRef.current;
    if (!el) return;

    gsap.set(el, { xPercent: -50, yPercent: -50 });
    const moveX = gsap.quickTo(el, 'x', { duration: 0.22, ease: 'power3.out' });
    const moveY = gsap.quickTo(el, 'y', { duration: 0.22, ease: 'power3.out' });

    const handleMove = (e: MouseEvent) => {
      setVisible(true);
      moveX(e.clientX);
      moveY(e.clientY);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      if (target.closest('[data-cursor="view"]')) {
        setMode('view');
      } else if (target.closest('a, button, [role="button"]')) {
        setMode('pointer');
      } else {
        setMode('default');
      }
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      gsap.killTweensOf(el);
    };
  }, [enabled]);

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={`${enabled ? 'lg:flex' : 'hidden'} hidden fixed top-0 left-0 pointer-events-none z-[9999] items-center justify-center rounded-full transition-[width,height,opacity,background-color] duration-150 ${
        visible ? 'opacity-100' : 'opacity-0'
      } ${
        mode === 'view'
          ? 'w-20 h-20 bg-lime text-on-lime shadow-card-float'
          : mode === 'pointer'
          ? 'w-8 h-8 bg-lime/90 border border-on-lime/25'
          : 'w-4 h-4 bg-lime border border-on-lime/25'
      }`}
    >
      {mode === 'view' && (
        <span className="font-display font-bold text-[16px] tracking-tight text-on-lime">
          Ver
        </span>
      )}
    </div>
  );
}
