import { AccentColor } from '../types';

/**
 * Centralizes the accent -> Tailwind class mapping so components stay
 * declarative (`accent="cyan"`) instead of branching on strings everywhere.
 */
export const accentTextClass: Record<AccentColor, string> = {
  green: 'text-neon-green',
  cyan: 'text-neon-cyan',
  purple: 'text-neon-purple',
  main: 'text-text-main',
};

export const accentBorderClass: Record<AccentColor, string> = {
  green: 'border-neon-green',
  cyan: 'border-neon-cyan',
  purple: 'border-neon-purple',
  main: 'border-text-main',
};

export const accentShadowClass: Record<AccentColor, string> = {
  green: 'shadow-[0_0_10px_theme(colors.neon.green)]',
  cyan: 'shadow-[0_0_10px_theme(colors.neon.cyan)]',
  purple: 'shadow-[0_0_10px_theme(colors.neon.purple)]',
  main: 'shadow-[0_0_10px_theme(colors.text-main)]',
};
