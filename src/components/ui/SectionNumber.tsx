interface SectionNumberProps {
  children: string;
  className?: string;
  tone?: 'cobalt' | 'light';
}

export function SectionNumber({ children, className = '', tone = 'cobalt' }: SectionNumberProps) {
  const toneClass = tone === 'light' ? 'text-on-cobalt/[0.06]' : 'text-cobalt/[0.05]';

  return (
    <span
      aria-hidden="true"
      className={`parallax-num pointer-events-none select-none absolute -top-2 right-4 font-display font-bold text-[140px] leading-none sm:text-[200px] lg:right-12 lg:text-[260px] ${toneClass} ${className}`}
    >
      {children}
    </span>
  );
}
