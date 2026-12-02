import { useEffect, useRef, useState } from 'react';

type CursorMode = 'default' | 'pointer' | 'view';

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);

    const el = cursorRef.current;
    const gsap = window.gsap;

    const moveX = gsap ? gsap.quickTo(el, 'x', { duration: 0.22, ease: 'power3.out' }) : null;
    const moveY = gsap ? gsap.quickTo(el, 'y', { duration: 0.22, ease: 'power3.out' }) : null;

    const handleMove = (e: MouseEvent) => {
      setVisible(true);
      if (moveX && moveY) {
        moveX(e.clientX);
        moveY(e.clientY);
      } else if (el) {
        el.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }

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
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={`hidden lg:flex fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-[9999] items-center justify-center rounded-full transition-[width,height,opacity,background-color] duration-150 ${
        visible ? 'opacity-100' : 'opacity-0'
      } ${
        mode === 'view'
          ? 'w-20 h-20 bg-[#D9F24A] text-[#0F172A] shadow-card-float'
          : mode === 'pointer'
          ? 'w-8 h-8 bg-[#D9F24A]/90 border border-[#0F172A]/25'
          : 'w-4 h-4 bg-[#D9F24A] border border-[#0F172A]/25'
      }`}
    >
      {mode === 'view' && (
        <span className="font-['Space_Grotesk'] font-bold text-[15px] tracking-tight text-[#0F172A]">
          Ver
        </span>
      )}
    </div>
  );
}
