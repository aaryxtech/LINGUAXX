import React from "react";
import { ArrowRight, Check, Globe, Languages, Sparkles } from "lucide-react";
import {
  FloatingBalloonsSky,
  GrammarCardIcon,
  PixelCastleTerrain,
  PixelCatTerrain,
  PixelFlag,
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
    <div className="w-full animate-panel-in">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-[#E7E0D4] dark:border-[#2E2923]">
        <FloatingBalloonsSky variant="hero" />

        <div className="relative max-w-[1140px] mx-auto px-4 sm:px-8 lg:px-10 pt-8 sm:pt-14 pb-24 sm:pb-28">
          {/* Pixel Flag */}
          <div className="mb-3">
            <PixelFlag className="w-6 h-6 sm:w-7 sm:h-7" />
          </div>

          {/* Hero Headline */}
          <h1 className="font-display text-[clamp(2.25rem,7.5vw,3.85rem)] leading-[1.03] font-bold tracking-[-0.03em] text-[#151515] dark:text-[#F5F0E6] max-w-xl pr-16 sm:pr-28 text-balance">
            Words without barriers.
          </h1>

          {/* Hero Subtitle */}
          <p className="mt-4 sm:mt-5 text-[15.5px] sm:text-[18px] md:text-[19px] leading-[1.5] text-[#5E5A53] dark:text-[#ABA396] max-w-md pr-6 sm:pr-0">
            A smarter way to translate, correct, rewrite and transliterate.
          </p>

          {/* Hero Quick-Launch Tool Buttons */}
          <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => onSelectTool("translator")}
              className="inline-flex items-center gap-2 rounded-full bg-[#FDFBF7] dark:bg-[#1E1A17] border border-[#E7E0D4] dark:border-[#342E27] px-4 py-2.5 sm:py-2 min-h-[44px] sm:min-h-[40px] text-[13.5px] font-medium text-[#1D1D1D] dark:text-[#F5F0E6] shadow-[0_1px_2px_rgba(20,18,14,0.03)] hover:border-[#D4CBB9] dark:hover:border-[#4B4238] hover:bg-white dark:hover:bg-[#26211D] hover:-translate-y-0.5 transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00]"
            >
              <Globe className="w-4 h-4 text-[#171717] dark:text-[#F5F0E6]" strokeWidth={1.8} />
              <span>Translator</span>
            </button>

            <button
              type="button"
              onClick={() => onSelectTool("grammar")}
              className="inline-flex items-center gap-2 rounded-full bg-[#FDFBF7] dark:bg-[#1E1A17] border border-[#E7E0D4] dark:border-[#342E27] px-4 py-2.5 sm:py-2 min-h-[44px] sm:min-h-[40px] text-[13.5px] font-medium text-[#1D1D1D] dark:text-[#F5F0E6] shadow-[0_1px_2px_rgba(20,18,14,0.03)] hover:border-[#D4CBB9] dark:hover:border-[#4B4238] hover:bg-white dark:hover:bg-[#26211D] hover:-translate-y-0.5 transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00]"
            >
              <Check className="w-4 h-4 text-[#7C8C38] dark:text-[#A3B84C]" strokeWidth={2.5} />
              <span>Grammar</span>
            </button>

            <button
              type="button"
              onClick={() => onSelectTool("rewrite")}
              className="inline-flex items-center gap-2 rounded-full bg-[#FDFBF7] dark:bg-[#1E1A17] border border-[#E7E0D4] dark:border-[#342E27] px-4 py-2.5 sm:py-2 min-h-[44px] sm:min-h-[40px] text-[13.5px] font-medium text-[#1D1D1D] dark:text-[#F5F0E6] shadow-[0_1px_2px_rgba(20,18,14,0.03)] hover:border-[#D4CBB9] dark:hover:border-[#4B4238] hover:bg-white dark:hover:bg-[#26211D] hover:-translate-y-0.5 transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00]"
            >
              <Sparkles className="w-4 h-4 text-[#F59E0B]" strokeWidth={2} />
              <span>AI Rewrite</span>
            </button>

            <button
              type="button"
              onClick={() => onSelectTool("transliteration")}
              className="inline-flex items-center gap-2 rounded-full bg-[#FDFBF7] dark:bg-[#1E1A17] border border-[#E7E0D4] dark:border-[#342E27] px-4 py-2.5 sm:py-2 min-h-[44px] sm:min-h-[40px] text-[13.5px] font-medium text-[#1D1D1D] dark:text-[#F5F0E6] shadow-[0_1px_2px_rgba(20,18,14,0.03)] hover:border-[#D4CBB9] dark:hover:border-[#4B4238] hover:bg-white dark:hover:bg-[#26211D] hover:-translate-y-0.5 transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00]"
            >
              <Languages className="w-4 h-4 text-[#171717] dark:text-[#F5F0E6]" strokeWidth={1.8} />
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
            <h2 className="font-display text-[clamp(1.375rem,3.5vw,1.75rem)] font-bold tracking-[-0.02em] text-[#171717] dark:text-[#F5F0E6]">
              Choose your tool
            </h2>
          </div>
          <p className="text-[13.5px] sm:text-[14px] text-[#6A655D] dark:text-[#ABA396]">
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
              className="group text-left flex items-center gap-4 sm:gap-6 rounded-2xl bg-[#FDFBF7] dark:bg-[#1C1916] border border-[#EAE3D6] dark:border-[#2E2923] px-4 py-5 sm:px-7 sm:py-7 shadow-[0_2px_10px_rgba(20,18,14,0.03)] dark:shadow-[0_4px_16px_rgba(0,0,0,0.28)] hover:bg-white dark:hover:bg-[#231F1B] hover:border-[#D9CEBC] dark:hover:border-[#443C33] hover:shadow-[0_6px_20px_rgba(20,18,14,0.06)] hover:-translate-y-0.5 transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00] min-w-0"
            >
              <div className="shrink-0 transition-transform duration-150 group-hover:scale-105">
                {card.icon}
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="font-display text-[17px] sm:text-[18.5px] font-bold tracking-[-0.015em] text-[#171717] dark:text-[#F5F0E6]">
                  {card.title}
                </h3>
                <p className="mt-1 text-[13.5px] sm:text-[14px] leading-[1.45] text-[#5F5B54] dark:text-[#ABA396]">
                  {card.description}
                </p>
                <span className="mt-3 sm:mt-3.5 inline-flex items-center gap-1.5 text-[13.5px] sm:text-[14px] font-semibold text-[#171717] dark:text-[#F5F0E6] group-hover:text-[#EA580C] dark:group-hover:text-[#FBBF24] transition-colors">
                  <span>Open tool</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Lower Decorative Pixel Landscape */}
      <section className="pt-6 sm:pt-12 border-b border-[#E7E0D4] dark:border-[#2E2923]">
        <PixelCastleTerrain />
      </section>
    </div>
  );
}
