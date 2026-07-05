import { SkillCategory } from '../types';
import { accentTextClass } from '../utils/accent';

interface SkillCardProps {
  category: SkillCategory;
}

export default function SkillCard({ category }: SkillCardProps) {
  return (
    <div className="rounded-lg border border-border-subtle bg-surface-glass p-8 backdrop-blur-md transition-[transform,border-color] duration-300 hover:-translate-y-1.5 hover:border-neon-purple hover:shadow-[0_10px_30px_rgba(139,92,246,0.1)]">
      <h3 className={`mb-6 flex items-center gap-2.5 text-lg ${accentTextClass[category.accent]}`}>
        <span className="text-text-muted">{'{"'}</span>
        {category.title}
        <span className="text-text-muted">{'"}'}</span>
      </h3>
      <div className="flex flex-wrap gap-3">
        {category.tags.map((tag) => (
          <span
            key={tag}
            className="rounded border border-[rgba(148,163,184,0.2)] bg-black/30 px-3 py-1.5 font-mono text-sm text-text-main transition-all duration-300 hover:scale-105 hover:border-neon-green hover:text-neon-green hover:shadow-[0_0_10px_rgba(0,255,136,0.2)]"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}
