import Button from './Button';

export default function Hero() {
  return (
    <section
      id="hero"
      className="container mx-auto animate-fadeInUp px-4 pt-20 sm:px-8 [animation-delay:0.1s]"
      style={{ minHeight: '100vh', display: 'flex', alignItems: 'center' }}
    >
      <div className="w-full overflow-hidden rounded-lg border border-border-subtle bg-surface-glass shadow-[0_20px_50px_rgba(0,0,0,0.5),0_0_0_1px_rgba(255,255,255,0.05)_inset] backdrop-blur-2xl">
        {/* Terminal chrome */}
        <div className="flex items-center border-b border-border-subtle bg-black/40 px-4 py-3">
          <div className="flex gap-2">
            <span className="h-3 w-3 rounded-full bg-[#ff5f56]" />
            <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
            <span className="h-3 w-3 rounded-full bg-[#27c93f]" />
          </div>
          <p className="mx-auto font-mono text-[0.85rem] text-text-muted">user@portfolio:~</p>
        </div>

        {/* Terminal body: text content + profile image side by side */}
        <div className="flex flex-wrap-reverse items-center justify-between gap-8 p-6 font-mono sm:p-8">
          <div className="min-w-[300px] flex-1">
            <div>
              <span className="mr-2.5 text-neon-green">user@portfolio:~$</span>
              <span className="text-text-main">./initialize_profile.sh</span>
            </div>

            <div className="mb-8 mt-4 animate-fadeIn opacity-0">
              <p className="mb-4 text-text-muted">{'> Loading modules... [OK]'}</p>
              <p className="mb-4 text-text-muted">{'> Compiling profile... [OK]'}</p>

              <h1 className="mb-2 text-[clamp(2.5rem,5vw,4.5rem)] font-bold tracking-[-1px] text-text-main [text-shadow:0_0_20px_rgba(255,255,255,0.1)]">
                Keshav Tiwari
              </h1>
              <div className="mb-6 text-[clamp(1.5rem,3vw,2.5rem)] text-neon-cyan">
                &gt; MERN Stack Developer
              </div>
              <p className="mb-8 max-w-[600px] font-sans text-lg text-text-muted">
                Building scalable digital experiences, bridging the gap between elegant interfaces
                and robust backend architectures.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Button href="#projects" variant="green">
                  View_Projects()
                </Button>
                <Button href="#contact" variant="cyan">
                  Contact_Me()
                </Button>
              </div>
            </div>

            <div>
              <span className="mr-2.5 text-neon-green">user@portfolio:~$</span>
              <span
                className="inline-block h-[1.2em] w-2.5 animate-blink align-middle bg-neon-cyan"
                aria-hidden="true"
              />
            </div>
          </div>

          <div className="mx-auto flex-shrink-0 text-center">
            <img
              src="https://res.cloudinary.com/dargihr4q/image/upload/v1782922779/profile_keshav_aypfds.png"
              alt="Developer Profile"
              className="h-[250px] w-[250px] rounded-full border-[3px] border-neon-cyan object-cover shadow-[0_0_25px_rgba(0,229,255,0.4)] [filter:brightness(1.1)_contrast(1.1)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
