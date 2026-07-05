interface SectionHeadingProps {
  children: string;
}

/**
 * The original h2 used ::before / ::after generated content ("< " and " />")
 * to frame every heading like a JSX tag. Generated content has no Tailwind
 * utility, so it's rendered as explicit spans here instead.
 */
export default function SectionHeading({ children }: SectionHeadingProps) {
  return (
    <h2 className="w-full mb-8 inline-block border-b-2 border-neon-purple pb-2 font-mono text-4xl font-medium text-text-main md:text-[2.5rem]">
      <span className="text-neon-cyan">{'< '}</span>
      {children}
      <span className="text-neon-cyan">{' />'}</span>
    </h2>
  );
}
