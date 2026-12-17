import React from "react";

export type BalloonPalette =
  | "classic"
  | "sunset"
  | "sky"
  | "coral"
  | "amber"
  | "dusk";

const BALLOON_PALETTES: Record<
  BalloonPalette,
  { c1: string; c2: string; c3: string; c4: string; c5: string; basket: string }
> = {
  classic: {
    c1: "#FDE047",
    c2: "#F59E0B",
    c3: "#F97316",
    c4: "#EF4444",
    c5: "#991B1B",
    basket: "#B45309",
  },
  sunset: {
    c1: "#FEF08A",
    c2: "#FBBF24",
    c3: "#FB923C",
    c4: "#EA580C",
    c5: "#9A3412",
    basket: "#92400E",
  },
  sky: {
    c1: "#BAE6FD",
    c2: "#38BDF8",
    c3: "#2563EB",
    c4: "#F59E0B",
    c5: "#1D4ED8",
    basket: "#B45309",
  },
  coral: {
    c1: "#FED7AA",
    c2: "#FB7185",
    c3: "#E11D48",
    c4: "#F97316",
    c5: "#9F1239",
    basket: "#92400E",
  },
  amber: {
    c1: "#FEF9C3",
    c2: "#FACC15",
    c3: "#F59E0B",
    c4: "#D97706",
    c5: "#92400E",
    basket: "#78350F",
  },
  dusk: {
    c1: "#FDE68A",
    c2: "#F97316",
    c3: "#DC2626",
    c4: "#38BDF8",
    c5: "#1E40AF",
    basket: "#92400E",
  },
};

export function PixelLogoL({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 12 12"
      className={`pixel-art ${className}`}
      aria-hidden="true"
    >
      {/* Vertical stem of L */}
      <rect x="2" y="1" width="2" height="2" fill="#FACC15" />
      <rect x="4" y="1" width="1" height="2" fill="#F59E0B" />
      <rect x="2" y="3" width="2" height="2" fill="#F59E0B" />
      <rect x="4" y="3" width="1" height="2" fill="#F97316" />
      <rect x="2" y="5" width="2" height="2" fill="#F97316" />
      <rect x="4" y="5" width="1" height="2" fill="#EA580C" />
      <rect x="2" y="7" width="3" height="2" fill="#EA580C" />
      {/* Bottom bar of L */}
      <rect x="2" y="9" width="2" height="2" fill="#DC2626" />
      <rect x="4" y="9" width="3" height="2" fill="#EA580C" />
      <rect x="7" y="9" width="2" height="2" fill="#F97316" />
      <rect x="9" y="8" width="1" height="3" fill="#FBBF24" />
      <rect x="10" y="9" width="1" height="2" fill="#FDE047" />
    </svg>
  );
}

export function PixelFlag({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 14 14"
      className={`pixel-art text-[#171717] dark:text-[#F5F0E6] ${className}`}
      aria-hidden="true"
    >
      {/* Flagpole */}
      <rect x="2" y="1" width="1" height="12" fill="currentColor" />
      <rect x="1" y="12" width="3" height="1" fill="currentColor" />
      {/* Pennant */}
      <rect x="3" y="2" width="3" height="1" fill="#EA580C" />
      <rect x="3" y="3" width="6" height="1" fill="#F97316" />
      <rect x="3" y="4" width="8" height="1" fill="#F59E0B" />
      <rect x="3" y="5" width="6" height="1" fill="#F97316" />
      <rect x="3" y="6" width="3" height="1" fill="#DC2626" />
    </svg>
  );
}

export function PixelHotAirBalloon({
  className = "w-20 h-24",
  palette = "classic",
}: {
  className?: string;
  palette?: BalloonPalette;
}) {
  const p = BALLOON_PALETTES[palette];
  return (
    <svg
      viewBox="0 0 16 20"
      className={`pixel-art ${className}`}
      aria-hidden="true"
    >
      {/* Top crown */}
      <rect x="6" y="0" width="4" height="1" fill={p.c2} />
      <rect x="4" y="1" width="2" height="1" fill={p.c1} />
      <rect x="6" y="1" width="4" height="1" fill={p.c3} />
      <rect x="10" y="1" width="2" height="1" fill={p.c4} />

      {/* Upper dome */}
      <rect x="3" y="2" width="2" height="2" fill={p.c1} />
      <rect x="5" y="2" width="2" height="2" fill={p.c2} />
      <rect x="7" y="2" width="2" height="2" fill={p.c3} />
      <rect x="9" y="2" width="2" height="2" fill={p.c4} />
      <rect x="11" y="2" width="2" height="2" fill={p.c5} />

      {/* Wide body */}
      <rect x="2" y="4" width="2" height="4" fill={p.c1} />
      <rect x="4" y="4" width="2" height="4" fill={p.c2} />
      <rect x="6" y="4" width="3" height="4" fill={p.c3} />
      <rect x="9" y="4" width="3" height="4" fill={p.c4} />
      <rect x="12" y="4" width="2" height="4" fill={p.c5} />

      {/* Taper */}
      <rect x="3" y="8" width="2" height="2" fill={p.c2} />
      <rect x="5" y="8" width="2" height="2" fill={p.c3} />
      <rect x="7" y="8" width="2" height="2" fill={p.c4} />
      <rect x="9" y="8" width="2" height="2" fill={p.c5} />
      <rect x="11" y="8" width="2" height="2" fill={p.c5} />

      {/* Lower cone */}
      <rect x="4" y="10" width="2" height="2" fill={p.c3} />
      <rect x="6" y="10" width="4" height="2" fill={p.c4} />
      <rect x="10" y="10" width="2" height="2" fill={p.c5} />

      {/* Skirt / Burner rim */}
      <rect x="6" y="12" width="4" height="1" className="fill-[#1C1917] dark:fill-[#F5F0E6]" />
      <rect x="7" y="13" width="2" height="1" fill="#FACC15" />

      {/* Ropes */}
      <rect x="6" y="13" width="1" height="2" className="fill-[#292524] dark:fill-[#D6CEC2]" />
      <rect x="9" y="13" width="1" height="2" className="fill-[#292524] dark:fill-[#D6CEC2]" />

      {/* Basket */}
      <rect x="6" y="15" width="4" height="3" fill={p.basket} />
      <rect x="7" y="15" width="2" height="2" fill="#F59E0B" />
      <rect x="6" y="18" width="4" height="1" className="fill-[#1C1917] dark:fill-[#78350F]" />
    </svg>
  );
}

/**
 * Decorative 6-balloon floating pixel sky + orbital arc, shared across Home and all 4 tool pages.
 */
export function FloatingBalloonsSky({
  variant = "hero",
}: {
  variant?: "hero" | "banner";
}) {
  if (variant === "hero") {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden select-none" aria-hidden="true">
        {/* Sweeping Orbital Curve + Pixel Marker */}
        <svg
          viewBox="0 0 1200 440"
          fill="none"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full"
        >
          <path
            d="M -60 390 Q 680 350 1240 10"
            className="stroke-[#E7DFD2] dark:stroke-[#2D2721]"
            strokeWidth="1.5"
          />
          <rect
            x="896"
            y="180"
            width="8"
            height="8"
            className="fill-[#171717] dark:fill-[#F5F0E6]"
          />
          {/* Subtle night pixel stars visible in dark mode */}
          <rect x="180" y="64" width="3" height="3" className="fill-transparent dark:fill-[#FACC15]/45" />
          <rect x="490" y="42" width="4" height="4" className="fill-transparent dark:fill-[#F5F0E6]/30" />
          <rect x="740" y="92" width="3" height="3" className="fill-transparent dark:fill-[#FBBF24]/40" />
          <rect x="1060" y="250" width="3" height="3" className="fill-transparent dark:fill-[#F5F0E6]/25" />
        </svg>

        {/* 1. Primary Hero Balloon (top-right, prominent) */}
        <div
          className="absolute right-4 sm:right-10 md:right-14 top-3 sm:top-6 animate-balloon-a"
          style={{ animationDelay: "0s" }}
        >
          <PixelHotAirBalloon
            palette="classic"
            className="w-12 h-15 sm:w-18 sm:h-22 md:w-20 md:h-24"
          />
        </div>

        {/* 2. Sky-blue Balloon (upper mid-right) */}
        <div
          className="absolute right-[24%] sm:right-[22%] top-6 sm:top-10 animate-balloon-b opacity-90"
          style={{ animationDelay: "-1.8s" }}
        >
          <PixelHotAirBalloon
            palette="sky"
            className="w-8 h-10 sm:w-11 sm:h-14"
          />
        </div>

        {/* 3. Sunset Balloon (mid-right lower arc) */}
        <div
          className="hidden sm:block absolute right-[12%] bottom-16 md:bottom-20 animate-balloon-c opacity-90"
          style={{ animationDelay: "-3.1s" }}
        >
          <PixelHotAirBalloon
            palette="sunset"
            className="w-10 h-12 md:w-12 md:h-15"
          />
        </div>

        {/* 4. Coral Balloon (center-right distant) */}
        <div
          className="hidden md:block absolute right-[34%] top-20 animate-balloon-a opacity-80"
          style={{ animationDelay: "-4.2s" }}
        >
          <PixelHotAirBalloon palette="coral" className="w-8 h-10" />
        </div>

        {/* 5. Amber Miniature Balloon (upper-left sky) */}
        <div
          className="absolute left-[46%] sm:left-[38%] top-3 sm:top-5 animate-balloon-b opacity-75"
          style={{ animationDelay: "-2.5s" }}
        >
          <PixelHotAirBalloon
            palette="amber"
            className="w-6 h-8 sm:w-8 sm:h-10"
          />
        </div>

        {/* 6. Dusk Balloon (far right horizon) */}
        <div
          className="hidden lg:block absolute right-4 bottom-8 animate-balloon-c opacity-85"
          style={{ animationDelay: "-1.2s" }}
        >
          <PixelHotAirBalloon palette="dusk" className="w-9 h-11" />
        </div>
      </div>
    );
  }

  /* Compact Sky Banner backdrop for all 4 tool pages with 6 floating balloons */
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden select-none" aria-hidden="true">
      <svg
        viewBox="0 0 1200 220"
        fill="none"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full"
      >
        <path
          d="M -40 195 Q 640 170 1240 15"
          className="stroke-[#E7DFD2] dark:stroke-[#2D2721]"
          strokeWidth="1.5"
        />
        <rect
          x="930"
          y="80"
          width="6"
          height="6"
          className="fill-[#171717] dark:fill-[#F5F0E6]"
        />
        <rect x="240" y="28" width="3" height="3" className="fill-transparent dark:fill-[#FACC15]/45" />
        <rect x="640" y="22" width="3" height="3" className="fill-transparent dark:fill-[#F5F0E6]/35" />
        <rect x="810" y="54" width="3" height="3" className="fill-transparent dark:fill-[#FBBF24]/40" />
      </svg>

      {/* 6 Floating Pixel Balloons across the tool header sky */}
      <div
        className="absolute right-4 sm:right-10 top-3 animate-balloon-a"
        style={{ animationDelay: "0s" }}
      >
        <PixelHotAirBalloon
          palette="classic"
          className="w-10 h-13 sm:w-14 sm:h-17"
        />
      </div>

      <div
        className="absolute right-20 sm:right-[16%] top-6 sm:top-5 animate-balloon-b opacity-90"
        style={{ animationDelay: "-1.5s" }}
      >
        <PixelHotAirBalloon
          palette="sky"
          className="w-7 h-9 sm:w-10 sm:h-12"
        />
      </div>

      <div
        className="hidden sm:block absolute right-[28%] top-2 animate-balloon-c opacity-85"
        style={{ animationDelay: "-3.4s" }}
      >
        <PixelHotAirBalloon palette="sunset" className="w-8 h-10" />
      </div>

      <div
        className="hidden md:block absolute right-[39%] bottom-3 animate-balloon-a opacity-80"
        style={{ animationDelay: "-2.1s" }}
      >
        <PixelHotAirBalloon palette="coral" className="w-7 h-9" />
      </div>

      <div
        className="hidden lg:block absolute right-[50%] top-4 animate-balloon-b opacity-75"
        style={{ animationDelay: "-4.5s" }}
      >
        <PixelHotAirBalloon palette="amber" className="w-6 h-8" />
      </div>

      <div
        className="hidden sm:block absolute right-3 bottom-2 animate-balloon-c opacity-85"
        style={{ animationDelay: "-0.9s" }}
      >
        <PixelHotAirBalloon palette="dusk" className="w-7 h-9" />
      </div>
    </div>
  );
}

export function PixelCatTerrain({
  className = "w-56 h-20",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 24"
      className={`pixel-art ${className}`}
      aria-hidden="true"
    >
      {/* Subtle dark-mode halo/outline behind black cat so it pops cleanly on dark obsidian */}
      <rect x="9" y="2" width="3" height="3" className="fill-transparent dark:fill-[#3B332A]" />
      <rect x="13" y="2" width="3" height="3" className="fill-transparent dark:fill-[#3B332A]" />
      <rect x="9" y="4" width="8" height="11" className="fill-transparent dark:fill-[#3B332A]" />
      <rect x="6" y="6" width="3" height="7" className="fill-transparent dark:fill-[#3B332A]" />

      {/* Black Cat */}
      <rect x="10" y="3" width="1" height="2" fill="#171717" />
      <rect x="14" y="3" width="1" height="2" fill="#171717" />
      <rect x="10" y="5" width="6" height="4" fill="#171717" />
      <rect x="16" y="6" width="1" height="2" fill="#171717" />
      <rect x="12" y="6" width="1" height="1" fill="#FACC15" />
      <rect x="14" y="6" width="1" height="1" fill="#FACC15" />
      <rect x="10" y="9" width="7" height="5" fill="#171717" />
      <rect x="9" y="10" width="1" height="4" fill="#171717" />
      <rect x="10" y="14" width="2" height="1" fill="#171717" />
      <rect x="14" y="14" width="3" height="1" fill="#171717" />
      <rect x="8" y="12" width="1" height="2" fill="#171717" />
      <rect x="7" y="9" width="1" height="3" fill="#171717" />
      <rect x="6" y="7" width="1" height="3" fill="#171717" />
      <rect x="7" y="6" width="1" height="1" fill="#171717" />

      {/* Warm Pixel Terrain Blocks */}
      <rect x="0" y="15" width="18" height="3" fill="#FBBF24" />
      <rect x="0" y="18" width="24" height="6" fill="#F59E0B" />
      <rect x="18" y="16" width="10" height="2" fill="#F59E0B" />
      <rect x="24" y="18" width="14" height="6" fill="#F97316" />
      <rect x="28" y="17" width="10" height="1" fill="#FB923C" />
      <rect x="38" y="20" width="14" height="4" fill="#EF4444" />
      <rect x="38" y="19" width="8" height="1" fill="#F97316" />
    </svg>
  );
}

export function PixelCastleTerrain({
  className = "w-full h-20 sm:h-24 md:h-28",
}: {
  className?: string;
}) {
  return (
    <div
      className={`flex items-end justify-between gap-4 w-full max-w-[1280px] mx-auto ${className}`}
      aria-hidden="true"
    >
      {/* Left stepped orange/yellow pixel terrain */}
      <svg viewBox="0 0 60 22" className="pixel-art w-28 sm:w-48 md:w-56 h-auto shrink-0">
        <rect x="0" y="10" width="16" height="4" fill="#FBBF24" />
        <rect x="0" y="14" width="28" height="8" fill="#F59E0B" />
        <rect x="16" y="12" width="12" height="2" fill="#FBBF24" />
        <rect x="28" y="14" width="12" height="8" fill="#F97316" />
        <rect x="40" y="17" width="10" height="5" fill="#EF4444" />
        <rect x="40" y="16" width="6" height="1" fill="#F97316" />
      </svg>

      {/* Right pixel cottage + blue castle turret */}
      <svg viewBox="0 0 72 34" className="pixel-art w-32 sm:w-52 md:w-64 h-auto shrink-0">
        {/* Left warm terracotta/amber cottage */}
        <rect x="6" y="18" width="3" height="2" fill="#DC2626" />
        <rect x="5" y="20" width="5" height="2" fill="#EA580C" />
        <rect x="4" y="22" width="18" height="12" fill="#EF4444" />
        <rect x="10" y="20" width="12" height="2" fill="#F97316" />
        <rect x="14" y="24" width="8" height="10" fill="#F59E0B" />
        <rect x="15" y="21" width="6" height="3" fill="#FBBF24" />
        <rect x="7" y="26" width="3" height="4" fill="#7F1D1D" />
        <rect x="16" y="25" width="3" height="3" fill="#FEF08A" />
        <rect x="22" y="26" width="8" height="8" fill="#F97316" />
        <rect x="24" y="28" width="2" height="2" fill="#7C2D12" />
        <rect x="27" y="28" width="2" height="2" fill="#7C2D12" />

        {/* Tall Blue Castle Tower */}
        <rect x="46" y="1" width="1" height="8" className="fill-[#171717] dark:fill-[#F5F0E6]" />
        <rect x="47" y="2" width="4" height="1" fill="#DC2626" />
        <rect x="47" y="3" width="6" height="1" fill="#EA580C" />
        <rect x="47" y="4" width="4" height="1" fill="#F97316" />

        <rect x="38" y="9" width="3" height="3" fill="#2563EB" />
        <rect x="44" y="9" width="4" height="3" fill="#3B82F6" />
        <rect x="51" y="9" width="3" height="3" fill="#1D4ED8" />

        <rect x="38" y="12" width="16" height="9" fill="#38BDF8" />
        <rect x="50" y="12" width="4" height="9" fill="#2563EB" />
        <rect x="38" y="12" width="3" height="9" fill="#60A5FA" />
        <rect x="44" y="14" width="4" height="5" fill="#1E3A8A" />
        <rect x="45" y="15" width="2" height="3" fill="#BAE6FD" />

        <rect x="32" y="21" width="28" height="13" fill="#60A5FA" />
        <rect x="32" y="21" width="28" height="2" fill="#93C5FD" />
        <rect x="54" y="21" width="6" height="13" fill="#2563EB" />
        <rect x="32" y="19" width="3" height="2" fill="#3B82F6" />
        <rect x="57" y="19" width="3" height="2" fill="#1D4ED8" />

        <rect x="36" y="26" width="5" height="8" fill="#E0F2FE" />
        <rect x="37" y="27" width="3" height="7" fill="#1E3A8A" />
        <rect x="45" y="26" width="4" height="4" fill="#1E3A8A" />
        <rect x="51" y="26" width="4" height="4" fill="#1E3A8A" />
      </svg>
    </div>
  );
}

export function PixelFourPointStar({
  className = "w-7 h-7",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={`pixel-art animate-star-twinkle ${className}`}
      aria-hidden="true"
    >
      <path
        d="M8 0 L9.8 6.2 L16 8 L9.8 9.8 L8 16 L6.2 9.8 L0 8 L6.2 6.2 Z"
        fill="#FBBF24"
      />
      <path
        d="M8 3 L9 7 L13 8 L9 9 L8 13 L7 9 L3 8 L7 7 Z"
        fill="#F59E0B"
      />
    </svg>
  );
}

export function TranslatorCardIcon() {
  return (
    <div className="relative w-14 h-14 flex items-center justify-center shrink-0" aria-hidden="true">
      <span className="font-display font-bold text-[34px] leading-none text-[#171717] dark:text-[#F5F0E6] -translate-x-2 -translate-y-1.5 select-none">
        文
      </span>
      <span className="font-display font-extrabold text-[34px] leading-none text-[#F59E0B] translate-x-2 translate-y-2 select-none">
        A
      </span>
    </div>
  );
}

export function GrammarCardIcon() {
  return (
    <div className="relative w-14 h-14 flex items-center justify-center shrink-0" aria-hidden="true">
      <svg viewBox="0 0 48 48" className="w-13 h-13">
        <rect
          x="7"
          y="5"
          width="24"
          height="32"
          rx="3"
          className="fill-white dark:fill-[#221E1A] stroke-[#171717] dark:stroke-[#F5F0E6]"
          strokeWidth="2.4"
        />
        <line x1="13" y1="13" x2="25" y2="13" className="stroke-[#171717] dark:stroke-[#F5F0E6]" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="13" y1="20" x2="25" y2="20" className="stroke-[#171717] dark:stroke-[#F5F0E6]" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="13" y1="27" x2="20" y2="27" className="stroke-[#171717] dark:stroke-[#F5F0E6]" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="33" cy="31" r="10" fill="#F59E0B" />
        <path
          d="M28.5 31.2 L31.5 34.2 L37.8 27.8"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export function RewriteCardIcon() {
  return (
    <div className="relative w-14 h-14 flex items-center justify-center shrink-0" aria-hidden="true">
      <svg viewBox="0 0 48 48" className="w-13 h-13">
        {/* Crisp document/text lines being rewritten */}
        <line
          x1="8"
          y1="14"
          x2="22"
          y2="14"
          className="stroke-[#171717] dark:stroke-[#F5F0E6]"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <line
          x1="8"
          y1="22"
          x2="18"
          y2="22"
          className="stroke-[#171717] dark:stroke-[#F5F0E6]"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <line
          x1="8"
          y1="30"
          x2="26"
          y2="30"
          stroke="#F59E0B"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <line
          x1="8"
          y1="38"
          x2="34"
          y2="38"
          className="stroke-[#171717] dark:stroke-[#F5F0E6]"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        {/* Amber Editing Pen tilted over the text */}
        <path
          d="M34.5 7.5 L40.5 13.5 L24.5 29.5 L17.5 30.5 L18.5 23.5 Z"
          fill="#F59E0B"
          className="stroke-[#171717] dark:stroke-[#141210]"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <line
          x1="31"
          y1="11"
          x2="37"
          y2="17"
          className="stroke-[#171717] dark:stroke-[#141210]"
          strokeWidth="2"
        />
      </svg>
    </div>
  );
}

export function TransliterationCardIcon() {
  return (
    <div className="relative w-14 h-14 flex flex-col items-center justify-center shrink-0" aria-hidden="true">
      <span className="font-display font-bold text-[34px] leading-none tracking-tight text-[#171717] dark:text-[#F5F0E6] select-none">
        Aa
      </span>
      <div className="mt-1.5 flex w-10 h-1.5 overflow-hidden rounded-[1px]">
        <span className="flex-1 bg-[#EF4444]" />
        <span className="flex-1 bg-[#F97316]" />
        <span className="flex-1 bg-[#FACC15]" />
      </div>
    </div>
  );
}
