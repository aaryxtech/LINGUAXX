import React from "react";
import { ArrowRight, Check, Globe, Languages, Sparkles } from "lucide-react";
import {
  GrammarCardIcon,
  PixelCastleTerrain,
  PixelCatTerrain,
  PixelFlag,
  PixelHotAirBalloon,
  RewriteCardIcon,
  TranslatorCardIcon,
  TransliterationCardIcon,
} from "./PixelArt";

export type ToolId = "translator" | "grammar" | "rewrite" | "transliteration";

interface LandingViewProps {
  onSelectTool: (tool: ToolId) => void;
}

const TOOL_CARDS: Array<{
  id: ToolId;
  title: string;
  description: string;
  icon: React.ReactNode;
}> = [
  {
    id: "translator",
    title: "Translator",
    description: "Translate text between 100+ languages.",
    icon: <TranslatorCardIcon />,
  },
  {
    id: "grammar",
    title: "Grammar Checker",
    description: "Fix grammar, spelling and punctuation.",
    icon: <GrammarCardIcon />,
  },
  {
    id: "rewrite",
    title: "AI Rewrite",
    description: "Rewrite your text in different styles.",
    icon: <RewriteCardIcon />,
  },
  {
    id: "transliteration",
    title: "Transliteration",
    description: "Convert text to native scripts.",
    icon: <TransliterationCardIcon />,
  },
];

export function LandingView({ onSelectTool }: LandingViewProps) {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-[#E7E0D4]">
        {/* Sweeping Orbital Curve + Tiny Pixel Square */}
        <svg
          viewBox="0 0 1200 440"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 w-full h-full"
          aria-hidden="true"
        >
          <path
            d="M -60 390 Q 680 350 1240 10"
            stroke="#E7DFD2"
            strokeWidth="1.5"
          />
          <rect x="896" y="180" width="8" height="8" fill="#171717" />
        </svg>

        <div className="relative max-w-[1140px] mx-auto px-4 sm:px-8 lg:px-10 pt-8 sm:pt-14 pb-24 sm:pb-28">
          {/* Pixel Hot Air Balloon top-right */}
          <div className="absolute right-4 sm:right-10 md:right-14 top-3 sm:top-6 pointer-events-none select-none">
            <PixelHotAirBalloon className="w-12 h-15 sm:w-18 sm:h-22 md:w-20 md:h-24" />
          </div>

          {/* Pixel Flag */}
          <div className="mb-3">
            <PixelFlag className="w-6 h-6 sm:w-7 sm:h-7" />
          </div>

          {/* Hero Headline - reserved right padding so narrow phones never collide with balloon */}
          <h1 className="font-display text-[clamp(2.25rem,7.5vw,3.85rem)] leading-[1.03] font-bold tracking-[-0.03em] text-[#151515] max-w-xl pr-14 sm:pr-24 text-balance">
            Words without barriers.
          </h1>

          {/* Hero Subtitle */}
          <p className="mt-4 sm:mt-5 text-[15.5px] sm:text-[18px] md:text-[19px] leading-[1.5] text-[#5E5A53] max-w-md pr-6 sm:pr-0">
            A smarter way to translate, correct, rewrite and transliterate.
          </p>

          {/* Hero Quick-Launch Tool Buttons (44px+ touch targets on mobile) */}
          <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => onSelectTool("translator")}
              className="inline-flex items-center gap-2 rounded-full bg-[#FDFBF7] border border-[#E7E0D4] px-4 py-2.5 sm:py-2 min-h-[44px] sm:min-h-[40px] text-[13.5px] font-medium text-[#1D1D1D] shadow-[0_1px_2px_rgba(20,18,14,0.03)] hover:border-[#D4CBB9] hover:bg-white transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00]"
            >
              <Globe className="w-4 h-4 text-[#171717]" strokeWidth={1.8} />
              <span>Translator</span>
            </button>

            <button
              type="button"
              onClick={() => onSelectTool("grammar")}
              className="inline-flex items-center gap-2 rounded-full bg-[#FDFBF7] border border-[#E7E0D4] px-4 py-2.5 sm:py-2 min-h-[44px] sm:min-h-[40px] text-[13.5px] font-medium text-[#1D1D1D] shadow-[0_1px_2px_rgba(20,18,14,0.03)] hover:border-[#D4CBB9] hover:bg-white transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00]"
            >
              <Check className="w-4 h-4 text-[#7C8C38]" strokeWidth={2.5} />
              <span>Grammar</span>
            </button>

            <button
              type="button"
              onClick={() => onSelectTool("rewrite")}
              className="inline-flex items-center gap-2 rounded-full bg-[#FDFBF7] border border-[#E7E0D4] px-4 py-2.5 sm:py-2 min-h-[44px] sm:min-h-[40px] text-[13.5px] font-medium text-[#1D1D1D] shadow-[0_1px_2px_rgba(20,18,14,0.03)] hover:border-[#D4CBB9] hover:bg-white transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00]"
            >
              <Sparkles className="w-4 h-4 text-[#F59E0B]" strokeWidth={2} />
              <span>AI Rewrite</span>
            </button>

            <button
              type="button"
              onClick={() => onSelectTool("transliteration")}
              className="inline-flex items-center gap-2 rounded-full bg-[#FDFBF7] border border-[#E7E0D4] px-4 py-2.5 sm:py-2 min-h-[44px] sm:min-h-[40px] text-[13.5px] font-medium text-[#1D1D1D] shadow-[0_1px_2px_rgba(20,18,14,0.03)] hover:border-[#D4CBB9] hover:bg-white transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00]"
            >
              <Languages className="w-4 h-4 text-[#171717]" strokeWidth={1.8} />
              <span>Transliteration</span>
            </button>
          </div>
        </div>

        {/* Pixel Black Cat on Stepped Terrain */}
        <div className="absolute bottom-0 left-0 pointer-events-none select-none">
          <PixelCatTerrain className="w-44 sm:w-56 md:w-64 h-auto" />
        </div>
      </section>

      {/* Choose your tool Section */}
      <section className="max-w-[1140px] mx-auto px-4 sm:px-8 lg:px-10 pt-9 sm:pt-12 pb-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 sm:gap-4 mb-5 sm:mb-8">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <span
              className="inline-block w-2.5 h-2.5 bg-[#F97316] shrink-0"
              aria-hidden="true"
            />
            <h2 className="font-display text-[clamp(1.375rem,3.5vw,1.75rem)] font-bold tracking-[-0.02em] text-[#171717]">
              Choose your tool
            </h2>
          </div>
          <p className="text-[13.5px] sm:text-[14px] text-[#6A655D]">
            Powerful tools. One place.
          </p>
        </div>

        {/* 2x2 Grid of Tool Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {TOOL_CARDS.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => onSelectTool(card.id)}
              className="group text-left flex items-center gap-4 sm:gap-6 rounded-2xl bg-[#FDFBF7] border border-[#EAE3D6] px-4 py-5 sm:px-7 sm:py-7 shadow-[0_2px_10px_rgba(20,18,14,0.03)] hover:bg-white hover:border-[#D9CEBC] hover:shadow-[0_6px_20px_rgba(20,18,14,0.06)] hover:-translate-y-0.5 transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00] min-w-0"
            >
              <div className="shrink-0">{card.icon}</div>

              <div className="min-w-0 flex-1">
                <h3 className="font-display text-[17px] sm:text-[18.5px] font-bold tracking-[-0.015em] text-[#171717]">
                  {card.title}
                </h3>
                <p className="mt-1 text-[13.5px] sm:text-[14px] leading-[1.45] text-[#5F5B54]">
                  {card.description}
                </p>
                <span className="mt-3 sm:mt-3.5 inline-flex items-center gap-1.5 text-[13.5px] sm:text-[14px] font-semibold text-[#171717] group-hover:text-[#EA580C] transition-colors">
                  <span>Open tool</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Lower Decorative Pixel Landscape */}
      <section className="pt-6 sm:pt-12 border-b border-[#E7E0D4]">
        <PixelCastleTerrain />
      </section>
    </div>
  );
}
