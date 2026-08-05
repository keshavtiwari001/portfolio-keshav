import { Project } from '../types';

import Button from './Button';

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="overflow-hidden rounded-xl border border-border-subtle bg-surface-glass backdrop-blur-md transition-all duration-400 hover:-translate-y-2.5 hover:border-neon-cyan hover:shadow-[0_20px_40px_rgba(0,229,255,0.15)]">
      <div
        className={`relative flex h-[200px] items-center justify-center overflow-hidden border-b border-border-subtle bg-gradient-to-br `}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-100 [background:repeating-linear-gradient(45deg,transparent,transparent_1px,rgba(0,229,255,0.03)_10px,rgba(0,229,255,0.03)_30px)]"
          aria-hidden="true"
        />
        <span className="font-mono text-text-muted opacity-50">
              <img src={project.imageGradient} alt="" />
        </span>
      </div>

      <div className="p-8">
        <h3 className="mb-4 text-2xl text-text-main">{project.title}</h3>
        <p className="mb-6 text-[0.95rem]">{project.description}</p>

        <div className="mb-8 flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <span key={tech} className="font-mono text-xs text-neon-cyan">
              {tech}
            </span>
          ))}
        </div>

        <div className="flex gap-4">
          <Button href={project.githubUrl} compact>
            GitHub
          </Button>
          <Button href={project.liveUrl} variant="green" compact>
            Live Demo
          </Button>
        </div>
      </div>
    </article>
  );
}
