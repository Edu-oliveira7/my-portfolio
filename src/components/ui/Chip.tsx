import type { HTMLAttributes, ReactNode } from 'react';

interface ChipProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode;
  variant?: 'lime' | 'surface' | 'tint';
}

export function Chip({ children, className = '', variant = 'surface', ...props }: ChipProps) {
  const variantClass = {
    lime: 'bg-lime text-on-lime',
    surface: 'bg-surface text-ink border border-line',
    tint: 'bg-cobalt-tint text-cobalt',
  }[variant];

  return (
    <span
      {...props}
      className={`inline-flex items-center rounded-[8px] px-3 py-1.5 font-mono text-[12px] font-medium ${variantClass} ${className}`}
    >
      {children}
    </span>
  );
}
