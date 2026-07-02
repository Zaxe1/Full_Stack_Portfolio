import { useState, useEffect } from 'react';
import { Menu, X, Terminal } from 'lucide-react';

const navLinks = [
  { label: 'HOME', href: '#hero' },
  { label: 'SKILLS', href: '#skills' },
  { label: 'PROJECTS', href: '#projects' },
  { label: 'CONTACT', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('#hero');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (href: string) => {
    setActive(href);
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'glass-dark border-b border-cyber-blue/20 shadow-neon-blue'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            onClick={() => handleNav('#hero')}
            className="flex items-center gap-2 group"
          >
            <div className="w-8 h-8 border border-cyber-blue/60 flex items-center justify-center clip-corner-sm group-hover:border-cyber-blue transition-all duration-300">
              <Terminal size={16} className="text-cyber-blue" />
            </div>
            <span className="font-display text-sm font-bold text-cyber-blue text-glow-blue tracking-widest">
              AZP
            </span>
            <span className="font-mono text-xs text-cyber-blue/40">.dev</span>
          </button>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNav(link.href)}
                className={`font-display text-sm font-semibold tracking-widest transition-all duration-300 relative group ${
                  active === link.href
                    ? 'text-cyber-blue text-glow-blue'
                    : 'text-gray-400 hover:text-cyber-blue'
                }`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-1 left-0 h-px bg-cyber-blue transition-all duration-300 ${
                    active === link.href ? 'w-full shadow-neon-blue' : 'w-0 group-hover:w-full'
                  }`}
                />
              </button>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:block">
            <button
              onClick={() => handleNav('#contact')}
              className="font-display text-xs tracking-widest px-5 py-2 border border-cyber-pink/60 text-cyber-pink hover:bg-cyber-pink/10 hover:border-cyber-pink hover:shadow-neon-pink transition-all duration-300 clip-corner-sm"
            >
              HIRE ME
            </button>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-cyber-blue p-1"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          open ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="glass-dark border-t border-cyber-blue/10 px-4 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNav(link.href)}
              className={`font-display text-sm tracking-widest text-left transition-colors duration-200 ${
                active === link.href ? 'text-cyber-blue' : 'text-gray-400'
              }`}
            >
              <span className="text-cyber-blue/40 mr-2 font-mono text-xs">{'>'}</span>
              {link.label}
            </button>
          ))}
          <button
            onClick={() => handleNav('#contact')}
            className="font-display text-xs tracking-widest px-4 py-2 border border-cyber-pink/60 text-cyber-pink w-fit clip-corner-sm"
          >
            HIRE ME
          </button>
        </div>
      </div>
    </nav>
  );
}
