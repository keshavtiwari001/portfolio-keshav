import { ExperienceItem } from '../types';

interface TimelineItemProps {
  item: ExperienceItem;
}

// Static class maps (see Button.tsx for why these aren't built with
// template-literal interpolation): the original CSS picked a marker color
// per position using :nth-child; here it's driven directly by each item's
// `accent` field instead, which is more explicit and doesn't break if items
// are reordered or filtered.
const MARKER_STYLES = {
  purple: 'border-neon-purple shadow-[0_0_10px_theme(colors.neon.purple)] group-hover:bg-neon-purple',
  cyan: 'border-neon-cyan shadow-[0_0_10px_theme(colors.neon.cyan)] group-hover:bg-neon-cyan',
  green: 'border-neon-green shadow-[0_0_10px_theme(colors.neon.green)] group-hover:bg-neon-green',
  main: 'border-text-main shadow-[0_0_10px_theme(colors.text-main)] group-hover:bg-text-main',
} as const;

export default function TimelineItem({ item }: TimelineItemProps) {
  return (
    <li className="group relative mb-12 pl-12">
      <span
        className={`absolute -left-[6px] top-0 h-3.5 w-3.5 rounded-full border-2 bg-bg transition-all duration-300 group-hover:scale-125 ${MARKER_STYLES[item.accent]}`}
        aria-hidden="true"
      />
      <div className="mb-2 inline-block rounded-full bg-white/5 px-3 py-1 font-mono text-sm text-text-muted">
        {item.dateRange}
      </div>
      <h3 className="mb-0.5 text-xl text-text-main">{item.title}</h3>
      <div className="mb-4 font-mono text-sm text-neon-cyan">{item.company}</div>
      <p>{item.description}</p>
    </li>
  );
}
