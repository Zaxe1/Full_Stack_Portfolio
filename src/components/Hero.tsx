import { useEffect, useState, useRef } from 'react';
import { ChevronDown, Download, Cpu, Zap } from 'lucide-react';
const portrait = new URL('../assets/images/photo_2026-07-02_18-13-55.jpg', import.meta.url).href;

const TITLES = [
  'Full Stack Developer',
  'React Specialist',
  'UI/UX Engineer',
  'Backend Architect',
];

export default function Hero() {
  const [titleIdx, setTitleIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const current = TITLES[titleIdx];
    if (!deleting && displayed.length < current.length) {
      timeoutRef.current = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80);
    } else if (!deleting && displayed.length === current.length) {
      timeoutRef.current = setTimeout(() => setDeleting(true), 2000);
    } else if (deleting && displayed.length > 0) {
      timeoutRef.current = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setTitleIdx((i) => (i + 1) % TITLES.length);
    }
    return () => { if (timeoutRef.current) clearTimeout(timeoutRef.current); };
  }, [displayed, deleting, titleIdx]);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center cyber-grid-bg overflow-hidden"
    >
      {/* Ambient glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-cyber-blue/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-cyber-pink/5 blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-cyber-yellow/3 blur-3xl pointer-events-none" />

      {/* Corner decorations */}
      <div className="absolute top-20 left-6 w-16 h-16 border-t-2 border-l-2 border-cyber-blue/30" />
      <div className="absolute top-20 right-6 w-16 h-16 border-t-2 border-r-2 border-cyber-blue/30" />
      <div className="absolute bottom-20 left-6 w-16 h-16 border-b-2 border-l-2 border-cyber-pink/30" />
      <div className="absolute bottom-20 right-6 w-16 h-16 border-b-2 border-r-2 border-cyber-pink/30" />

      {/* Horizontal scan line */}
      <div className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-cyber-blue/20 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 grid lg:grid-cols-2 gap-16 items-center">
        {/* Text side */}
        <div className="order-2 lg:order-1 space-y-6">
          {/* Status badge */}
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-2 px-3 py-1 border border-cyber-blue/30 bg-cyber-blue/5 text-cyber-blue font-mono text-xs tracking-widest clip-corner-sm">
              <span className="w-2 h-2 rounded-full bg-cyber-blue animate-pulse" />
              AVAILABLE FOR WORK
            </span>
          </div>

          {/* Name */}
          <div className="relative">
            <p className="font-mono text-cyber-blue/60 text-sm tracking-widest mb-1">
              <span className="text-cyber-pink/60">{'>'}</span> HELLO, I AM
            </p>
            <h1
              className="glitch-text font-display text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-none tracking-tight"
              data-text="AUNG ZAY PHYO"
            >
              AUNG ZAY PHYO
            </h1>
            <div className="absolute -bottom-1 left-0 w-3/4 h-0.5 bg-gradient-to-r from-cyber-blue via-cyber-pink to-transparent" />
          </div>

          {/* Typewriter title */}
          <div className="h-8 flex items-center">
            <span className="font-display text-xl sm:text-2xl font-semibold text-cyber-yellow tracking-wider">
              {displayed}
              <span className="typing-cursor" />
            </span>
          </div>

          {/* Bio */}
          <p className="font-sans text-base leading-relaxed text-gray-300 max-w-lg">
            I am a passionate{' '}
            <span className="text-cyber-blue font-semibold">Full Stack Developer</span>{' '}
            dedicated to building scalable, user-centric web applications that bridge the gap between{' '}
            <span className="text-cyber-pink font-semibold">creative design</span> and{' '}
            <span className="text-cyber-yellow font-semibold">robust functionality</span>.
          </p>

          {/* Stats row */}
          <div className="flex gap-6">
            {[
              { value: '5+', label: 'Projects' },
              { value: '5+', label: 'Technologies' },
              { value: '100%', label: 'Dedication' },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div className="font-display text-2xl font-bold text-cyber-blue text-glow-blue">{s.value}</div>
                <div className="font-mono text-xs text-gray-500 tracking-widest">{s.label}</div>
              </div>
            ))}
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="relative group font-display text-sm font-semibold tracking-widest px-7 py-3 bg-cyber-blue text-cyber-dark clip-corner hover:shadow-neon-blue-lg transition-all duration-300 overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                <Zap size={16} />
                VIEW PROJECTS
              </span>
              <span className="absolute inset-0 bg-white/10 translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
            </button>
            <button
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="font-display text-sm font-semibold tracking-widest px-7 py-3 border border-cyber-pink/60 text-cyber-pink hover:bg-cyber-pink/10 hover:shadow-neon-pink clip-corner transition-all duration-300 flex items-center gap-2"
            >
              <Download size={16} />
              CONTACT ME
            </button>
          </div>
        </div>

        {/* Portrait side */}
        <div className="order-1 lg:order-2 flex justify-center">
          <div className="relative">
            {/* Outer glow ring */}
            <div className="absolute -inset-4 rounded-full bg-gradient-to-br from-cyber-blue/20 via-cyber-pink/10 to-cyber-yellow/20 blur-2xl animate-pulse" />

            {/* Hexagonal frame effect */}
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96">
              {/* Rotating border rings */}
              <div className="absolute inset-0 rounded-full border border-cyber-blue/30 animate-spin" style={{ animationDuration: '20s' }} />
              <div className="absolute inset-3 rounded-full border border-cyber-pink/20 animate-spin" style={{ animationDuration: '15s', animationDirection: 'reverse' }} />
              <div className="absolute inset-6 rounded-full border border-cyber-yellow/10 animate-spin" style={{ animationDuration: '10s' }} />

              {/* Corner brackets */}
              <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-cyber-blue" />
              <div className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-cyber-blue" />
              <div className="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-cyber-pink" />
              <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-cyber-pink" />

              {/* Portrait image */}
              <div className="absolute inset-8 rounded-full overflow-hidden border-2 border-cyber-blue/40 shadow-neon-blue-lg">
                <img
                  src={portrait}
                  alt="Developer Portrait"
                  className="w-full h-full object-cover object-top"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                  }}
                />
                {/* Color overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-cyber-dark/60 via-transparent to-cyber-blue/10" />
              </div>

              {/* HUD indicators */}
              <div className="absolute -right-2 top-1/2 -translate-y-1/2 flex flex-col gap-1">
                {[...Array(5)].map((_, i) => (
                  <div
                    key={i}
                    className="w-1 rounded-full bg-cyber-blue"
                    style={{ height: `${[12, 20, 16, 8, 14][i]}px`, opacity: 0.6 + i * 0.08 }}
                  />
                ))}
              </div>

              {/* CPU chip badge */}
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-1 px-3 py-1 glass border border-cyber-yellow/30 text-cyber-yellow font-mono text-xs clip-corner-sm">
                <Cpu size={10} />
                FULL STACK
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={() => document.querySelector('#skills')?.scrollIntoView({ behavior: 'smooth' })}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-cyber-blue/40 hover:text-cyber-blue transition-colors duration-300"
      >
        <span className="font-mono text-xs tracking-widest">SCROLL</span>
        <ChevronDown size={18} className="animate-bounce" />
      </button>
    </section>
  );
}
