import React, { useState } from 'react';

/** Photorealistic vintage olive-green & beige stationery assets */
export const VINTAGE_ASSETS = {
  coverFlatlay: '/src/assets/images/olive_floral_cover_1797710835005.jpg',
  kraftSpread: '/src/assets/images/olive_scrapbook_spread_1797710834848.jpg',
  botanicalCluster: '/src/assets/images/olive_botanical_cluster_1797710835471.jpg',
  waxSealPhoto: '/src/assets/images/olive_wax_seal_1797710837575.jpg',
};

/** Resilient image component with graceful vintage beige parchment fallback */
export function ScrapbookImage({
  src,
  alt,
  className = '',
  filterClass = '',
  fallbackLabel = 'Our Keepsake',
}: {
  src: string;
  alt: string;
  className?: string;
  filterClass?: string;
  fallbackLabel?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F4EFE4] via-[#E8E0CF] to-[#D8CEB7] text-[#475336] p-4 text-center ${className}`}
      >
        <span className="font-hand text-2xl text-[#3A452B]">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${className} ${filterClass}`}
    />
  );
}

/** Real photorealistic deep olive-green botanical wax seal */
export function RealWaxSeal({
  className = 'w-14 h-14',
  initial,
}: {
  className?: string;
  initial?: string;
}) {
  return (
    <div
      className={`relative rounded-full overflow-hidden select-none pointer-events-none shadow-[0_8px_18px_-5px_rgba(38,46,28,0.48)] ring-1 ring-[#354026]/35 ${className}`}
      aria-hidden="true"
    >
      <img
        src={VINTAGE_ASSETS.waxSealPhoto}
        alt=""
        referrerPolicy="no-referrer"
        className="w-full h-full object-cover scale-[2.05]"
      />
      {initial && (
        <span className="absolute inset-0 flex items-center justify-center font-display italic text-[#F4EFE2] text-[1.12em] drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)] bg-[#3B462B]/42">
          {initial}
        </span>
      )}
    </div>
  );
}

/** Real pressed olive sprig, eucalyptus & ivory roses accent blended seamlessly onto beige paper */
export function RealRosesAccent({ className = 'w-32 h-32' }: { className?: string }) {
  return (
    <div
      className={`pointer-events-none select-none overflow-hidden ${className}`}
      style={{
        maskImage: 'radial-gradient(ellipse, black 46%, transparent 74%)',
        WebkitMaskImage: 'radial-gradient(ellipse, black 46%, transparent 74%)',
      }}
      aria-hidden="true"
    >
      <img
        src={VINTAGE_ASSETS.botanicalCluster}
        alt=""
        referrerPolicy="no-referrer"
        className="w-full h-full object-cover scale-[1.32] mix-blend-multiply opacity-90"
      />
    </div>
  );
}

/* ============================================================================
   FINE-LINE VINTAGE BOTANICAL DOODLES ("toodles")
   Delicate single-stroke editorial olive-ink sketches with self-draw animation
   ========================================================================== */

/** Hand-drawn curling olive branch sprig */
export function DoodleOliveSprig({
  className = 'w-28 h-12',
  delay = '',
  flip = false,
}: {
  className?: string;
  delay?: string;
  flip?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 120 46"
      fill="none"
      className={`pointer-events-none select-none text-[#4F5D3B] ${flip ? '-scale-x-100' : ''} ${className}`}
      aria-hidden="true"
    >
      <path
        pathLength="1"
        d="M6 34 C 28 24, 58 20, 112 16"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        className={`doodle-path ${delay}`}
      />
      <path
        pathLength="1"
        d="M28 27 C 24 15, 34 8, 42 12 C 39 20, 34 25, 28 27 Z"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
        className={`doodle-path ${delay}`}
      />
      <path
        pathLength="1"
        d="M44 23 C 44 34, 54 39, 60 34 C 57 27, 50 23, 44 23 Z"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
        className={`doodle-path ${delay}`}
      />
      <path
        pathLength="1"
        d="M58 21 C 57 10, 67 4, 74 9 C 70 16, 64 20, 58 21 Z"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
        className={`doodle-path ${delay}`}
      />
      <path
        pathLength="1"
        d="M78 19 C 80 30, 90 34, 96 28 C 92 22, 85 18, 78 19 Z"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
        className={`doodle-path ${delay}`}
      />
      <path
        pathLength="1"
        d="M90 17 C 93 8, 102 5, 108 9 C 103 15, 97 17, 90 17 Z"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
        className={`doodle-path ${delay}`}
      />
    </svg>
  );
}

/** Delicate hand-sketched wildflower bloom doodle */
export function DoodleWildflower({
  className = 'w-12 h-16',
  delay = '',
}: {
  className?: string;
  delay?: string;
}) {
  return (
    <svg
      viewBox="0 0 60 84"
      fill="none"
      className={`pointer-events-none select-none text-[#5B6947] ${className}`}
      aria-hidden="true"
    >
      <path
        pathLength="1"
        d="M30 80 C 29 58, 32 42, 30 28"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        className={`doodle-path ${delay}`}
      />
      <path
        pathLength="1"
        d="M30 56 C 19 52, 14 45, 16 40 C 23 42, 28 49, 30 56 Z"
        stroke="currentColor"
        strokeWidth="1.1"
        className={`doodle-path ${delay}`}
      />
      <path
        pathLength="1"
        d="M30 62 C 42 58, 47 51, 45 45 C 38 48, 32 54, 30 62 Z"
        stroke="currentColor"
        strokeWidth="1.1"
        className={`doodle-path ${delay}`}
      />
      <circle
        cx="30"
        cy="20"
        r="3.2"
        stroke="currentColor"
        strokeWidth="1.1"
        className={`doodle-path ${delay}`}
        pathLength="1"
      />
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <ellipse
          key={angle}
          cx="30"
          cy="11"
          rx="3.3"
          ry="6"
          transform={`rotate(${angle} 30 20)`}
          stroke="currentColor"
          strokeWidth="1.05"
          pathLength="1"
          className={`doodle-path ${delay}`}
        />
      ))}
    </svg>
  );
}

/** Editorial curling flourish divider */
export function DoodleFlourish({
  className = 'w-44 h-6',
  delay = 'doodle-delay-1',
}: {
  className?: string;
  delay?: string;
}) {
  return (
    <svg
      viewBox="0 0 220 26"
      fill="none"
      className={`pointer-events-none select-none text-[#64734E] ${className}`}
      aria-hidden="true"
    >
      <path
        pathLength="1"
        d="M8 13 C 38 13, 56 13, 94 13 C 102 13, 102 5, 110 5 C 118 5, 118 21, 110 21 C 103 21, 103 13, 126 13 C 164 13, 182 13, 212 13"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
        className={`doodle-path-slow ${delay}`}
      />
      <circle cx="110" cy="13" r="1.8" fill="currentColor" opacity="0.7" />
    </svg>
  );
}

/** Hand-drawn wavy ink underline beneath words */
export function DoodleUnderline({
  className = 'w-36 h-3',
  delay = 'doodle-delay-2',
}: {
  className?: string;
  delay?: string;
}) {
  return (
    <svg
      viewBox="0 0 180 14"
      fill="none"
      className={`pointer-events-none select-none text-[#7A8762] ${className}`}
      aria-hidden="true"
    >
      <path
        pathLength="1"
        d="M4 9 C 34 3, 62 12, 92 7 C 122 2, 148 11, 176 5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        className={`doodle-path ${delay}`}
      />
    </svg>
  );
}

/** Delicate 4-point vintage ink sparkle */
export function DoodleSparkle({
  className = 'w-5 h-5',
  delay = '',
}: {
  className?: string;
  delay?: string;
}) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      className={`pointer-events-none select-none text-[#8C7B53] animate-ink-twinkle ${className}`}
      style={delay ? { animationDelay: delay } : undefined}
      aria-hidden="true"
    >
      <path
        d="M14 2 C 14.8 9.5, 18.5 13.2, 26 14 C 18.5 14.8, 14.8 18.5, 14 26 C 13.2 18.5, 9.5 14.8, 2 14 C 9.5 13.2, 13.2 9.5, 14 2 Z"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Delicate looping hand-drawn heart doodle */
export function DoodleHeart({
  className = 'w-7 h-7',
  delay = 'doodle-delay-2',
}: {
  className?: string;
  delay?: string;
}) {
  return (
    <svg
      viewBox="0 0 36 32"
      fill="none"
      className={`pointer-events-none select-none text-[#5F6F49] ${className}`}
      aria-hidden="true"
    >
      <path
        pathLength="1"
        d="M18 27 C 10 21, 4 16, 4 10 C 4 5.5, 7.8 3, 11.5 3 C 14.5 3, 16.8 5, 18 7.5 C 19.2 5, 21.5 3, 24.5 3 C 28.2 3, 32 5.5, 32 10 C 32 16, 26 21, 18 27 Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`doodle-path ${delay}`}
      />
    </svg>
  );
}

/** Hand-drawn looping arrow pointing gently toward an element */
export function DoodleArrow({
  className = 'w-12 h-8',
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 64 38"
      fill="none"
      className={`pointer-events-none select-none text-[#5D6B48] ${flip ? '-scale-x-100' : ''} ${className}`}
      aria-hidden="true"
    >
      <path
        pathLength="1"
        d="M4 28 C 18 32, 34 26, 40 16 C 43 10, 35 6, 31 12 C 28 18, 38 25, 58 14"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
        className="doodle-path doodle-delay-2"
      />
      <path
        pathLength="1"
        d="M50 11 L 59 13.5 L 54 21"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="doodle-path doodle-delay-3"
      />
    </svg>
  );
}

/** Realistic antique brass paperclip to pin scrapbook photos and cards */
export function PaperClip({ className = 'w-7 h-14' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 72"
      fill="none"
      className={`pointer-events-none select-none drop-shadow-[0_3px_4px_rgba(40,46,30,0.28)] ${className}`}
      aria-hidden="true"
    >
      <path
        d="M11 22 L 11 54 C 11 60.5, 21 60.5, 21 54 L 21 15 C 21 7, 9 7, 9 15 L 9 48 C 9 52.5, 16 52.5, 16 48 L 16 20"
        stroke="#8F7649"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10.5 22 L 10.5 54 C 10.5 59.5, 20.5 59.5, 20.5 54 L 20.5 15 C 20.5 7.8, 9.5 7.8, 9.5 15 L 9.5 48"
        stroke="#C9B282"
        strokeWidth="0.9"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}

/** Circular vintage olive-ink postal mark (NO dates!) */
export function VintagePostmark({
  topText = 'KEEPSAKE EDITION',
  centerText = 'With Love',
  className = '',
}: {
  topText?: string;
  centerText?: string;
  className?: string;
}) {
  return (
    <div
      className={`inline-flex items-center justify-center w-20 h-20 rounded-full border border-dashed border-[#5C6A47]/60 text-[#4F5D3B] select-none pointer-events-none rotate-[-11deg] opacity-80 ${className}`}
      aria-hidden="true"
    >
      <div className="w-[68px] h-[68px] rounded-full border border-[#5C6A47]/45 flex flex-col items-center justify-center text-center px-1">
        <span className="text-[7px] tracking-[0.14em] uppercase leading-tight">{topText}</span>
        <span className="w-8 border-t border-[#5C6A47]/40 my-0.5" />
        <span className="font-hand text-[15px] leading-none text-[#3D492C]">{centerText}</span>
      </div>
    </div>
  );
}

/** Perforated vintage olive botanical postage stamp (NO dates!) */
export function PostageStamp({ label, sublabel }: { label: string; sublabel?: string }) {
  return (
    <div className="postage-stamp inline-flex flex-col items-center justify-center text-[#3D492C] select-none rotate-[2deg]">
      <span className="text-[10px] tracking-[0.14em] uppercase font-medium leading-tight">
        {label}
      </span>
      {sublabel && (
        <span className="font-hand text-base text-[#4B5A38] leading-tight mt-0.5">{sublabel}</span>
      )}
    </div>
  );
}

/** Subtle drifting sage olive leaves and ivory wildflower petals */
export function FloatingPetals({ count = 12, active = true }: { count?: number; active?: boolean }) {
  if (!active) return null;

  const items = Array.from({ length: count }, (_, i) => {
    const left = (i * 8.7 + 4) % 95;
    const delay = (i * 1.1) % 11;
    const duration = 11 + (i % 5) * 2.5;
    const drift = (i % 2 === 0 ? 1 : -1) * (34 + (i % 4) * 18);
    const size = 10 + (i % 3) * 4;
    const isLeaf = i % 2 === 0;
    const colors = isLeaf
      ? ['#88986E', '#6E7F56', '#A6B18E']
      : ['#F7F1E2', '#EFE6D1', '#EAE0C8'];
    return { id: i, left, delay, duration, drift, size, isLeaf, color: colors[i % colors.length] };
  });

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-30" aria-hidden="true">
      {items.map((p) => (
        <span
          key={p.id}
          className="floating-petal"
          style={
            {
              left: `${p.left}%`,
              '--petal-delay': `${p.delay}s`,
              '--petal-duration': `${p.duration}s`,
              '--drift-x': `${p.drift}px`,
            } as React.CSSProperties
          }
        >
          <span
            className="block opacity-70 shadow-[0_1px_2px_rgba(44,49,35,0.12)]"
            style={{
              width: `${p.isLeaf ? p.size * 0.72 : p.size}px`,
              height: `${p.isLeaf ? p.size * 1.65 : p.size * 1.18}px`,
              borderRadius: p.isLeaf
                ? '80% 0% 80% 0%'
                : '62% 38% 58% 42% / 56% 44% 56% 44%',
              background: `linear-gradient(135deg, rgba(255,255,252,0.55) 0%, ${p.color} 72%)`,
            }}
          />
        </span>
      ))}
    </div>
  );
}

/** Full-bleed layered darker vintage olive green & beige decorative scrapbook backdrop */
export function LayeredBackdrop() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Top sweeping darker olive & warm beige layered bands */}
      <svg
        viewBox="0 0 1440 420"
        preserveAspectRatio="none"
        className="absolute top-0 left-0 w-full h-[220px] sm:h-[280px]"
      >
        <path
          d="M0 0 L1440 0 L1440 180 C1230 265, 1010 125, 730 188 C450 248, 210 120, 0 205 Z"
          fill="#AEBA99"
          fillOpacity="0.68"
        />
        <path
          d="M0 0 L1440 0 L1440 118 C1185 190, 910 78, 600 138 C330 190, 145 86, 0 145 Z"
          fill="#5C6B46"
          fillOpacity="0.44"
        />
        <path
          d="M0 0 L620 0 C480 78, 300 106, 155 130 C82 142, 34 158, 0 184 Z"
          fill="#344026"
          fillOpacity="0.34"
        />
        <path
          d="M1440 0 L980 0 C1105 56, 1255 88, 1440 116 Z"
          fill="#39462A"
          fillOpacity="0.28"
        />
      </svg>

      {/* Bottom layered darker olive green & warm kraft beige torn paper edges */}
      <svg
        viewBox="0 0 1440 420"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 w-full h-[240px] sm:h-[310px]"
      >
        <path
          d="M0 420 L1440 420 L1440 135 C1180 228, 955 102, 675 178 C395 256, 175 155, 0 222 Z"
          fill="#CBBFA4"
          fillOpacity="0.58"
        />
        <path
          d="M0 420 L1440 420 L1440 205 C1205 285, 905 168, 610 238 C335 304, 155 210, 0 272 Z"
          fill="#6C7B54"
          fillOpacity="0.46"
        />
        <path
          d="M1440 420 L780 420 C950 348, 1120 296, 1280 260 C1348 244, 1402 232, 1440 215 Z"
          fill="#323D24"
          fillOpacity="0.38"
        />
        <path
          d="M0 420 L480 420 C340 374, 210 344, 0 298 Z"
          fill="#3B472B"
          fillOpacity="0.26"
        />
      </svg>

      {/* Richer vertical olive-linen & gingham scrapbook side margins on desktop */}
      <div className="hidden lg:block absolute top-[14%] left-0 w-20 h-[66%] bg-[#475535]/16 border-r border-dashed border-[#344026]/28" />
      <div
        className="hidden lg:block absolute top-[18%] left-3 w-7 h-[42%] opacity-45 border border-[#3B472B]/20"
        style={{
          backgroundImage:
            'linear-gradient(90deg, rgba(59,71,43,0.28) 50%, transparent 50%), linear-gradient(rgba(59,71,43,0.28) 50%, transparent 50%)',
          backgroundSize: '12px 12px',
        }}
      />

      <div className="hidden lg:block absolute top-[16%] right-0 w-16 h-[64%] bg-[#C4B497]/38 border-l border-dashed border-[#344026]/24" />
      <div
        className="hidden lg:block absolute bottom-[20%] right-2 w-6 h-[36%] opacity-40 border border-[#3B472B]/20"
        style={{
          backgroundImage:
            'linear-gradient(90deg, rgba(59,71,43,0.26) 50%, transparent 50%), linear-gradient(rgba(59,71,43,0.26) 50%, transparent 50%)',
          backgroundSize: '10px 10px',
        }}
      />

      {/* Corner ink-doodle olive sprigs & wildflowers */}
      <DoodleOliveSprig className="hidden sm:block w-40 h-16 absolute top-16 right-4 lg:right-8 opacity-40 -rotate-12" />
      <DoodleOliveSprig
        className="hidden sm:block w-44 h-16 absolute bottom-16 left-4 lg:left-8 opacity-38 rotate-12"
        flip
      />
      <DoodleWildflower className="hidden md:block w-14 h-20 absolute top-[38%] left-5 opacity-32 -rotate-6" />
      <DoodleWildflower className="hidden md:block w-14 h-20 absolute bottom-[34%] right-5 opacity-32 rotate-6 -scale-x-100" />
    </div>
  );
}

/** Vintage olive, sage, warm beige, ivory & antique brass confetti burst */
export function ConfettiBurst({ active }: { active: boolean }) {
  if (!active) return null;

  const pieces = Array.from({ length: 48 }, (_, i) => {
    const left = (i * 2.08 + 1) % 98;
    const delay = (i % 10) * 0.14;
    const duration = 2.7 + (i % 5) * 0.45;
    const drift = (i % 2 === 0 ? 1 : -1) * (24 + (i % 6) * 18);
    const rot = (i % 2 === 0 ? 1 : -1) * (360 + (i % 4) * 140);
    const colors = ['#4B5A38', '#7C8A64', '#C8B496', '#FAF6EC', '#9C8354', '#B7C0A2'];
    return {
      id: i,
      left,
      delay,
      duration,
      drift,
      rot,
      color: colors[i % colors.length],
      w: i % 3 === 0 ? 9 : 6,
      h: i % 3 === 0 ? 5 : 10,
    };
  });

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-50" aria-hidden="true">
      {pieces.map((p) => (
        <span
          key={p.id}
          className="confetti-piece rounded-[1px]"
          style={
            {
              left: `${p.left}%`,
              width: `${p.w}px`,
              height: `${p.h}px`,
              backgroundColor: p.color,
              '--conf-delay': `${p.delay}s`,
              '--conf-dur': `${p.duration}s`,
              '--conf-x': `${p.drift}px`,
              '--conf-rot': `${p.rot}deg`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
