import { Terminal, Github, Mail } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-cyber-blue/10 bg-cyber-darker py-10">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-cyber-blue/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 border border-cyber-blue/40 flex items-center justify-center clip-corner-sm">
              <Terminal size={14} className="text-cyber-blue" />
            </div>
            <span className="font-display text-sm font-bold text-cyber-blue text-glow-blue tracking-widest">AZP</span>
            <span className="font-mono text-xs text-gray-600">.dev</span>
          </div>

          {/* Center text */}
          <div className="text-center">
            <p className="font-mono text-xs text-gray-600 tracking-wide">
              &copy; {year} Aung Zay Phyo. Built with{' '}
              <span className="text-cyber-blue">React</span> +{' '}
              <span className="text-cyber-pink">TypeScript</span>. All rights reserved.
            </p>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/Zaxe1"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 border border-cyber-blue/20 hover:border-cyber-blue/60 hover:shadow-neon-blue flex items-center justify-center text-gray-500 hover:text-cyber-blue clip-corner-sm transition-all duration-300"
            >
              <Github size={14} />
            </a>
            <a
              href="mailto:vilyzane@gmail.com"
              className="w-8 h-8 border border-cyber-pink/20 hover:border-cyber-pink/60 hover:shadow-neon-pink flex items-center justify-center text-gray-500 hover:text-cyber-pink clip-corner-sm transition-all duration-300"
            >
              <Mail size={14} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
