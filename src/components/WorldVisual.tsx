import type { StudioProject } from '../data/studio';

interface WorldVisualProps {
  variant: StudioProject['visualVariant'];
  title: string;
  compact?: boolean;
}

export function WorldVisual({ variant, title, compact = false }: WorldVisualProps) {
  const heightClass = compact ? 'aspect-[16/10]' : 'aspect-[16/9]';

  if (variant === 'remnants') {
    return (
      <div
        className={`relative w-full ${heightClass} overflow-hidden bg-[#0a0b10]`}
        aria-label={`${title} atmospheric scene`}
      >
        <svg
          viewBox="0 0 800 450"
          className="h-full w-full object-cover"
          preserveAspectRatio="xMidYMid slice"
          role="img"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="rem-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#090a0f" />
              <stop offset="100%" stopColor="#12141e" />
            </linearGradient>
            <radialGradient id="rem-spot" cx="50%" cy="22%" r="60%">
              <stop offset="0%" stopColor="#c4b5fd" stopOpacity="0.28" />
              <stop offset="42%" stopColor="#7c68b8" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#090a0f" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="rem-cone" x1="0.5" y1="0" x2="0.5" y2="1">
              <stop offset="0%" stopColor="#e5e7f2" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#e5e7f2" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect width="800" height="450" fill="url(#rem-bg)" />
          <rect width="800" height="450" fill="url(#rem-spot)" />

          {/* Perspective corridor walls */}
          <polygon points="0,0 265,140 265,310 0,450" fill="#101219" stroke="#232834" strokeWidth="1" />
          <polygon points="800,0 535,140 535,310 800,450" fill="#0d0f16" stroke="#232834" strokeWidth="1" />

          {/* Perspective ceiling and floor */}
          <polygon points="0,0 800,0 535,140 265,140" fill="#0b0c12" stroke="#1e222e" strokeWidth="1" />
          <polygon points="0,450 800,450 535,310 265,310" fill="#0e1017" stroke="#242937" strokeWidth="1" />

          {/* Subtle checkerboard corridor floor */}
          <g opacity="0.28">
            <polygon points="265,310 355,310 280,356 145,356" fill="#323848" />
            <polygon points="445,310 535,310 655,356 520,356" fill="#323848" />
            <polygon points="280,356 400,356 400,410 185,410" fill="#2c3140" />
            <polygon points="520,356 655,356 760,410 600,410" fill="#2c3140" />
            <polygon points="0,410 185,410 105,450 0,450" fill="#373e4f" />
            <polygon points="400,410 600,410 650,450 400,450" fill="#373e4f" />
          </g>

          {/* Back doorway frame */}
          <rect x="330" y="152" width="140" height="158" fill="#07080c" stroke="#2d3343" strokeWidth="1.5" />
          {/* Two vertical eye-slit echoes inside doorway */}
          <rect x="383" y="205" width="4" height="22" fill="#f2f4f8" opacity="0.88" />
          <rect x="413" y="205" width="4" height="22" fill="#f2f4f8" opacity="0.88" />

          {/* Overhead fixture + light cone */}
          <rect x="366" y="136" width="68" height="6" rx="2" fill="#2f3546" />
          <polygon points="366,142 434,142 585,450 215,450" fill="url(#rem-cone)" />

          {/* Side wall vertical trim vents */}
          <line x1="120" y1="64" x2="120" y2="386" stroke="#1e222e" strokeWidth="1" />
          <line x1="680" y1="64" x2="680" y2="386" stroke="#1e222e" strokeWidth="1" />
          <rect x="165" y="182" width="38" height="84" fill="#0a0c11" stroke="#282d3b" strokeWidth="1" />
          <rect x="597" y="182" width="38" height="84" fill="#0a0c11" stroke="#282d3b" strokeWidth="1" />

          {/* Quiet camera frame corners */}
          <g stroke="#9aa3b5" strokeWidth="1.2" opacity="0.45" fill="none">
            <path d="M28 52 V28 H52" />
            <path d="M772 52 V28 H748" />
            <path d="M28 398 V422 H52" />
            <path d="M772 398 V422 H748" />
          </g>
        </svg>
        <div className="rb-scanline pointer-events-none absolute inset-0 opacity-60" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0e1015] via-transparent to-transparent opacity-80" />
      </div>
    );
  }

  if (variant === 'redacted') {
    return (
      <div
        className={`relative w-full ${heightClass} overflow-hidden bg-[#090a0e]`}
        aria-label={`${title} atmospheric scene`}
      >
        <svg
          viewBox="0 0 800 450"
          className="h-full w-full object-cover"
          preserveAspectRatio="xMidYMid slice"
          role="img"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="red-glow" cx="52%" cy="48%" r="48%">
              <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.22" />
              <stop offset="55%" stopColor="#2f3344" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#090a0e" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="red-beam" x1="0" y1="0" x2="1" y2="0.4">
              <stop offset="0%" stopColor="#f2f4f8" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#f2f4f8" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect width="800" height="450" fill="#090a0e" />
          <rect width="800" height="450" fill="url(#red-glow)" />

          {/* Diagonal light shaft */}
          <polygon points="120,0 320,0 640,450 280,450" fill="url(#red-beam)" />

          {/* Monolithic redacted dossier bars */}
          <g fill="#12151e" stroke="#252a38" strokeWidth="1">
            <rect x="112" y="88" width="260" height="274" rx="8" />
          </g>
          <g fill="#232834">
            <rect x="142" y="128" width="110" height="10" rx="2" fill="#464d61" />
            <rect x="142" y="156" width="196" height="14" rx="2" />
            <rect x="142" y="182" width="168" height="14" rx="2" />
            <rect x="142" y="208" width="204" height="14" rx="2" fill="#050608" />
            <rect x="142" y="246" width="144" height="14" rx="2" fill="#050608" />
            <rect x="142" y="272" width="188" height="14" rx="2" />
            <rect x="142" y="298" width="118" height="14" rx="2" fill="#050608" />
          </g>

          {/* Overlapping chamfered isometric cube motif referencing RogueByte logo */}
          <g transform="translate(505, 224)">
            <polygon
              points="0,-106 92,-53 92,53 0,106 -92,53 -92,-53"
              fill="#151822"
              stroke="#3b4254"
              strokeWidth="2"
            />
            <polygon points="0,-106 92,-53 0,0 -92,-53" fill="#1e2230" />
            <polygon points="-92,-53 0,0 0,106 -92,53" fill="#11131c" />
            <polygon points="92,-53 0,0 0,106 92,53" fill="#191d29" />
            <rect x="-48" y="8" width="4.5" height="36" fill="#f2f4f8" opacity="0.92" />
            <rect x="43.5" y="8" width="4.5" height="36" fill="#f2f4f8" opacity="0.92" />
            <path d="M-92 -53 L0 0 L92 -53 M0 0 V106" stroke="#a78bfa" strokeOpacity="0.45" strokeWidth="1.2" fill="none" />
          </g>

          {/* Quiet framing rule lines */}
          <line x1="64" y1="64" x2="736" y2="64" stroke="#222733" strokeWidth="1" />
          <line x1="64" y1="386" x2="736" y2="386" stroke="#222733" strokeWidth="1" />
        </svg>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0e1015] via-transparent to-transparent opacity-80" />
      </div>
    );
  }

  return (
    <div
      className={`relative w-full ${heightClass} overflow-hidden bg-[#090a0e]`}
      aria-label={`${title} atmospheric scene`}
    >
      <svg
        viewBox="0 0 800 450"
        className="h-full w-full object-cover"
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="sin-bg" cx="50%" cy="62%" r="60%">
            <stop offset="0%" stopColor="#9aa3b5" stopOpacity="0.18" />
            <stop offset="45%" stopColor="#262c3b" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#08090c" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="800" height="450" fill="#08090c" />
        <rect width="800" height="450" fill="url(#sin-bg)" />

        {/* Architectural blueprint grid */}
        <g stroke="#212633" strokeWidth="0.7" opacity="0.65">
          {Array.from({ length: 17 }).map((_, i) => (
            <line key={`v-${i}`} x1={i * 50} y1="0" x2={i * 50} y2="450" />
          ))}
          {Array.from({ length: 10 }).map((_, i) => (
            <line key={`h-${i}`} x1="0" y1={i * 50} x2="800" y2={i * 50} />
          ))}
        </g>

        {/* Industrial hall trusses and perspective columns */}
        <g fill="#101219" stroke="#2c3344" strokeWidth="1.2">
          <rect x="92" y="40" width="44" height="370" />
          <rect x="206" y="76" width="32" height="298" />
          <rect x="562" y="76" width="32" height="298" />
          <rect x="664" y="40" width="44" height="370" />
        </g>

        {/* Overhead catwalk silhouette */}
        <rect x="0" y="102" width="800" height="14" fill="#141822" stroke="#303749" strokeWidth="1" />
        <g stroke="#2b3142" strokeWidth="1">
          <line x1="60" y1="84" x2="740" y2="84" />
          {Array.from({ length: 14 }).map((_, i) => (
            <line key={`r-${i}`} x1={80 + i * 48} y1="84" x2={80 + i * 48} y2="102" />
          ))}
        </g>

        {/* Perspective floor tracks converging toward far door */}
        <g stroke="#394154" strokeWidth="1.2" opacity="0.75">
          <line x1="80" y1="450" x2="365" y2="290" />
          <line x1="250" y1="450" x2="388" y2="290" />
          <line x1="550" y1="450" x2="412" y2="290" />
          <line x1="720" y1="450" x2="435" y2="290" />
        </g>

        {/* Distant twin vertical light slits */}
        <rect x="358" y="218" width="84" height="74" fill="#06070a" stroke="#3c4459" strokeWidth="1.2" />
        <rect x="392" y="236" width="3.5" height="28" fill="#a78bfa" opacity="0.9" />
        <rect x="404.5" y="236" width="3.5" height="28" fill="#f2f4f8" opacity="0.88" />
        <line x1="358" y1="292" x2="442" y2="292" stroke="#a78bfa" strokeOpacity="0.45" strokeWidth="2" />

        {/* Subtle circular floor compass ring */}
        <ellipse cx="400" cy="368" rx="185" ry="34" fill="none" stroke="#a78bfa" strokeOpacity="0.22" strokeWidth="1" strokeDasharray="6 6" />
      </svg>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0e1015] via-transparent to-transparent opacity-80" />
    </div>
  );
}
