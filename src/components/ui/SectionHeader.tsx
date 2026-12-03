import type { ReactNode } from 'react';

interface SectionHeaderProps {
  eyebrow: ReactNode;
  title: ReactNode;
  subtitle?: ReactNode;
  className?: string;
  titleClassName?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  className = '',
  titleClassName = '',
}: SectionHeaderProps) {
  return (
    <div className={`flex flex-col gap-3 ${className}`}>
      {eyebrow}
      <h2
        className={`font-display font-bold text-[clamp(2.125rem,4.4vw,4rem)] leading-[1.02] tracking-[-0.03em] text-balance ${titleClassName}`}
      >
        {title}
      </h2>
      {subtitle}
    </div>
  );
}
