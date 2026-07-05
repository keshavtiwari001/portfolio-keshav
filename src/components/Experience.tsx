import SectionHeading from './SectionHeading';
import TimelineItem from './TimelineItem';
import { experience } from '../data/experience';

export default function Experience() {
  return (
    <section
      id="experience"
      className="container mx-auto animate-fadeInUp px-4 py-24 opacity-0 sm:px-8"
    >
      <SectionHeading>Experience_Log</SectionHeading>
      <ol className="relative mx-auto max-w-[800px] before:absolute before:left-0 before:top-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-neon-purple before:via-neon-cyan before:to-neon-green before:opacity-50">
        {experience.map((item) => (
          <TimelineItem key={item.id} item={item} />
        ))}
      </ol>
    </section>
  );
}
