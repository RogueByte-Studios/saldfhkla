import { useRef, useState, type PointerEvent } from 'react';
import { STUDIO_LOGO } from '../data/studio';

interface CubeShowcaseProps {
  onExplore?: () => void;
}

export function CubeShowcase({ onExplore }: CubeShowcaseProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 45 });

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = frameRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 14,
      ry: (px - 0.5) * 16,
      gx: px * 100,
      gy: py * 100,
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 45 });
  };

  return (
    <div
      ref={frameRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={onExplore}
      role={onExplore ? 'button' : undefined}
      tabIndex={onExplore ? 0 : undefined}
      onKeyDown={(e) => {
        if (onExplore && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          onExplore();
        }
      }}
      aria-label="RogueByte Studios cube emblem showcase"
      className="group relative flex h-full min-h-[380px] lg:min-h-[480px] w-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-rb-border bg-rb-surface cursor-pointer transition-colors duration-200 hover:border-rb-border-strong"
      style={{ perspective: '1000px' }}
    >
      {/* Subtle architectural isometric grid */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.18]"
        viewBox="0 0 600 600"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern id="rb-iso-grid" width="60" height="52" patternUnits="userSpaceOnUse">
            <path
              d="M30 0 L60 17.32 L60 34.64 L30 52 L0 34.64 L0 17.32 Z"
              fill="none"
              stroke="#6e7789"
              strokeWidth="0.6"
            />
          </pattern>
        </defs>
        <rect width="600" height="600" fill="url(#rb-iso-grid)" />
      </svg>

      {/* Dynamic softbox backlight so the dark chamfered cube edges read crisply */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-200"
        style={{
          background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(214, 219, 232, 0.24) 0%, rgba(167, 139, 250, 0.14) 26%, rgba(14, 16, 21, 0) 64%)`,
        }}
      />

      {/* Quiet concentric diamond framing around the cube */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[290px] w-[290px] sm:h-[340px] sm:w-[340px] rotate-45 rounded-[36px] border border-white/[0.06] bg-white/[0.015]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[220px] w-[220px] sm:h-[260px] sm:w-[260px] rotate-45 rounded-[28px] border border-rb-accent/20"
      />

      {/* Grounded radial studio light disc directly behind the translucent logo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[230px] w-[230px] sm:h-[280px] sm:w-[280px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(226, 230, 240, 0.30) 0%, rgba(167, 139, 250, 0.12) 48%, rgba(8, 9, 12, 0) 74%)',
        }}
      />

      {/* Interactive tilted logo emblem */}
      <div
        className="relative z-10 flex items-center justify-center p-6 transition-transform duration-200 ease-out"
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transformStyle: 'preserve-3d',
        }}
      >
        <div className="rb-cube-float">
          <img
            src={STUDIO_LOGO}
            alt="RogueByte Studios isometric cube logo"
            referrerPolicy="no-referrer"
            className="h-56 w-56 sm:h-72 sm:w-72 lg:h-80 lg:w-80 object-contain drop-shadow-[0_24px_48px_rgba(0,0,0,0.65)] transition-transform duration-200 group-hover:scale-[1.03]"
          />
        </div>
      </div>

      {/* Minimal hairline pedestal caption */}
      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-white/[0.06] bg-rb-bg/60 px-6 py-3.5 text-xs text-rb-muted backdrop-blur-sm">
        <span className="font-mono tabular-nums tracking-wide text-rb-text/80">
          RogueByte Emblem
        </span>
        <span className="transition-colors duration-200 group-hover:text-rb-accent">
          Explore our worlds
        </span>
      </div>
    </div>
  );
}
