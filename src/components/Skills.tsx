import SectionHeading from './SectionHeading';
import SkillCard from './SkillCard';
import { skillCategories } from '../data/skills';

export default function Skills() {
  return (
    <section
      id="skills"
      className="container mx-auto animate-fadeInUp px-4 py-24 opacity-0 sm:px-8 [animation-delay:0.5s]"
    >
      <SectionHeading>Tech_Stack</SectionHeading>
      <div className="grid grid-cols-1 gap-8 [grid-template-columns:repeat(auto-fit,minmax(250px,1fr))]">
        {skillCategories.map((category) => (
          <SkillCard key={category.id} category={category} />
        ))}
      </div>
    </section>
  );
}
