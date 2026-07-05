import { AnchorHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode;
  variant?: 'cyan' | 'green';
  compact?: boolean;
}

/**
 * Recreates the original `.btn` / `.btn-green` styles, including the
 * sliding-fill hover effect that was done with a `::before` pseudo-element.
 * Here it's an explicit <span> so the whole thing stays expressible with
 * Tailwind utilities (group-hover + translate-x) instead of custom CSS.
 */
// Tailwind's JIT compiler scans source for literal class names, so the
// variant classes are kept as full static strings here rather than built
// via template-literal interpolation (e.g. `border-${accent}`), which the
// scanner cannot detect and would be purged from the production build.
const VARIANT_STYLES = {
  cyan: {
    border: 'border-neon-cyan text-neon-cyan',
    fill: 'bg-neon-cyan',
    glow: 'group-hover:shadow-[0_0_20px_rgba(0,229,255,0.4)]',
  },
  green: {
    border: 'border-neon-green text-neon-green',
    fill: 'bg-neon-green',
    glow: 'group-hover:shadow-[0_0_20px_rgba(0,255,136,0.4)]',
  },
} as const;

export default function Button({
  children,
  variant = 'cyan',
  compact = false,
  className = '',
  ...anchorProps
}: ButtonProps) {
  const styles = VARIANT_STYLES[variant];

  return (
    <a
      {...anchorProps}
      className={`group relative z-10 inline-block overflow-hidden rounded font-mono
        border transition-shadow duration-300 ${styles.border} ${styles.glow}
        ${compact ? 'px-4 py-2 text-[0.8rem]' : 'px-6 py-3 text-[0.9rem]'} ${className}`}
    >
      <span
        className={`absolute inset-0 -z-10 -translate-x-full transition-transform
          duration-300 ease-out group-hover:translate-x-0 ${styles.fill}`}
        aria-hidden="true"
      />
      <span className="transition-colors duration-300 group-hover:text-bg">{children}</span>
    </a>
  );
}
