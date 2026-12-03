import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react';

type ButtonProps = (
  | ({ href: string } & AnchorHTMLAttributes<HTMLAnchorElement>)
  | ({ href?: never } & ButtonHTMLAttributes<HTMLButtonElement>)
) & {
  variant?: 'primary' | 'secondary';
};

export function Button({ variant = 'primary', className = '', ...props }: ButtonProps) {
  const baseClass =
    'inline-flex items-center justify-center gap-3 min-h-[54px] px-7 py-3.5 rounded-[8px] font-display text-[16px] font-bold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:ring-offset-2 focus-visible:ring-offset-canvas';
  const variantClass =
    variant === 'primary'
      ? 'bg-lime text-on-lime hover:bg-cobalt hover:text-on-cobalt'
      : 'bg-surface text-ink border border-line hover:border-cobalt';

  if ('href' in props && props.href) {
    return <a {...props} className={`${baseClass} ${variantClass} ${className}`} />;
  }

  return (
    <button
      {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}
      className={`${baseClass} ${variantClass} ${className}`}
    />
  );
}
