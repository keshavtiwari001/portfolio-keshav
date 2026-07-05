import SectionHeading from './SectionHeading';
import ProjectCard from './ProjectCard';
import { projects } from '../data/projects';

export default function Projects() {
  return (
    <section
      id="projects"
      className="container mx-auto animate-fadeInUp px-4 py-24 opacity-0 sm:px-8 [animation-delay:0.7s]"
    >
      <SectionHeading>Featured_Projects</SectionHeading>
      <div className="grid grid-cols-1 gap-10 [grid-template-columns:repeat(auto-fit,minmax(300px,1fr))]">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
