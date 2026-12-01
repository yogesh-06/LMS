"use client";

import { FC } from "react";

/**
 * Crisp, resolution-independent hero visual.
 * Built as inline SVG (not a raster photo) so it stays sharp at every
 * size and re-themes itself in dark mode via CSS variables — no baked-in
 * checkerboard, no harsh pixel edges.
 */
const HeroIllustration: FC<{ className?: string }> = ({ className = "" }) => {
  return (
    <svg
      viewBox="0 0 560 500"
      role="img"
      aria-label="Online learning dashboard illustration"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="heroTeal" x1="0" y1="0" x2="560" y2="500" gradientUnits="userSpaceOnUse">
          <stop stopColor="#2dd4bf" />
          <stop offset="1" stopColor="#0d9488" />
        </linearGradient>
        <linearGradient id="heroIndigo" x1="120" y1="120" x2="440" y2="300" gradientUnits="userSpaceOnUse">
          <stop stopColor="#818cf8" />
          <stop offset="1" stopColor="#4f46e5" />
        </linearGradient>
        <linearGradient id="heroAmber" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fbbf24" />
          <stop offset="1" stopColor="#f97316" />
        </linearGradient>
        <linearGradient id="heroPink" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
          <stop stopColor="#f9a8d4" />
          <stop offset="1" stopColor="#ec4899" />
        </linearGradient>
      </defs>

      {/* soft backdrop blob — flat colour, no mesh / net texture */}
      <path
        d="M280 18c86 0 168 42 204 112 34 66 22 150-12 222-32 68-104 118-184 124-84 6-170-34-214-100C28 308 30 214 66 148 104 78 190 18 280 18Z"
        fill="var(--hero-blob)"
      />
      <circle cx="104" cy="116" r="10" fill="#2dd4bf" opacity="0.5" />
      <circle cx="482" cy="150" r="7" fill="#818cf8" opacity="0.6" />
      <circle cx="452" cy="404" r="12" fill="#f9a8d4" opacity="0.45" />
      <path d="M92 356l7 14 14 7-14 7-7 14-7-14-14-7 14-7 7-14Z" fill="#fbbf24" opacity="0.8" />
      <path d="M478 250l5 10 10 5-10 5-5 10-5-10-10-5 10-5 5-10Z" fill="#2dd4bf" opacity="0.7" />

      {/* ground shadow */}
      <ellipse cx="280" cy="448" rx="190" ry="18" fill="var(--hero-shadow)" />

      {/* ---------- main dashboard card ---------- */}
      <g className="hero-float">
        <rect x="86" y="74" width="388" height="330" rx="24" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.5" />

        {/* window bar */}
        <circle cx="116" cy="100" r="5" fill="#f87171" />
        <circle cx="136" cy="100" r="5" fill="#fbbf24" />
        <circle cx="156" cy="100" r="5" fill="#34d399" />
        <rect x="330" y="94" width="118" height="12" rx="6" fill="var(--surface-2)" />

        {/* video / lesson area */}
        <rect x="110" y="122" width="340" height="168" rx="16" fill="url(#heroIndigo)" />
        <circle cx="392" cy="152" r="34" fill="#ffffff" opacity="0.14" />
        <circle cx="136" cy="262" r="26" fill="#ffffff" opacity="0.12" />
        {/* open book glyph */}
        <path
          d="M238 176c14-9 30-9 42 0 12-9 28-9 42 0v52c-14-9-30-9-42 0-12-9-28-9-42 0v-52Z"
          fill="#ffffff"
          opacity="0.92"
        />
        <path d="M280 176v52" stroke="#4f46e5" strokeWidth="4" strokeLinecap="round" />
        {/* play button */}
        <circle cx="280" cy="238" r="24" fill="#ffffff" />
        <path d="M272 226l20 12-20 12v-24Z" fill="#4f46e5" />
        {/* progress track */}
        <rect x="134" y="272" width="292" height="7" rx="3.5" fill="#ffffff" opacity="0.35" />
        <rect x="134" y="272" width="176" height="7" rx="3.5" fill="#ffffff" />

        {/* lesson rows */}
        <rect x="110" y="310" width="44" height="44" rx="12" fill="url(#heroTeal)" />
        <path d="M124 324l14 8-14 8v-16Z" fill="#ffffff" />
        <rect x="168" y="318" width="168" height="11" rx="5.5" fill="var(--text-strong)" opacity="0.85" />
        <rect x="168" y="338" width="112" height="9" rx="4.5" fill="var(--text-muted)" opacity="0.55" />
        <rect x="392" y="322" width="58" height="22" rx="11" fill="var(--accent-soft)" />
        <rect x="406" y="330" width="30" height="7" rx="3.5" fill="var(--accent)" />

        <rect x="110" y="366" width="44" height="44" rx="12" fill="var(--surface-2)" />
        <path d="M122 380h20M122 390h20M122 400h12" stroke="var(--text-muted)" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="168" y="374" width="142" height="11" rx="5.5" fill="var(--text-strong)" opacity="0.7" />
        <rect x="168" y="394" width="92" height="9" rx="4.5" fill="var(--text-muted)" opacity="0.45" />
        <rect x="392" y="384" width="58" height="22" rx="11" fill="var(--surface-2)" />
        <rect x="406" y="392" width="30" height="7" rx="3.5" fill="var(--text-muted)" opacity="0.6" />
      </g>

      {/* ---------- floating: certificate ---------- */}
      <g className="hero-float-delayed">
        <rect x="356" y="28" width="176" height="72" rx="18" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.5" />
        <circle cx="392" cy="64" r="20" fill="url(#heroAmber)" />
        <path d="M383 64l7 7 13-14" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="424" y="50" width="86" height="10" rx="5" fill="var(--text-strong)" opacity="0.85" />
        <rect x="424" y="68" width="60" height="8" rx="4" fill="var(--text-muted)" opacity="0.55" />
      </g>

      {/* ---------- floating: weekly goal ring ---------- */}
      <g className="hero-float">
        <rect x="28" y="292" width="158" height="128" rx="20" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.5" />
        <circle cx="76" cy="342" r="27" stroke="var(--surface-2)" strokeWidth="9" />
        <path d="M76 315a27 27 0 1 1-19 46" stroke="url(#heroTeal)" strokeWidth="9" strokeLinecap="round" />
        <text x="76" y="348" textAnchor="middle" fontFamily="Poppins, sans-serif" fontSize="14" fontWeight="700" fill="var(--text-strong)">78%</text>
        <rect x="114" y="326" width="54" height="10" rx="5" fill="var(--text-strong)" opacity="0.85" />
        <rect x="114" y="344" width="38" height="8" rx="4" fill="var(--text-muted)" opacity="0.55" />
        <rect x="44" y="388" width="126" height="9" rx="4.5" fill="var(--surface-2)" />
        <rect x="44" y="388" width="88" height="9" rx="4.5" fill="url(#heroTeal)" />
      </g>

      {/* ---------- floating: live class ---------- */}
      <g className="hero-float-delayed">
        <rect x="330" y="404" width="202" height="70" rx="18" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.5" />
        <circle cx="362" cy="439" r="17" fill="url(#heroPink)" />
        <circle cx="392" cy="439" r="17" fill="url(#heroTeal)" stroke="var(--surface)" strokeWidth="3" />
        <circle cx="422" cy="439" r="17" fill="url(#heroIndigo)" stroke="var(--surface)" strokeWidth="3" />
        <rect x="452" y="426" width="62" height="10" rx="5" fill="var(--text-strong)" opacity="0.85" />
        <rect x="452" y="444" width="44" height="8" rx="4" fill="var(--text-muted)" opacity="0.55" />
        <circle cx="514" cy="420" r="5" fill="#f43f5e" />
      </g>

      {/* graduation cap */}
      <g className="hero-float">
        <circle cx="98" cy="212" r="34" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.5" />
        <path d="M98 196l24 10-24 10-24-10 24-10Z" fill="url(#heroTeal)" />
        <path d="M84 213v10c0 5 28 5 28 0v-10l-14 6-14-6Z" fill="#0f766e" />
        <path d="M122 206v12" stroke="#f59e0b" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="122" cy="222" r="3.5" fill="#f59e0b" />
      </g>
    </svg>
  );
};

export default HeroIllustration;
