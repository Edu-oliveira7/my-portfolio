import type { HTMLAttributes, ReactNode } from 'react';

interface EyebrowProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode;
  tone?: 'cobalt' | 'lime';
}

export function Eyebrow({ children, className = '', tone = 'cobalt', ...props }: EyebrowProps) {
  const toneClass = tone === 'lime' ? 'text-lime' : 'text-cobalt';

  return (
    <span
      {...props}
      className={`font-mono text-[12px] sm:text-[13px] font-medium uppercase tracking-wide ${toneClass} ${className}`}
    >
      {children}
    </span>
  );
}
