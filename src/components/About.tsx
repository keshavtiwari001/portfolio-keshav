import SectionHeading from './SectionHeading';

export default function About() {
  return (
    <section
      id="about"
      className="container mx-auto animate-fadeInUp px-4 py-24 opacity-0 sm:px-8 [animation-delay:0.3s]"
    >
      <SectionHeading>About_Me</SectionHeading>

      <div className="grid grid-cols-1 items-center gap-16 md:grid-cols-2">
        <div className="text-lg">
          <p className="mb-6">
            Hello, world! I'm a self-motivated{' '}
            <span className="font-mono text-neon-green">Full-Stack Developer</span> with 2 years
            of experience building scalable web applications with the MERN stack — MongoDB,
            Express.js, React.js, and Node.js.
          </p>
          <p className="mb-6">
            My work spans backend development with Node.js and Express, designing robust RESTful
            APIs, implementing JWT-based authentication, and building responsive UIs with React
            and Tailwind CSS. I've shipped features for a government-backed startup portal used by
            10,000+ people and a backend serving 100+ daily transactions, and I'm comfortable with
            Redux Toolkit, Git, and day-to-day debugging and performance tuning.
          </p>
          <p className="mb-6">
            I take pride in writing clean, maintainable code and I'm always looking to grow as a
            developer, collaborate with forward-thinking teams, and contribute to impactful
            projects.
          </p>
        </div>

        <div className="relative rounded-lg border border-border-subtle bg-[#0d1117] p-6 font-mono text-sm text-[#c9d1d9] shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
          <span className="absolute -top-3 left-5 rounded border border-border-subtle bg-[#0d1117] px-2.5 text-xs text-text-muted">
            developer.js
          </span>
          <pre>
            <code>
              <span className="text-[#ff7b72]">const</span> developer = {'{'}
              {'\n  '}
              <span className="text-[#79c0ff]">name</span>: <span className="text-[#a5d6ff]">'keshav tiwari'</span>,
              {'\n  '}
              <span className="text-[#79c0ff]">role</span>:{' '}
              <span className="text-[#a5d6ff]">'MERN Stack Dev'</span>,
              {'\n  '}
              <span className="text-[#79c0ff]">passion</span>: [
              {'\n    '}
              <span className="text-[#a5d6ff]">'Clean Code'</span>,
              {'\n    '}
              <span className="text-[#a5d6ff]">'Scalable Architectures'</span>,
              {'\n    '}
              <span className="text-[#a5d6ff]">'Cyberpunk UIs'</span>
              {'\n  '}],
              {'\n  '}
              <span className="text-[#79c0ff]">isAvailableForHire</span>:{' '}
              <span className="text-[#ff7b72]">true</span>,
              {'\n  '}
              <span className="text-[#79c0ff]">executeWork</span>:{' '}
              <span className="text-[#ff7b72]">function</span>() {'{'}
              {'\n    '}
              <span className="text-[#ff7b72]">return</span> <span className="text-[#a5d6ff]">"Coffee / chai to Code"</span>;
              {'\n  '}
              {'}'}
              {'\n'}
              {'}'};
            </code>
          </pre>
        </div>
      </div>
    </section>
  );
}
