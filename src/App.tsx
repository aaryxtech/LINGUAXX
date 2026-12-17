import React, { useEffect, useState } from "react";
import { Check, Globe, Home, Languages, Menu, Sparkles, X } from "lucide-react";
import { LandingView, type ToolId } from "./components/LandingView";
import { ToolWorkspace } from "./components/ToolWorkspace";
import { PixelFourPointStar, PixelLogoL } from "./components/PixelArt";

const VALID_TOOLS: ToolId[] = [
  "translator",
  "grammar",
  "rewrite",
  "transliteration",
];

function readToolFromHash(): ToolId | null {
  if (typeof window === "undefined") return null;
  const raw = window.location.hash.replace(/^#\/?/, "") as ToolId;
  return VALID_TOOLS.includes(raw) ? raw : null;
}

export default function App() {
  const [activeTool, setActiveTool] = useState<ToolId | null>(() =>
    readToolFromHash()
  );
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    function onHashChange() {
      setActiveTool(readToolFromHash());
    }
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  function navigateToTool(tool: ToolId | null) {
    setActiveTool(tool);
    setMenuOpen(false);
    if (typeof window !== "undefined") {
      window.location.hash = tool ? `#${tool}` : "";
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6EF] text-[#171717] overflow-x-clip">
      {/* Exact Top Header Bar */}
      <header className="sticky top-0 z-30 bg-[#FAF6EF]/95 backdrop-blur-xs border-b border-[#E7E0D4]">
        <div className="max-w-[1140px] mx-auto flex items-stretch justify-between">
          {/* Left Brand Block with vertical divider */}
          <div className="flex items-center border-r border-[#E7E0D4] px-4 sm:px-8 lg:px-10 py-3 sm:py-4">
            <button
              type="button"
              onClick={() => navigateToTool(null)}
              className="flex items-center gap-2 sm:gap-2.5 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00] rounded-lg min-h-[36px]"
            >
              <PixelLogoL className="w-6 h-6 sm:w-7 sm:h-7" />
              <span className="font-display text-[18px] sm:text-[21px] font-bold tracking-[-0.02em] text-[#171717]">
                LINGUAX
              </span>
            </button>
          </div>

          {/* Right Hamburger Menu Pill Button */}
          <div className="relative flex items-center px-4 sm:px-8 lg:px-10 py-2.5 sm:py-3">
            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="inline-flex items-center justify-center rounded-full border border-[#E2D9CA] bg-[#FAF6EF] w-12 h-10 sm:h-9 hover:bg-white hover:border-[#D4CBB9] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00]"
            >
              {menuOpen ? (
                <X className="w-4.5 h-4.5 text-[#171717]" strokeWidth={2.2} />
              ) : (
                <Menu className="w-4.5 h-4.5 text-[#171717]" strokeWidth={2.2} />
              )}
            </button>

            {/* Navigation Dropdown Menu */}
            {menuOpen && (
              <>
                <div
                  className="fixed inset-0 z-30"
                  onClick={() => setMenuOpen(false)}
                  aria-hidden="true"
                />
                <nav
                  aria-label="LINGUAX tools navigation"
                  className="absolute right-4 sm:right-8 lg:right-10 top-full mt-2 z-40 w-64 max-w-[calc(100vw-2rem)] rounded-2xl bg-[#FDFBF7] border border-[#E2D9CA] shadow-[0_14px_34px_rgba(20,18,14,0.12)] p-2"
                >
                  <button
                    type="button"
                    onClick={() => navigateToTool(null)}
                    className={`w-full flex items-center gap-3 rounded-xl px-3.5 py-2.5 min-h-[44px] sm:min-h-[40px] text-[14px] font-medium transition-colors cursor-pointer ${
                      activeTool === null
                        ? "bg-[#FFF4E5] text-[#C2410C] font-semibold"
                        : "text-[#171717] hover:bg-white"
                    }`}
                  >
                    <Home className="w-4 h-4 shrink-0" />
                    <span>Home</span>
                  </button>

                  <div className="my-1.5 border-t border-[#EDE6D8]" />

                  <button
                    type="button"
                    onClick={() => navigateToTool("translator")}
                    className={`w-full flex items-center gap-3 rounded-xl px-3.5 py-2.5 min-h-[44px] sm:min-h-[40px] text-[14px] font-medium transition-colors cursor-pointer ${
                      activeTool === "translator"
                        ? "bg-[#FFF4E5] text-[#C2410C] font-semibold"
                        : "text-[#171717] hover:bg-white"
                    }`}
                  >
                    <Globe className="w-4 h-4 shrink-0" />
                    <span>Translator</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => navigateToTool("grammar")}
                    className={`w-full flex items-center gap-3 rounded-xl px-3.5 py-2.5 min-h-[44px] sm:min-h-[40px] text-[14px] font-medium transition-colors cursor-pointer ${
                      activeTool === "grammar"
                        ? "bg-[#FFF4E5] text-[#C2410C] font-semibold"
                        : "text-[#171717] hover:bg-white"
                    }`}
                  >
                    <Check className="w-4 h-4 shrink-0 text-[#7C8C38]" />
                    <span>Grammar Checker</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => navigateToTool("rewrite")}
                    className={`w-full flex items-center gap-3 rounded-xl px-3.5 py-2.5 min-h-[44px] sm:min-h-[40px] text-[14px] font-medium transition-colors cursor-pointer ${
                      activeTool === "rewrite"
                        ? "bg-[#FFF4E5] text-[#C2410C] font-semibold"
                        : "text-[#171717] hover:bg-white"
                    }`}
                  >
                    <Sparkles className="w-4 h-4 shrink-0 text-[#F59E0B]" />
                    <span>AI Rewrite</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => navigateToTool("transliteration")}
                    className={`w-full flex items-center gap-3 rounded-xl px-3.5 py-2.5 min-h-[44px] sm:min-h-[40px] text-[14px] font-medium transition-colors cursor-pointer ${
                      activeTool === "transliteration"
                        ? "bg-[#FFF4E5] text-[#C2410C] font-semibold"
                        : "text-[#171717] hover:bg-white"
                    }`}
                  >
                    <Languages className="w-4 h-4 shrink-0" />
                    <span>Transliteration</span>
                  </button>
                </nav>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {activeTool === null ? (
          <LandingView onSelectTool={(tool) => navigateToTool(tool)} />
        ) : (
          <ToolWorkspace
            activeTool={activeTool}
            onSelectTool={(tool) => navigateToTool(tool)}
            onBackHome={() => navigateToTool(null)}
          />
        )}
      </main>

      {/* Exact Footer */}
      <footer className="bg-[#FAF6EF]">
        <div className="max-w-[1140px] mx-auto px-4 sm:px-8 lg:px-10 py-5 sm:py-7 flex items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-4 min-w-0">
            <button
              type="button"
              onClick={() => navigateToTool(null)}
              className="flex items-center gap-2 cursor-pointer shrink-0"
            >
              <PixelLogoL className="w-6 h-6" />
              <span className="font-display text-[16px] sm:text-[17px] font-bold tracking-[-0.02em] text-[#171717]">
                LINGUAX
              </span>
            </button>

            <span className="h-4 sm:h-5 w-px bg-[#D7CFC1] shrink-0" aria-hidden="true" />

            <span className="text-[12.5px] sm:text-[13px] text-[#5F5B54]">
              © 2026 LINGUAX. All rights reserved.
            </span>
          </div>

          <PixelFourPointStar className="w-6 h-6 sm:w-7 sm:h-7 shrink-0" />
        </div>
      </footer>
    </div>
  );
}
