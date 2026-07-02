import { useState, useEffect } from 'react';
import { Award, ZoomIn, ZoomOut, X, Maximize2 } from 'lucide-react';

const cert1 = new URL('../assets/images/certifications/photo_2026-07-02_18-40-47.jpg', import.meta.url).href;
const cert2 = new URL('../assets/images/certifications/photo_2026-07-02_18-40-48.jpg', import.meta.url).href;

const certData = [
  { img: cert1, label: 'Edinburgh Napier University', sub: 'BSc (Hons) Computing' },
  { img: cert2, label: 'Pearson BTEC Level 5', sub: 'HND Computing (Software Eng.)' },
];

const frontendSkills = [
  { name: 'React', color: 'blue' },
  { name: 'TypeScript', color: 'blue' },
  { name: 'HTML', color: 'pink' },
  { name: 'CSS', color: 'pink' },
  { name: 'Tailwind CSS', color: 'blue' },
  { name: 'JavaScript', color: 'yellow' },
];

const backendSkills = [
  { name: 'Python', color: 'yellow' },
  { name: 'Node.js', color: 'yellow' },
  { name: 'Supabase', color: 'blue' },
  { name: 'Git', color: 'pink' },
  { name: 'GitHub', color: 'pink' },
];

const colorMap = {
  blue: {
    border: 'border-cyber-blue/40',
    text: 'text-cyber-blue',
    bg: 'bg-cyber-blue/5',
    shadow: 'hover:shadow-neon-blue hover:border-cyber-blue',
    dot: 'bg-cyber-blue',
  },
  pink: {
    border: 'border-cyber-pink/40',
    text: 'text-cyber-pink',
    bg: 'bg-cyber-pink/5',
    shadow: 'hover:shadow-neon-pink hover:border-cyber-pink',
    dot: 'bg-cyber-pink',
  },
  yellow: {
    border: 'border-cyber-yellow/40',
    text: 'text-cyber-yellow',
    bg: 'bg-cyber-yellow/5',
    shadow: 'hover:shadow-neon-yellow hover:border-cyber-yellow',
    dot: 'bg-cyber-yellow',
  },
};

function SkillBadge({ name, color }: { name: string; color: 'blue' | 'pink' | 'yellow' }) {
  const c = colorMap[color];
  return (
    <div className={`flex items-center gap-2 px-4 py-2 border ${c.border} ${c.bg} ${c.shadow} clip-corner-sm transition-all duration-300 cursor-default group`}>
      <span className={`w-1.5 h-1.5 rounded-full ${c.dot} group-hover:animate-ping`} />
      <span className={`font-display text-sm font-semibold tracking-wider ${c.text}`}>{name}</span>
    </div>
  );
}

function CertCard({
  cert,
  index,
  onOpen,
}: {
  cert: typeof certData[0];
  index: number;
  onOpen: () => void;
}) {
  return (
    <div className="relative glass border border-cyber-yellow/30 clip-corner group hover:border-cyber-yellow/60 hover:shadow-neon-yellow transition-all duration-300 overflow-hidden">
      {/* Corner brackets */}
      <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-cyber-yellow/50 z-10 pointer-events-none" />
      <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-cyber-yellow/50 z-10 pointer-events-none" />
      <div className="absolute bottom-10 left-2 w-4 h-4 border-b-2 border-l-2 border-cyber-yellow/50 z-10 pointer-events-none" />
      <div className="absolute bottom-10 right-2 w-4 h-4 border-b-2 border-r-2 border-cyber-yellow/50 z-10 pointer-events-none" />

      {/* Index badge */}
      <div className="absolute top-2.5 left-2.5 z-10 flex items-center gap-1 px-1.5 py-0.5 bg-cyber-dark/80 border border-cyber-yellow/40">
        <Award size={9} className="text-cyber-yellow" />
        <span className="font-mono text-[9px] text-cyber-yellow tracking-widest">
          CERT-{String(index + 1).padStart(2, '0')}
        </span>
      </div>

      {/* Image */}
      <div
        className="relative h-36 overflow-hidden cursor-pointer bg-cyber-dark/60"
        onClick={onOpen}
      >
        <img
          src={cert.img}
          alt={cert.label}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-cyber-dark/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-1.5">
          <Maximize2 size={20} className="text-cyber-yellow" />
          <span className="font-mono text-[10px] text-cyber-yellow tracking-widest">VIEW FULL</span>
        </div>
      </div>

      {/* Label row */}
      <div className="px-3 py-2 border-t border-cyber-yellow/10">
        <p className="font-display text-[10px] font-bold text-cyber-yellow/90 truncate">{cert.label}</p>
        <p className="font-mono text-[9px] text-gray-500 truncate mt-0.5">{cert.sub}</p>
      </div>
    </div>
  );
}

function CertLightbox({
  cert,
  onClose,
}: {
  cert: typeof certData[0];
  onClose: () => void;
}) {
  const [zoom, setZoom] = useState(1);

  // Lock body scroll while open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  // Close on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const zoomIn = () => setZoom((z) => Math.min(+(z + 0.25).toFixed(2), 4));
  const zoomOut = () => setZoom((z) => Math.max(+(z - 0.25).toFixed(2), 0.25));
  const resetZoom = () => setZoom(1);

  return (
    /* Full-screen backdrop — rendered at document level via portal-like top z-index */
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-8"
      style={{ backgroundColor: 'rgba(2, 4, 8, 0.92)', backdropFilter: 'blur(8px)' }}
      onClick={onClose}
    >
      {/* Modal panel */}
      <div
        className="relative w-full max-w-4xl flex flex-col"
        style={{
          background: 'rgba(10, 15, 30, 0.97)',
          border: '1px solid rgba(245, 230, 66, 0.5)',
          boxShadow: '0 0 40px rgba(245,230,66,0.15), 0 0 80px rgba(245,230,66,0.05)',
          clipPath: 'polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px))',
          maxHeight: '90vh',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Corner accents */}
        <div className="absolute top-2 left-2 w-5 h-5 border-t-2 border-l-2 border-cyber-yellow/60 pointer-events-none" />
        <div className="absolute top-2 right-2 w-5 h-5 border-t-2 border-r-2 border-cyber-yellow/60 pointer-events-none" />
        <div className="absolute bottom-2 left-2 w-5 h-5 border-b-2 border-l-2 border-cyber-yellow/60 pointer-events-none" />
        <div className="absolute bottom-2 right-2 w-5 h-5 border-b-2 border-r-2 border-cyber-yellow/60 pointer-events-none" />

        {/* Header bar */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-cyber-yellow/20 flex-shrink-0">
          <div className="flex items-center gap-2.5">
            <Award size={16} className="text-cyber-yellow" style={{ filter: 'drop-shadow(0 0 6px #f5e642)' }} />
            <div>
              <p className="font-display text-sm font-bold tracking-widest text-cyber-yellow">{cert.label}</p>
              <p className="font-mono text-[10px] text-gray-500">{cert.sub}</p>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-1.5">
            <button
              onClick={zoomOut}
              disabled={zoom <= 0.25}
              className="w-8 h-8 border border-cyber-yellow/30 hover:border-cyber-yellow/70 flex items-center justify-center text-cyber-yellow/70 hover:text-cyber-yellow disabled:opacity-25 disabled:cursor-not-allowed transition-all duration-200"
              style={{ clipPath: 'polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px))' }}
              title="Zoom out"
            >
              <ZoomOut size={14} />
            </button>

            <button
              onClick={resetZoom}
              className="px-2 h-8 border border-cyber-yellow/20 hover:border-cyber-yellow/50 font-mono text-[10px] text-gray-400 hover:text-cyber-yellow transition-all duration-200 min-w-[48px] text-center"
              title="Reset zoom"
            >
              {Math.round(zoom * 100)}%
            </button>

            <button
              onClick={zoomIn}
              disabled={zoom >= 4}
              className="w-8 h-8 border border-cyber-yellow/30 hover:border-cyber-yellow/70 flex items-center justify-center text-cyber-yellow/70 hover:text-cyber-yellow disabled:opacity-25 disabled:cursor-not-allowed transition-all duration-200"
              style={{ clipPath: 'polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px))' }}
              title="Zoom in"
            >
              <ZoomIn size={14} />
            </button>

            <div className="w-px h-6 bg-white/10 mx-1" />

            <button
              onClick={onClose}
              className="w-8 h-8 border border-cyber-pink/40 hover:border-cyber-pink flex items-center justify-center text-cyber-pink/70 hover:text-cyber-pink transition-all duration-200"
              style={{ clipPath: 'polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px))' }}
              title="Close (Esc)"
            >
              <X size={14} />
            </button>
          </div>
        </div>

        {/* Image area — scrollable so zoomed image is accessible */}
        <div className="overflow-auto flex-1" style={{ minHeight: 0 }}>
          <div
            className="flex items-center justify-center p-6"
            style={{ minHeight: '400px' }}
          >
            <img
              src={cert.img}
              alt={cert.label}
              draggable={false}
              className="select-none transition-transform duration-300 ease-out"
              style={{
                transform: `scale(${zoom})`,
                transformOrigin: 'center center',
                maxWidth: zoom <= 1 ? '100%' : 'none',
              }}
            />
          </div>
        </div>

        {/* Footer hint */}
        <div className="flex items-center justify-between px-5 py-2 border-t border-white/5 flex-shrink-0">
          <span className="font-mono text-[10px] text-gray-600">Click outside or press Esc to close</span>
          <div className="flex gap-3">
            {[0.5, 1, 1.5, 2].map((v) => (
              <button
                key={v}
                onClick={() => setZoom(v)}
                className={`font-mono text-[10px] transition-colors duration-200 ${zoom === v ? 'text-cyber-yellow' : 'text-gray-600 hover:text-gray-400'}`}
              >
                {v * 100}%
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Skills() {
  const [lightboxCert, setLightboxCert] = useState<typeof certData[0] | null>(null);

  return (
    <section id="skills" className="relative py-28 cyber-grid-bg">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-cyber-blue/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="font-mono text-cyber-pink/60 text-sm tracking-widest mb-2">
            <span className="text-cyber-blue/60">{'<'}</span>SKILLS<span className="text-cyber-blue/60">{' />'}</span>
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-black text-white tracking-tight">
            TECH{' '}
            <span className="text-cyber-blue text-glow-blue">STACK</span>
          </h2>
          <div className="mt-4 mx-auto w-24 h-0.5 bg-gradient-to-r from-cyber-blue via-cyber-pink to-cyber-yellow" />
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Frontend */}
          <div className="relative glass border border-cyber-blue/20 clip-corner p-6 hover:border-cyber-blue/40 transition-all duration-300 group">
            <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-cyber-blue/40 to-transparent" />
            <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-cyber-blue/40" />

            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 border border-cyber-blue/40 flex items-center justify-center clip-corner-sm bg-cyber-blue/5">
                <span className="font-mono text-cyber-blue text-xs">FE</span>
              </div>
              <div>
                <h3 className="font-display text-sm font-bold tracking-widest text-cyber-blue">FRONTEND</h3>
                <p className="font-mono text-xs text-gray-500">{frontendSkills.length} technologies</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {frontendSkills.map((s) => (
                <SkillBadge key={s.name} name={s.name} color={s.color as 'blue' | 'pink' | 'yellow'} />
              ))}
            </div>

            <div className="mt-6 space-y-2">
              {frontendSkills.slice(0, 3).map((s, i) => (
                <div key={s.name} className="flex items-center gap-2">
                  <span className="font-mono text-xs text-gray-500 w-20 truncate">{s.name}</span>
                  <div className="flex-1 h-1 bg-cyber-dark rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-cyber-blue to-cyber-pink rounded-full"
                      style={{ width: `${90 - i * 8}%` }}
                    />
                  </div>
                  <span className="font-mono text-xs text-gray-600">{90 - i * 8}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Backend */}
          <div className="relative glass border border-cyber-pink/20 clip-corner p-6 hover:border-cyber-pink/40 transition-all duration-300 group">
            <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-cyber-pink/40 to-transparent" />
            <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-cyber-pink/40" />

            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 border border-cyber-pink/40 flex items-center justify-center clip-corner-sm bg-cyber-pink/5">
                <span className="font-mono text-cyber-pink text-xs">BE</span>
              </div>
              <div>
                <h3 className="font-display text-sm font-bold tracking-widest text-cyber-pink">BACKEND</h3>
                <p className="font-mono text-xs text-gray-500">{backendSkills.length} technologies</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {backendSkills.map((s) => (
                <SkillBadge key={s.name} name={s.name} color={s.color as 'blue' | 'pink' | 'yellow'} />
              ))}
            </div>

            <div className="mt-6 space-y-2">
              {backendSkills.slice(0, 3).map((s, i) => (
                <div key={s.name} className="flex items-center gap-2">
                  <span className="font-mono text-xs text-gray-500 w-20 truncate">{s.name}</span>
                  <div className="flex-1 h-1 bg-cyber-dark rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-cyber-pink to-cyber-yellow rounded-full"
                      style={{ width: `${85 - i * 5}%` }}
                    />
                  </div>
                  <span className="font-mono text-xs text-gray-600">{85 - i * 5}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="relative glass border border-cyber-yellow/20 clip-corner p-6 hover:border-cyber-yellow/40 transition-all duration-300">
            <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-cyber-yellow/40 to-transparent" />
            <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-cyber-yellow/40" />

            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 border border-cyber-yellow/40 flex items-center justify-center clip-corner-sm bg-cyber-yellow/5">
                <Award size={14} className="text-cyber-yellow" />
              </div>
              <div>
                <h3 className="font-display text-sm font-bold tracking-widest text-cyber-yellow">CERTIFICATIONS</h3>
                <p className="font-mono text-xs text-gray-500">Achievements unlocked</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {certData.map((cert, i) => (
                <CertCard
                  key={i}
                  cert={cert}
                  index={i}
                  onOpen={() => setLightboxCert(cert)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-cyber-pink/20 to-transparent" />

      {/* Lightbox rendered at Skills level — outside overflow:hidden parents */}
      {lightboxCert && (
        <CertLightbox
          cert={lightboxCert}
          onClose={() => setLightboxCert(null)}
        />
      )}
    </section>
  );
}
