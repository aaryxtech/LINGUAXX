import React from "react";
import { ArrowLeft, Check, Globe, Languages, Sparkles } from "lucide-react";
import type { ToolId } from "./LandingView";
import {
  FloatingBalloonsSky,
  PixelCastleTerrain,
  PixelCatTerrain,
  PixelFlag,
} from "./PixelArt";
import { TranslatorTool } from "./tools/TranslatorTool";
import { GrammarTool } from "./tools/GrammarTool";
import { RewriteTool } from "./tools/RewriteTool";
import { TransliterationTool } from "./tools/TransliterationTool";

interface ToolWorkspaceProps {
  activeTool: ToolId;
  onSelectTool: (tool: ToolId) => void;
  onBackHome: () => void;
}

const TOOL_TABS: Array<{
  id: ToolId;
  label: string;
  icon: React.ReactNode;
}> = [
  { id: "translator", label: "Translator", icon: <Globe className="w-3.5 h-3.5" /> },
  {
    id: "grammar",
    label: "Grammar",
    icon: <Check className="w-3.5 h-3.5 text-[#7C8C38] dark:text-[#A3B84C]" />,
  },
  {
    id: "rewrite",
    label: "AI Rewrite",
    icon: <Sparkles className="w-3.5 h-3.5 text-[#F59E0B]" />,
  },
  {
    id: "transliteration",
    label: "Transliteration",
    icon: <Languages className="w-3.5 h-3.5" />,
  },
];

const TOOL_BANNERS: Record<
  ToolId,
  { kicker: string; headline: string; sub: string }
> = {
  translator: {
    kicker: "Multilingual Studio",
    headline: "Translate without limits.",
    sub: "Natural translations across 100+ world languages with pronunciation guides.",
  },
  grammar: {
    kicker: "Editorial Precision",
    headline: "Write with clarity.",
    sub: "Instant grammar, spelling, and punctuation polish with clear explanations.",
  },
  rewrite: {
    kicker: "Voice & Tone",
    headline: "Shape every sentence.",
    sub: "Reimagine your draft across 8 distinct styles and tailored variations.",
  },
  transliteration: {
    kicker: "Global Scripts",
    headline: "Bridge every alphabet.",
    sub: "Convert phonetic spelling into native scripts or romanize with word-by-word cues.",
  },
};

export function ToolWorkspace({
  activeTool,
  onSelectTool,
  onBackHome,
}: ToolWorkspaceProps) {
  const banner = TOOL_BANNERS[activeTool];

  return (
    <div className="animate-panel-in">
      {/* Decorated Sky Banner matching Home Page with 6 Floating Pixel Hot Air Balloons */}
      <section className="relative overflow-hidden border-b border-[#E7E0D4] dark:border-[#2E2923]">
        <FloatingBalloonsSky variant="banner" />

        <div className="relative max-w-[1140px] mx-auto px-4 sm:px-8 lg:px-10 pt-5 sm:pt-7 pb-10 sm:pb-12">
          {/* Sub-navigation bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-5 border-b border-[#E7E0D4]/80 dark:border-[#2E2923]">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 min-h-[40px] text-[13.5px] font-semibold text-[#5F5B54] dark:text-[#ABA396] hover:text-[#171717] dark:hover:text-[#F5F0E6] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to all tools</span>
            </button>

            <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
              {TOOL_TABS.map((tab) => {
                const isActive = activeTool === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => onSelectTool(tab.id)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 sm:py-1.5 min-h-[40px] sm:min-h-[34px] text-[13px] font-medium transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                      isActive
                        ? "bg-white dark:bg-[#26211D] border border-[#171717] dark:border-[#F59E0B] text-[#171717] dark:text-[#F5F0E6] shadow-xs font-semibold"
                        : "bg-[#FDFBF7]/90 dark:bg-[#1C1916]/90 border border-[#E7E0D4] dark:border-[#342E27] text-[#5F5B54] dark:text-[#ABA396] hover:border-[#D4CBB9] dark:hover:border-[#4A4239] hover:text-[#171717] dark:hover:text-[#F5F0E6]"
                    }`}
                  >
                    {tab.icon}
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Decorated Banner Headline */}
          <div className="max-w-xl pr-16 sm:pr-44">
            <div className="flex items-center gap-2 mb-2">
              <PixelFlag className="w-5 h-5" />
              <span className="text-[12.5px] font-semibold tracking-wide text-[#EA580C] dark:text-[#FBBF24]">
                {banner.kicker}
              </span>
            </div>
            <h2 className="font-display text-[clamp(1.625rem,4.2vw,2.35rem)] leading-[1.08] font-bold tracking-[-0.025em] text-[#171717] dark:text-[#F5F0E6]">
              {banner.headline}
            </h2>
            <p className="mt-2 text-[14px] sm:text-[15.5px] leading-[1.48] text-[#5E5A53] dark:text-[#ABA396]">
              {banner.sub}
            </p>
          </div>
        </div>

        {/* Pixel Black Cat accent resting on bottom-left of banner */}
        <div className="hidden sm:block absolute bottom-0 left-0 pointer-events-none select-none opacity-95">
          <PixelCatTerrain className="w-40 md:w-48 h-auto" />
        </div>
      </section>

      {/* Main Tool Workspace */}
      <div className="max-w-[1140px] mx-auto px-4 sm:px-8 lg:px-10 py-6 sm:py-9">
        {activeTool === "translator" && <TranslatorTool />}
        {activeTool === "grammar" && <GrammarTool />}
        {activeTool === "rewrite" && <RewriteTool />}
        {activeTool === "transliteration" && <TransliterationTool />}
      </div>

      {/* Lower Decorative Pixel Landscape shared across all 4 tool pages */}
      <section className="pt-4 sm:pt-8 border-b border-[#E7E0D4] dark:border-[#2E2923]">
        <PixelCastleTerrain />
      </section>
    </div>
  );
}
