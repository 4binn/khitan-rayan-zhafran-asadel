"use client";

import type { ReactNode } from "react";

/** Horizontal gold divider with diamond star */
export function GoldDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`}>
      <div className="h-px flex-1 max-w-[90px] bg-gradient-to-r from-transparent to-accent/70" />
      <svg width="14" height="14" viewBox="0 0 20 20" fill="none" className="text-accent shrink-0">
        <path
          d="M10 0L12.5 7.5L20 10L12.5 12.5L10 20L7.5 12.5L0 10L7.5 7.5L10 0Z"
          fill="currentColor"
          opacity="0.85"
        />
      </svg>
      <div className="h-px flex-1 max-w-[90px] bg-gradient-to-l from-transparent to-accent/70" />
    </div>
  );
}

/** Section header divider with centered gold icon (── [icon] ──) */
export function SectionIconDivider({
  icon,
  dark = false,
  className = "",
}: {
  icon: "mosque" | "camera" | "mail" | "gift";
  dark?: boolean;
  className?: string;
}) {
  const lineColor = dark ? "from-transparent to-accent/45" : "from-transparent to-accent-dark/40";
  const lineColorR = dark ? "from-transparent to-accent/45" : "from-transparent to-accent-dark/40";
  const iconColor = dark ? "text-accent" : "text-accent-dark";

  return (
    <div className={`flex items-center justify-center gap-3 ${className}`}>
      <div className={`h-px flex-1 max-w-[110px] bg-gradient-to-r ${lineColor}`} />
      <span className={`${iconColor} flex items-center justify-center`}>
        {icon === "mosque" && (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" opacity="0.9">
            <path d="M12 2L13.2 4.5C15.8 5.6 17.5 8 17.5 10.8V12H19V20H21V22H3V20H5V12H6.5V10.8C6.5 8 8.2 5.6 10.8 4.5L12 2ZM9 14V20H11V16C11 15.4 11.4 15 12 15C12.6 15 13 15.4 13 16V20H15V14H9Z" />
          </svg>
        )}
        {icon === "camera" && (
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
            <circle cx="12" cy="13" r="4" />
          </svg>
        )}
        {icon === "mail" && (
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <rect x="2" y="4" width="20" height="16" rx="2" />
            <path d="M22 7l-10 7L2 7" />
          </svg>
        )}
        {icon === "gift" && (
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <polyline points="20 12 20 22 4 22 4 12" />
            <rect x="2" y="7" width="20" height="5" />
            <line x1="12" y1="22" x2="12" y2="7" />
            <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" />
            <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
          </svg>
        )}
      </span>
      <div className={`h-px flex-1 max-w-[110px] bg-gradient-to-l ${lineColorR}`} />
    </div>
  );
}

/** Circular Arabic Bismillah calligraphy emblem flanked by lines */
export function BismillahEmblem({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`}>
      <div className="h-px flex-1 max-w-[120px] bg-gradient-to-r from-transparent via-accent-dark/40 to-accent-dark/60" />
      <div className="w-16 h-16 rounded-full border border-accent-dark/45 bg-cream/80 flex items-center justify-center shadow-sm relative">
        <div className="absolute inset-1 rounded-full border border-accent-dark/25" />
        <span className="text-accent-dark text-[11px] font-serif leading-tight text-center px-1" dir="rtl">
          بِسْمِ اللّٰهِ
          <br />
          الرَّحْمٰنِ الرَّحِيْمِ
        </span>
      </div>
      <div className="h-px flex-1 max-w-[120px] bg-gradient-to-l from-transparent via-accent-dark/40 to-accent-dark/60" />
    </div>
  );
}

/** Ornate Javanese/Moorish gold-bordered portrait frame */
export function OrnatePortraitFrame({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`relative p-2.5 ${className}`}>
      {/* Outer ornate gold frame SVG */}
      <svg
        viewBox="0 0 280 340"
        fill="none"
        className="absolute inset-0 w-full h-full pointer-events-none z-20"
        preserveAspectRatio="none"
      >
        <path
          d="M14 42 C14 26 26 16 42 16 L84 16 C100 16 116 4 140 4 C164 4 180 16 196 16 L238 16 C254 16 266 26 266 42 L266 298 C266 314 254 326 238 326 L42 326 C26 326 14 314 14 298 Z"
          stroke="#B08A4A"
          strokeWidth="3.5"
        />
        <path
          d="M21 47 C21 33 32 23 47 23 L87 23 C103 23 118 11 140 11 C162 11 177 23 193 23 L233 23 C248 23 259 33 259 47 L259 293 C259 307 248 319 233 319 L47 319 C32 319 21 307 21 293 Z"
          stroke="#E9D5B5"
          strokeWidth="1.2"
          opacity="0.85"
        />
      </svg>
      <div className="relative z-10 w-full h-full overflow-hidden rounded-[22px] bg-primary-dark">
        {children}
      </div>
    </div>
  );
}

/** Delicate white/cream & gold floral cluster for frame corners */
export function FloralCluster({
  className = "",
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 120 100"
      fill="none"
      className={`pointer-events-none ${className}`}
      style={{ transform: flip ? "scaleX(-1)" : undefined }}
    >
      {/* Gold leaves */}
      <path d="M18 82 Q35 55 62 48 Q45 70 18 82Z" fill="#9c7930" opacity="0.75" />
      <path d="M28 88 Q55 72 82 76 Q58 92 28 88Z" fill="#b48f3e" opacity="0.65" />
      <path d="M12 72 Q10 42 32 28 Q26 54 12 72Z" fill="#8c6a24" opacity="0.7" />
      {/* Cream flower 1 */}
      <g transform="translate(36, 56)">
        <circle cx="0" cy="-10" r="8" fill="#f7f1e3" />
        <circle cx="10" cy="-3" r="8" fill="#efe4cc" />
        <circle cx="6" cy="9" r="8" fill="#f7f1e3" />
        <circle cx="-6" cy="9" r="8" fill="#efe4cc" />
        <circle cx="-10" cy="-3" r="8" fill="#f7f1e3" />
        <circle cx="0" cy="0" r="5" fill="#c9a24d" />
      </g>
      {/* Cream flower 2 (smaller) */}
      <g transform="translate(64, 72) scale(0.72)">
        <circle cx="0" cy="-10" r="8" fill="#faf5ea" />
        <circle cx="10" cy="-3" r="8" fill="#efe4cc" />
        <circle cx="6" cy="9" r="8" fill="#faf5ea" />
        <circle cx="-6" cy="9" r="8" fill="#efe4cc" />
        <circle cx="-10" cy="-3" r="8" fill="#faf5ea" />
        <circle cx="0" cy="0" r="5" fill="#c9a24d" />
      </g>
      {/* Cream flower 3 (bud) */}
      <g transform="translate(22, 34) scale(0.55)">
        <circle cx="0" cy="-9" r="7" fill="#f7f1e3" />
        <circle cx="8" cy="4" r="7" fill="#efe4cc" />
        <circle cx="-8" cy="4" r="7" fill="#f7f1e3" />
        <circle cx="0" cy="0" r="4" fill="#c9a24d" />
      </g>
    </svg>
  );
}

/** Subtle damask corner ornament on cream parchment sections */
export function CornerDamask({
  className = "",
  position = "top-left",
}: {
  className?: string;
  position?: "top-left" | "top-right" | "bottom-left" | "bottom-right";
}) {
  const transforms: Record<string, string> = {
    "top-left": "",
    "top-right": "scaleX(-1)",
    "bottom-left": "scaleY(-1)",
    "bottom-right": "scale(-1, -1)",
  };
  const posClasses: Record<string, string> = {
    "top-left": "top-0 left-0",
    "top-right": "top-0 right-0",
    "bottom-left": "bottom-0 left-0",
    "bottom-right": "bottom-0 right-0",
  };

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      className={`absolute w-24 h-24 md:w-32 md:h-32 pointer-events-none opacity-45 ${posClasses[position]} ${className}`}
      style={{ transform: transforms[position] }}
    >
      <path d="M0 0 L90 0 C60 10 45 25 35 45 C25 65 10 75 0 95 Z" fill="#c9a24d" opacity="0.14" />
      <path d="M0 20 Q35 20 55 0" stroke="#9c7930" strokeWidth="1" opacity="0.55" />
      <path d="M0 42 Q45 38 72 0" stroke="#9c7930" strokeWidth="0.7" opacity="0.4" />
      <circle cx="24" cy="24" r="7" fill="#f7f1e3" stroke="#9c7930" strokeWidth="0.8" opacity="0.7" />
      <circle cx="24" cy="24" r="2.5" fill="#c9a24d" />
      <circle cx="46" cy="12" r="4" fill="#f7f1e3" stroke="#9c7930" strokeWidth="0.6" opacity="0.6" />
      <circle cx="12" cy="48" r="4" fill="#f7f1e3" stroke="#9c7930" strokeWidth="0.6" opacity="0.6" />
    </svg>
  );
}

/** Scalloped/arched gold-bordered transition between Cream and Maroon bands */
export function ScallopedTransition({
  direction = "to-maroon",
}: {
  direction?: "to-maroon" | "to-cream";
}) {
  const topFill = direction === "to-maroon" ? "#F4E8D3" : "#5B1724";
  const bottomFill = direction === "to-maroon" ? "#5B1724" : "#F4E8D3";

  return (
    <div className="relative w-full overflow-hidden leading-none" style={{ backgroundColor: bottomFill }}>
      <svg
        viewBox="0 0 1200 44"
        preserveAspectRatio="none"
        className="w-full h-7 md:h-9 block"
      >
        <path
          d="M0,0 L1200,0 L1200,14 C1080,14 1020,28 900,28 C780,28 720,10 600,10 C480,10 420,28 300,28 C180,28 120,14 0,14 Z"
          fill={topFill}
        />
        <path
          d="M0,14 C120,14 180,28 300,28 C420,28 480,10 600,10 C720,10 780,28 900,28 C1020,28 1080,14 1200,14"
          fill="none"
          stroke="#B08A4A"
          strokeWidth="2.5"
        />
        <path
          d="M0,19 C120,19 180,33 300,33 C420,33 480,15 600,15 C720,15 780,33 900,33 C1020,33 1080,19 1200,19"
          fill="none"
          stroke="#E9D5B5"
          strokeWidth="0.9"
          opacity="0.65"
        />
      </svg>
    </div>
  );
}

/** Mosque skyline silhouette transitioning from Cream into the Closing Maroon section */
export function MosqueSkylineTransition() {
  return (
    <div className="relative w-full overflow-hidden leading-none bg-parchment">
      <svg
        viewBox="0 0 1200 110"
        preserveAspectRatio="none"
        className="w-full h-16 md:h-24 block"
      >
        {/* Soft distant mosque domes in antique gold */}
        <path
          d="M0,95 L80,95 L80,68 L95,50 L110,68 L110,95 L180,95 L180,76 C180,60 220,60 220,76 L220,95 L340,95 L340,72 L355,44 L370,72 L370,95 L460,95 L460,70 C460,46 530,36 560,22 C578,13 590,6 600,2 C610,6 622,13 640,22 C670,36 740,46 740,70 L740,95 L830,95 L830,72 L845,44 L860,72 L860,95 L980,95 L980,76 C980,60 1020,60 1020,76 L1020,95 L1090,95 L1090,68 L1105,50 L1120,68 L1120,95 L1200,95 L1200,110 L0,110 Z"
          fill="#B08A4A"
          opacity="0.24"
        />
        {/* Burgundy foreground border */}
        <path
          d="M0,96 Q300,82 600,90 Q900,98 1200,86 L1200,110 L0,110 Z"
          fill="#5B1724"
        />
        <path
          d="M0,96 Q300,82 600,90 Q900,98 1200,86"
          fill="none"
          stroke="#B08A4A"
          strokeWidth="2.5"
        />
      </svg>
    </div>
  );
}

export function IslamicArch({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 140"
      fill="none"
      className={`text-accent ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M15 140 L15 65 Q15 20 100 5 Q185 20 185 65 L185 140"
        stroke="currentColor"
        strokeWidth="1.2"
        opacity="0.65"
      />
      <path
        d="M30 140 L30 70 Q30 30 100 15 Q170 30 170 70 L170 140"
        stroke="currentColor"
        strokeWidth="0.8"
        opacity="0.45"
      />
      <path d="M100 2 L103 8 L100 14 L97 8Z" fill="currentColor" opacity="0.6" />
    </svg>
  );
}

export function StarDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-2 ${className}`}>
      <span className="text-accent/50 text-xs">✦</span>
      <div className="h-px w-8 bg-accent/35" />
      <span className="text-accent text-sm">✦</span>
      <div className="h-px w-8 bg-accent/35" />
      <span className="text-accent/50 text-xs">✦</span>
    </div>
  );
}
