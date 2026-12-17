import React from "react";
import { ArrowLeft, Check, Globe, Languages, Sparkles } from "lucide-react";
import type { ToolId } from "./LandingView";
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
  { id: "grammar", label: "Grammar", icon: <Check className="w-3.5 h-3.5 text-[#7C8C38]" /> },
  { id: "rewrite", label: "AI Rewrite", icon: <Sparkles className="w-3.5 h-3.5 text-[#F59E0B]" /> },
  { id: "transliteration", label: "Transliteration", icon: <Languages className="w-3.5 h-3.5" /> },
];

export function ToolWorkspace({
  activeTool,
  onSelectTool,
  onBackHome,
}: ToolWorkspaceProps) {
  return (
    <div className="border-b border-[#E7E0D4]">
      <div className="max-w-[1140px] mx-auto px-4 sm:px-8 lg:px-10 py-6 sm:py-9">
        {/* Sub-navigation bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 sm:pb-6 mb-5 sm:mb-6 border-b border-[#E7E0D4]">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 min-h-[40px] text-[13.5px] font-semibold text-[#5F5B54] hover:text-[#171717] transition-colors cursor-pointer whitespace-nowrap shrink-0"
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
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 sm:py-1.5 min-h-[40px] sm:min-h-[34px] text-[13px] font-medium transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                    isActive
                      ? "bg-white border border-[#171717] text-[#171717] shadow-xs font-semibold"
                      : "bg-[#FDFBF7] border border-[#E7E0D4] text-[#5F5B54] hover:border-[#D4CBB9] hover:text-[#171717]"
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Tool */}
        {activeTool === "translator" && <TranslatorTool />}
        {activeTool === "grammar" && <GrammarTool />}
        {activeTool === "rewrite" && <RewriteTool />}
        {activeTool === "transliteration" && <TransliterationTool />}
      </div>
    </div>
  );
}
