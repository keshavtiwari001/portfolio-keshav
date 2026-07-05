import { useState } from 'react';
import { navLinks } from '../data/navLinks';

/**
 * The original markup simply hid `.nav-links` at 768px with no mobile
 * replacement ("Simple hidden nav for mobile without JS"). Since this is
 * now a React app, that gap is closed with a real, accessible toggleable
 * menu driven by useState instead of leaving mobile users without navigation.
 */
export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 z-[100] w-full border-b border-border-subtle bg-[rgba(5,8,22,0.8)] backdrop-blur-md">
      <nav className="mx-auto flex max-w-[1200px] items-center justify-between px-4 py-6 sm:px-8">
        <a href="#hero" className="font-mono text-2xl font-bold text-neon-green [text-shadow:0_0_10px_rgba(0,255,136,0.3)]">
          Keshav Tiwari
        </a>

        <ul className="hidden gap-8 font-mono text-sm md:flex" role="list">
          {navLinks.map((link, index) => (
            <li key={link.href}>
              <a href={link.href} className="text-text-muted hover:text-neon-cyan">
                <span className="mr-2 text-xs text-neon-purple">
                  {String(index + 1).padStart(2, '0')}.
                </span>
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="flex flex-col gap-1.5 md:hidden"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-nav"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span
            className={`h-0.5 w-6 bg-neon-cyan transition-transform ${isMenuOpen ? 'translate-y-2 rotate-45' : ''}`}
          />
          <span className={`h-0.5 w-6 bg-neon-cyan transition-opacity ${isMenuOpen ? 'opacity-0' : ''}`} />
          <span
            className={`h-0.5 w-6 bg-neon-cyan transition-transform ${isMenuOpen ? '-translate-y-2 -rotate-45' : ''}`}
          />
        </button>
      </nav>

      {isMenuOpen && (
        <ul
          id="mobile-nav"
          role="list"
          className="flex flex-col gap-4 border-t border-border-subtle bg-bg px-4 py-6 font-mono text-sm md:hidden"
        >
          {navLinks.map((link, index) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-text-muted hover:text-neon-cyan"
                onClick={() => setIsMenuOpen(false)}
              >
                <span className="mr-2 text-xs text-neon-purple">
                  {String(index + 1).padStart(2, '0')}.
                </span>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
