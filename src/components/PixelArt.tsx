import React from "react";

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
      className={`pixel-art ${className}`}
      aria-hidden="true"
    >
      {/* Flagpole */}
      <rect x="2" y="1" width="1" height="12" fill="#171717" />
      <rect x="1" y="12" width="3" height="1" fill="#171717" />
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
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 16 20"
      className={`pixel-art ${className}`}
      aria-hidden="true"
    >
      {/* Top crown */}
      <rect x="6" y="0" width="4" height="1" fill="#F59E0B" />
      <rect x="4" y="1" width="2" height="1" fill="#FACC15" />
      <rect x="6" y="1" width="4" height="1" fill="#F97316" />
      <rect x="10" y="1" width="2" height="1" fill="#DC2626" />

      {/* Upper dome */}
      <rect x="3" y="2" width="2" height="2" fill="#FDE047" />
      <rect x="5" y="2" width="2" height="2" fill="#F59E0B" />
      <rect x="7" y="2" width="2" height="2" fill="#F97316" />
      <rect x="9" y="2" width="2" height="2" fill="#EF4444" />
      <rect x="11" y="2" width="2" height="2" fill="#B91C1C" />

      {/* Wide body */}
      <rect x="2" y="4" width="2" height="4" fill="#FACC15" />
      <rect x="4" y="4" width="2" height="4" fill="#F59E0B" />
      <rect x="6" y="4" width="3" height="4" fill="#EA580C" />
      <rect x="9" y="4" width="3" height="4" fill="#DC2626" />
      <rect x="12" y="4" width="2" height="4" fill="#991B1B" />

      {/* Taper */}
      <rect x="3" y="8" width="2" height="2" fill="#F59E0B" />
      <rect x="5" y="8" width="2" height="2" fill="#EA580C" />
      <rect x="7" y="8" width="2" height="2" fill="#DC2626" />
      <rect x="9" y="8" width="2" height="2" fill="#B91C1C" />
      <rect x="11" y="8" width="2" height="2" fill="#7F1D1D" />

      {/* Lower cone */}
      <rect x="4" y="10" width="2" height="2" fill="#EA580C" />
      <rect x="6" y="10" width="4" height="2" fill="#DC2626" />
      <rect x="10" y="10" width="2" height="2" fill="#991B1B" />

      {/* Skirt / Burner rim */}
      <rect x="6" y="12" width="4" height="1" fill="#1C1917" />
      <rect x="7" y="13" width="2" height="1" fill="#FACC15" />

      {/* Ropes */}
      <rect x="6" y="13" width="1" height="2" fill="#292524" />
      <rect x="9" y="13" width="1" height="2" fill="#292524" />

      {/* Basket */}
      <rect x="6" y="15" width="4" height="3" fill="#B45309" />
      <rect x="7" y="15" width="2" height="2" fill="#F59E0B" />
      <rect x="6" y="18" width="4" height="1" fill="#1C1917" />
    </svg>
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
      {/* Black Cat */}
      {/* Ears */}
      <rect x="10" y="3" width="1" height="2" fill="#171717" />
      <rect x="14" y="3" width="1" height="2" fill="#171717" />
      {/* Head */}
      <rect x="10" y="5" width="6" height="4" fill="#171717" />
      <rect x="16" y="6" width="1" height="2" fill="#171717" />
      {/* Eyes */}
      <rect x="12" y="6" width="1" height="1" fill="#FACC15" />
      <rect x="14" y="6" width="1" height="1" fill="#FACC15" />
      {/* Body */}
      <rect x="10" y="9" width="7" height="5" fill="#171717" />
      <rect x="9" y="10" width="1" height="4" fill="#171717" />
      {/* Paws */}
      <rect x="10" y="14" width="2" height="1" fill="#171717" />
      <rect x="14" y="14" width="3" height="1" fill="#171717" />
      {/* Raised Tail */}
      <rect x="8" y="12" width="1" height="2" fill="#171717" />
      <rect x="7" y="9" width="1" height="3" fill="#171717" />
      <rect x="6" y="7" width="1" height="3" fill="#171717" />
      <rect x="7" y="6" width="1" height="1" fill="#171717" />

      {/* Warm Pixel Terrain Blocks */}
      {/* Left yellow platform under cat */}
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
    <div className={`flex items-end justify-between gap-4 w-full max-w-[1280px] mx-auto ${className}`} aria-hidden="true">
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
        {/* Cottage windows & door */}
        <rect x="7" y="26" width="3" height="4" fill="#7F1D1D" />
        <rect x="16" y="25" width="3" height="3" fill="#FEF08A" />
        <rect x="22" y="26" width="8" height="8" fill="#F97316" />
        <rect x="24" y="28" width="2" height="2" fill="#7C2D12" />
        <rect x="27" y="28" width="2" height="2" fill="#7C2D12" />

        {/* Tall Blue Castle Tower */}
        {/* Flagpole & Flag */}
        <rect x="46" y="1" width="1" height="8" fill="#171717" />
        <rect x="47" y="2" width="4" height="1" fill="#DC2626" />
        <rect x="47" y="3" width="6" height="1" fill="#EA580C" />
        <rect x="47" y="4" width="4" height="1" fill="#F97316" />

        {/* Battlements */}
        <rect x="38" y="9" width="3" height="3" fill="#2563EB" />
        <rect x="44" y="9" width="4" height="3" fill="#3B82F6" />
        <rect x="51" y="9" width="3" height="3" fill="#1D4ED8" />

        {/* Tower Upper */}
        <rect x="38" y="12" width="16" height="9" fill="#38BDF8" />
        <rect x="50" y="12" width="4" height="9" fill="#2563EB" />
        <rect x="38" y="12" width="3" height="9" fill="#60A5FA" />
        {/* Upper Window */}
        <rect x="44" y="14" width="4" height="5" fill="#1E3A8A" />
        <rect x="45" y="15" width="2" height="3" fill="#BAE6FD" />

        {/* Castle Lower Keep */}
        <rect x="32" y="21" width="28" height="13" fill="#60A5FA" />
        <rect x="32" y="21" width="28" height="2" fill="#93C5FD" />
        <rect x="54" y="21" width="6" height="13" fill="#2563EB" />
        {/* Battlement teeth on lower keep */}
        <rect x="32" y="19" width="3" height="2" fill="#3B82F6" />
        <rect x="57" y="19" width="3" height="2" fill="#1D4ED8" />

        {/* Castle Arch Gate & Windows */}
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
      className={`pixel-art ${className}`}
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
      <span className="font-display font-bold text-[34px] leading-none text-[#171717] -translate-x-2 -translate-y-1.5 select-none">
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
          fill="#FFFFFF"
          stroke="#171717"
          strokeWidth="2.4"
        />
        <line x1="13" y1="13" x2="25" y2="13" stroke="#171717" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="13" y1="20" x2="25" y2="20" stroke="#171717" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="13" y1="27" x2="20" y2="27" stroke="#171717" strokeWidth="2.4" strokeLinecap="round" />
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
        {/* Top-left medium sparkle */}
        <path
          d="M15 7 L16.9 13.1 L23 15 L16.9 16.9 L15 23 L13.1 16.9 L7 15 L13.1 13.1 Z"
          fill="#FBBF24"
        />
        {/* Large right sparkle */}
        <path
          d="M32 13 L34.6 21.4 L43 24 L34.6 26.6 L32 35 L29.4 26.6 L21 24 L29.4 21.4 Z"
          fill="#F59E0B"
        />
        {/* Small lower-left sparkle */}
        <path
          d="M12 28 L13.2 31.8 L17 33 L13.2 34.2 L12 38 L10.8 34.2 L7 33 L10.8 31.8 Z"
          fill="#FBBF24"
        />
      </svg>
    </div>
  );
}

export function TransliterationCardIcon() {
  return (
    <div className="relative w-14 h-14 flex flex-col items-center justify-center shrink-0" aria-hidden="true">
      <span className="font-display font-bold text-[34px] leading-none tracking-tight text-[#171717] select-none">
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
