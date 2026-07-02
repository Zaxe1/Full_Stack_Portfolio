import { useState, useEffect, useCallback, useRef } from 'react';
import { ExternalLink, Github, Code2, Database, ZoomIn, ZoomOut, X, Maximize2 } from 'lucide-react';
const sneakersImg = new URL('../assets/images/projects/Sneakers.png', import.meta.url).href;
const trollchefImg = new URL('../assets/images/projects/Screenshot_2026-07-01_174140.png', import.meta.url).href;
const colorImg = new URL('../assets/images/projects/color.png', import.meta.url).href;
const sneakersSchemaImg = new URL('../assets/images/projects/sneakers-schema.png', import.meta.url).href;
const trollchefSchemaImg = new URL('../assets/images/projects/trollchef-schema.png', import.meta.url).href;
const colorSchemaImg = new URL('../assets/images/projects/color-schema.png', import.meta.url).href;

interface Project {
  title: string;
  description: string;
  image: string;
  schemaImage: string;
  tags: string[];
  liveUrl: string;
  sourceUrl: string;
  accentColor: 'blue' | 'pink' | 'yellow';
}

const projects: Project[] = [
  {
    title: 'Sneakers',
    description: 'A sleek e-commerce storefront for premium sneakers, featuring product listings, responsive design, and a smooth shopping experience.',
    image: sneakersImg,
    schemaImage: sneakersSchemaImg,
    tags: ['React', 'CSS', 'E-Commerce'],
    liveUrl: 'https://sneakers-two-zeta.vercel.app',
    sourceUrl: 'https://github.com/Zaxe1/Sneakers',
    accentColor: 'blue',
  },
  {
    title: 'TrollChef',
    description: 'An interactive recipe and cooking platform with a playful twist — browse, search, and explore culinary creations with a unique UI.',
    image: trollchefImg,
    schemaImage: trollchefSchemaImg,
    tags: ['React', 'JavaScript', 'API'],
    liveUrl: 'https://trollchef.vercel.app',
    sourceUrl: 'https://github.com/Zaxe1/Trollchef',
    accentColor: 'pink',
  },
  {
    title: 'Color Generator',
    description: 'A dynamic color palette generator that creates, exports, and visualizes color schemes for designers and developers.',
    image: colorImg,
    schemaImage: colorSchemaImg,
    tags: ['React', 'TypeScript', 'Design Tools'],
    liveUrl: 'https://color-generator-chi-eight.vercel.app',
    sourceUrl: 'https://github.com/Zaxe1/ColorGenerator',
    accentColor: 'yellow',
  },
];

const accentMap = {
  blue: {
    border: 'border-cyber-blue/30',
    hoverBorder: 'group-hover:border-cyber-blue/70',
    shadow: 'group-hover:shadow-neon-blue',
    schemaShadow: 'shadow-[0_0_16px_rgba(0,240,255,0.06)] hover:border-cyber-blue/50 hover:shadow-neon-blue',
    text: 'text-cyber-blue',
    glow: 'text-glow-blue',
    bg: 'bg-cyber-blue',
    tagBorder: 'border-cyber-blue/40 text-cyber-blue/80',
    btn: 'border-cyber-blue/60 text-cyber-blue hover:bg-cyber-blue hover:text-cyber-dark hover:shadow-neon-blue',
    topLine: 'from-transparent via-cyber-blue/50 to-transparent',
    overlay: 'from-cyber-blue/20 to-transparent',
  },
  pink: {
    border: 'border-cyber-pink/30',
    hoverBorder: 'group-hover:border-cyber-pink/70',
    shadow: 'group-hover:shadow-neon-pink',
    schemaShadow: 'shadow-[0_0_16px_rgba(255,45,120,0.06)] hover:border-cyber-pink/50 hover:shadow-neon-pink',
    text: 'text-cyber-pink',
    glow: 'text-glow-pink',
    bg: 'bg-cyber-pink',
    tagBorder: 'border-cyber-pink/40 text-cyber-pink/80',
    btn: 'border-cyber-pink/60 text-cyber-pink hover:bg-cyber-pink hover:text-white hover:shadow-neon-pink',
    topLine: 'from-transparent via-cyber-pink/50 to-transparent',
    overlay: 'from-cyber-pink/20 to-transparent',
  },
  yellow: {
    border: 'border-cyber-yellow/30',
    hoverBorder: 'group-hover:border-cyber-yellow/70',
    shadow: 'group-hover:shadow-neon-yellow',
    schemaShadow: 'shadow-[0_0_16px_rgba(245,230,66,0.06)] hover:border-cyber-yellow/50 hover:shadow-neon-yellow',
    text: 'text-cyber-yellow',
    glow: 'text-glow-yellow',
    bg: 'bg-cyber-yellow',
    tagBorder: 'border-cyber-yellow/40 text-cyber-yellow/80',
    btn: 'border-cyber-yellow/60 text-cyber-yellow hover:bg-cyber-yellow hover:text-cyber-dark hover:shadow-neon-yellow',
    topLine: 'from-transparent via-cyber-yellow/50 to-transparent',
    overlay: 'from-cyber-yellow/20 to-transparent',
  },
};

function ProjectCard({ project }: { project: Project }) {
  const [hovered, setHovered] = useState(false);
  const a = accentMap[project.accentColor];

  return (
    <div
      className={`group relative glass border ${a.border} ${a.hoverBorder} ${a.shadow} clip-corner transition-all duration-400 overflow-hidden cursor-pointer`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Top accent line */}
      <div className={`absolute top-0 left-0 right-0 h-px bg-gradient-to-r ${a.topLine}`} />

      {/* Corner accent */}
      <div className={`absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 ${a.border} opacity-60`} />
      <div className={`absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 ${a.border} opacity-60`} />

      {/* Project image */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* Image overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-cyber-card/90 via-cyber-card/20 to-transparent" />

        {/* Hover glass overlay */}
        <div
          className={`absolute inset-0 glass-dark flex flex-col items-center justify-center gap-4 transition-all duration-400 ${
            hovered ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="flex gap-4">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center gap-2 px-5 py-2.5 border font-display text-xs font-bold tracking-widest clip-corner-sm transition-all duration-300 ${a.btn}`}
              onClick={(e) => e.stopPropagation()}
            >
              <ExternalLink size={14} />
              LIVE DEMO
            </a>
            <a
              href={project.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 border border-white/20 text-white/80 hover:bg-white/10 hover:border-white/50 font-display text-xs font-bold tracking-widest clip-corner-sm transition-all duration-300"
              onClick={(e) => e.stopPropagation()}
            >
              <Github size={14} />
              SOURCE
            </a>
          </div>
          <p className="font-mono text-xs text-gray-400 tracking-wide">Click to explore</p>
        </div>

        {/* Project number */}
        <div className={`absolute top-3 left-3 font-mono text-xs font-bold ${a.text} opacity-60`}>
          {String(projects.indexOf(project) + 1).padStart(2, '0')}
        </div>
      </div>

      {/* Card content */}
      <div className="p-5 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className={`font-display text-lg font-bold tracking-wider ${a.text} ${a.glow}`}>
            {project.title}
          </h3>
          <Code2 size={16} className={`${a.text} opacity-50 flex-shrink-0 mt-0.5`} />
        </div>

        <p className="font-sans text-sm text-gray-400 leading-relaxed line-clamp-2">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 pt-1">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className={`font-mono text-xs px-2 py-0.5 border ${a.tagBorder} bg-cyber-dark/60 clip-corner-sm`}
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-4 pt-2 border-t border-white/5">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex items-center gap-1.5 font-mono text-xs ${a.text} hover:opacity-80 transition-opacity`}
          >
            <ExternalLink size={12} />
            Live Demo
          </a>
          <a
            href={project.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 font-mono text-xs text-gray-500 hover:text-gray-300 transition-colors"
          >
            <Github size={12} />
            Source Code
          </a>
        </div>
      </div>
    </div>
  );
}

function SchemaPanel({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const a = accentMap[project.accentColor];

  return (
    <div
      className={`relative glass border ${a.border} ${a.schemaShadow} clip-corner overflow-hidden transition-all duration-300`}
    >
      <div className={`absolute top-0 left-0 right-0 h-px bg-gradient-to-r ${a.topLine} z-10`} />
      <div className={`absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 ${a.border} opacity-60 z-10`} />
      <div className={`absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 ${a.border} opacity-60 z-10`} />

      <div className={`relative flex items-center justify-between px-4 py-2.5 border-b ${a.border} bg-cyber-dark/80`}>
        <div className="flex items-center gap-2">
          <Database size={13} className={`${a.text} opacity-70`} />
          <p className={`font-mono text-[10px] sm:text-xs tracking-[0.2em] uppercase ${a.text}`}>
            Database Schema
          </p>
        </div>
        <div className="flex items-center gap-1.5">
          <span className={`w-2 h-2 rounded-full ${a.bg} opacity-50`} />
          <span className="w-2 h-2 rounded-full bg-white/20" />
          <span className="w-2 h-2 rounded-full bg-white/10" />
        </div>
      </div>

      <div className="relative bg-cyber-darker p-3 sm:p-4">
        <button
          type="button"
          onClick={onOpen}
          aria-label={`Expand ${project.title} database schema`}
          className={`group/schema relative block w-full overflow-hidden rounded border ${a.border} bg-[#0a0e18] shadow-[inset_0_0_24px_rgba(0,0,0,0.45)] cursor-zoom-in transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40`}
        >
          <div className="flex min-h-[200px] sm:min-h-[220px] items-center justify-center p-3 sm:p-4">
            <img
              src={project.schemaImage}
              alt={`${project.title} database schema`}
              className="max-h-[200px] sm:max-h-[220px] w-full object-contain object-center transition-transform duration-500 group-hover/schema:scale-105"
            />
          </div>
          <div className="pointer-events-none absolute inset-0 rounded ring-1 ring-inset ring-white/5" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-cyber-darker/80 to-transparent" />

          {/* Expand hint overlay */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-cyber-dark/40 opacity-0 transition-opacity duration-300 group-hover/schema:opacity-100">
            <span
              className={`flex items-center gap-2 rounded-full border ${a.border} bg-cyber-dark/80 px-3 py-1.5 font-mono text-[10px] tracking-widest uppercase ${a.text}`}
            >
              <Maximize2 size={12} />
              Click to zoom
            </span>
          </div>
        </button>
      </div>

      <div className={`flex items-center justify-between border-t ${a.border} bg-cyber-dark/50 px-4 py-2`}>
        <span className="font-mono text-[10px] tracking-wide text-gray-500">Supabase · PostgreSQL</span>
        <span className={`font-mono text-[10px] tracking-widest uppercase ${a.text} opacity-60`}>ERD</span>
      </div>
    </div>
  );
}

const ZOOM_MIN = 1;
const ZOOM_MAX = 5;
const ZOOM_STEP = 0.5;

function SchemaLightbox({ project, onClose }: { project: Project; onClose: () => void }) {
  const a = accentMap[project.accentColor];
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const dragState = useRef<{ dragging: boolean; startX: number; startY: number; originX: number; originY: number }>({
    dragging: false,
    startX: 0,
    startY: 0,
    originX: 0,
    originY: 0,
  });

  const clamp = (value: number) => Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, value));

  const zoomTo = useCallback((next: number) => {
    const clamped = Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, next));
    setScale(clamped);
    if (clamped === 1) setOffset({ x: 0, y: 0 });
  }, []);

  const zoomIn = useCallback(() => zoomTo(scale + ZOOM_STEP), [scale, zoomTo]);
  const zoomOut = useCallback(() => zoomTo(scale - ZOOM_STEP), [scale, zoomTo]);
  const reset = useCallback(() => {
    setScale(1);
    setOffset({ x: 0, y: 0 });
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        zoomIn();
      } else if (e.key === '-' || e.key === '_') {
        e.preventDefault();
        zoomOut();
      } else if (e.key === '0') {
        e.preventDefault();
        reset();
      }
    };
    window.addEventListener('keydown', handleKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose, zoomIn, zoomOut, reset]);

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    zoomTo(scale + (e.deltaY < 0 ? ZOOM_STEP : -ZOOM_STEP));
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    if (scale <= 1) return;
    dragState.current = {
      dragging: true,
      startX: e.clientX,
      startY: e.clientY,
      originX: offset.x,
      originY: offset.y,
    };
    setDragging(true);
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragState.current.dragging) return;
    setOffset({
      x: dragState.current.originX + (e.clientX - dragState.current.startX),
      y: dragState.current.originY + (e.clientY - dragState.current.startY),
    });
  };

  const endDrag = () => {
    dragState.current.dragging = false;
    setDragging(false);
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col bg-cyber-darker/95 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} database schema`}
      onClick={onClose}
    >
      {/* Header bar */}
      <div
        className={`relative z-10 flex items-center justify-between border-b ${a.border} bg-cyber-dark/80 px-4 py-3 sm:px-6`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2">
          <Database size={15} className={`${a.text} opacity-80`} />
          <p className={`font-mono text-xs sm:text-sm tracking-[0.2em] uppercase ${a.text}`}>
            {project.title} · Database Schema
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={zoomOut}
            disabled={scale <= ZOOM_MIN}
            aria-label="Zoom out"
            className={`flex h-9 w-9 items-center justify-center rounded border ${a.border} bg-cyber-dark/60 text-white/80 transition-all hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-30`}
          >
            <ZoomOut size={16} />
          </button>
          <span className="w-12 text-center font-mono text-xs text-gray-300">
            {Math.round(scale * 100)}%
          </span>
          <button
            type="button"
            onClick={zoomIn}
            disabled={scale >= ZOOM_MAX}
            aria-label="Zoom in"
            className={`flex h-9 w-9 items-center justify-center rounded border ${a.border} bg-cyber-dark/60 text-white/80 transition-all hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-30`}
          >
            <ZoomIn size={16} />
          </button>
          <button
            type="button"
            onClick={reset}
            aria-label="Reset zoom"
            className={`hidden sm:flex h-9 items-center rounded border ${a.border} bg-cyber-dark/60 px-3 font-mono text-[10px] tracking-widest uppercase text-white/70 transition-all hover:bg-white/10`}
          >
            Reset
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-9 w-9 items-center justify-center rounded border border-white/20 bg-cyber-dark/60 text-white/80 transition-all hover:bg-cyber-pink/20 hover:border-cyber-pink/60 hover:text-cyber-pink"
          >
            <X size={16} />
          </button>
        </div>
      </div>

      {/* Image viewport */}
      <div
        className="relative flex flex-1 items-center justify-center overflow-hidden p-4 sm:p-8"
        onClick={onClose}
        onWheel={handleWheel}
      >
        <img
          src={project.schemaImage}
          alt={`${project.title} database schema`}
          draggable={false}
          onClick={(e) => e.stopPropagation()}
          onDoubleClick={() => (scale > 1 ? reset() : zoomTo(2))}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endDrag}
          onPointerLeave={endDrag}
          className="max-h-full max-w-full select-none object-contain"
          style={{
            transform: `translate(${offset.x}px, ${offset.y}px) scale(${clamp(scale)})`,
            transition: dragging ? 'none' : 'transform 0.15s ease-out',
            cursor: scale > 1 ? (dragging ? 'grabbing' : 'grab') : 'zoom-in',
          }}
        />
      </div>

      {/* Footer hint */}
      <div
        className={`relative z-10 flex items-center justify-center gap-3 border-t ${a.border} bg-cyber-dark/80 px-4 py-2`}
        onClick={(e) => e.stopPropagation()}
      >
        <span className="font-mono text-[10px] tracking-wide text-gray-500">
          Scroll or +/- to zoom · Drag to pan · Double-click to toggle · Esc to close
        </span>
      </div>
    </div>
  );
}

export default function Projects() {
  const [activeSchema, setActiveSchema] = useState<Project | null>(null);

  return (
    <section id="projects" className="relative py-28 bg-cyber-darker cyber-grid-bg">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-cyber-yellow/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="font-mono text-cyber-yellow/60 text-sm tracking-widest mb-2">
            <span className="text-cyber-blue/60">{'<'}</span>PROJECTS<span className="text-cyber-blue/60">{' />'}</span>
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-black text-white tracking-tight">
            MY{' '}
            <span className="text-cyber-yellow text-glow-yellow">WORK</span>
          </h2>
          <p className="mt-4 font-sans text-gray-400 max-w-lg mx-auto">
            A selection of projects that showcase my ability to build complete, production-ready applications.
          </p>
          <div className="mt-4 mx-auto w-24 h-0.5 bg-gradient-to-r from-cyber-yellow via-cyber-pink to-cyber-blue" />
        </div>

        {/* Projects grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
          {projects.map((project) => {
            const a = accentMap[project.accentColor];
            return (
              <div key={project.title} className="flex flex-col gap-3">
                <ProjectCard project={project} />
                <div className={`mx-1 h-px bg-gradient-to-r ${a.topLine}`} />
                <SchemaPanel project={project} onOpen={() => setActiveSchema(project)} />
              </div>
            );
          })}
        </div>

        {activeSchema && (
          <SchemaLightbox project={activeSchema} onClose={() => setActiveSchema(null)} />
        )}

        {/* Footer note */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
          <div className="flex items-center gap-2 font-mono text-xs text-gray-500">
            <span className="w-2 h-2 rounded-full bg-cyber-blue animate-pulse" />
            Hover cards to see project links
          </div>
          <span className="hidden sm:block text-gray-700">|</span>
          <a
            href="https://github.com/Zaxe1"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 font-mono text-xs text-cyber-blue/60 hover:text-cyber-blue transition-colors duration-300"
          >
            <Github size={14} />
            View all on GitHub
          </a>
        </div>
      </div>

      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-cyber-blue/20 to-transparent" />
    </section>
  );
}
