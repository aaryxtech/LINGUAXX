import React, { useEffect, useState } from "react";
import { Check, Globe, Home, Languages, Moon, Sparkles, Sun } from "lucide-react";
import { LandingView, type ToolId } from "./components/LandingView";
import { ToolWorkspace } from "./components/ToolWorkspace";
import { PixelFourPointStar, PixelLogoL } from "./components/PixelArt";

const VALID_TOOLS: ToolId[] = [
  "translator",
  "grammar",
  "rewrite",
  "transliteration",
];

const THEME_STORAGE_KEY = "linguax_theme";

function readToolFromHash(): ToolId | null {
  if (typeof window === "undefined") return null;
  const raw = window.location.hash.replace(/^#\/?/, "") as ToolId;
  return VALID_TOOLS.includes(raw) ? raw : null;
}

function getInitialDarkState(): boolean {
  if (typeof document === "undefined") return false;
  return document.documentElement.classList.contains("dark");
}

export default function App() {
  const [activeTool, setActiveTool] = useState<ToolId | null>(() =>
    readToolFromHash()
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState<boolean>(() => getInitialDarkState());

  useEffect(() => {
    function onHashChange() {
      setActiveTool(readToolFromHash());
    }
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? "dark" : "light");
    } catch {
      // Ignore storage failures
    }
  }, [isDark]);

  function navigateToTool(tool: ToolId | null) {
    setActiveTool(tool);
    setMenuOpen(false);
    if (typeof window !== "undefined") {
      window.location.hash = tool ? `#${tool}` : "";
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6EF] dark:bg-[#141210] text-[#171717] dark:text-[#F5F0E6] overflow-x-clip transition-colors duration-200">
      {/* Top Header Bar */}
      <header className="sticky top-0 z-30 bg-[#FAF6EF]/95 dark:bg-[#141210]/95 backdrop-blur-xs border-b border-[#E7E0D4] dark:border-[#2E2923] transition-colors duration-200">
        <div className="max-w-[1140px] mx-auto flex items-stretch justify-between">
          {/* Left Brand Block with vertical divider */}
          <div className="flex items-center border-r border-[#E7E0D4] dark:border-[#2E2923] px-4 sm:px-8 lg:px-10 py-3 sm:py-4">
            <button
              type="button"
              onClick={() => navigateToTool(null)}
              className="flex items-center gap-2 sm:gap-2.5 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00] rounded-lg min-h-[36px]"
            >
              <PixelLogoL className="w-6 h-6 sm:w-7 sm:h-7" />
              <span className="font-display text-[18px] sm:text-[21px] font-bold tracking-[-0.02em] text-[#171717] dark:text-[#F5F0E6]">
                LINGUAX
              </span>
            </button>
          </div>

          {/* Right Theme Toggle + Animated 3-Line Menu Pill Button */}
          <div className="relative flex items-center gap-2 sm:gap-2.5 px-4 sm:px-8 lg:px-10 py-2.5 sm:py-3">
            {/* Animated Light / Dark Mode Switch */}
            <button
              type="button"
              role="switch"
              aria-checked={isDark}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              onClick={() => setIsDark((prev) => !prev)}
              className="relative inline-flex items-center justify-between w-[62px] h-10 sm:h-9 rounded-full border border-[#E2D9CA] dark:border-[#38322B] bg-[#F3EDE2] dark:bg-[#1C1916] p-1 hover:border-[#D4CBB9] dark:hover:border-[#4A4239] active:scale-95 transition-all duration-200 cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00]"
            >
              {/* Sliding Thumb */}
              <span
                aria-hidden="true"
                className={`absolute top-1/2 -translate-y-1/2 left-1 w-[26px] h-[26px] sm:w-[24px] sm:h-[24px] rounded-full bg-white dark:bg-[#2B251F] border border-[#E7E0D4]/80 dark:border-[#443C33] shadow-xs transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  isDark ? "translate-x-[26px] sm:translate-x-[28px]" : "translate-x-0"
                }`}
              />
              <span className="relative z-10 flex items-center justify-center w-[26px] h-[26px] sm:w-[24px] sm:h-[24px]">
                <Sun
                  className={`w-3.5 h-3.5 transition-all duration-200 ${
                    !isDark
                      ? "text-[#F59E0B] scale-100 rotate-0"
                      : "text-[#7A746A] scale-85 -rotate-45 opacity-70"
                  }`}
                />
              </span>
              <span className="relative z-10 flex items-center justify-center w-[26px] h-[26px] sm:w-[24px] sm:h-[24px]">
                <Moon
                  className={`w-3.5 h-3.5 transition-all duration-200 ${
                    isDark
                      ? "text-[#FBBF24] scale-100 rotate-0"
                      : "text-[#8A847A] scale-85 rotate-45 opacity-70"
                  }`}
                />
              </span>
            </button>

            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="group relative inline-flex items-center justify-center rounded-full border border-[#E2D9CA] dark:border-[#38322B] bg-[#FAF6EF] dark:bg-[#1C1916] w-12 h-10 sm:h-9 hover:bg-white dark:hover:bg-[#26211D] hover:border-[#D4CBB9] dark:hover:border-[#4A4239] active:scale-95 transition-all duration-200 cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00]"
            >
              <span className="relative w-[18px] h-[13px] flex flex-col justify-between items-center" aria-hidden="true">
                <span
                  className={`block h-[2px] w-[18px] rounded-full bg-[#171717] dark:bg-[#F5F0E6] origin-center transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    menuOpen
                      ? "translate-y-[5.5px] rotate-45"
                      : "translate-y-0 rotate-0"
                  }`}
                />
                <span
                  className={`block h-[2px] rounded-full bg-[#171717] dark:bg-[#F5F0E6] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    menuOpen
                      ? "w-0 opacity-0 scale-x-0"
                      : "w-[18px] group-hover:w-[13px] opacity-100 scale-x-100"
                  }`}
                />
                <span
                  className={`block h-[2px] w-[18px] rounded-full bg-[#171717] dark:bg-[#F5F0E6] origin-center transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    menuOpen
                      ? "-translate-y-[5.5px] -rotate-45"
                      : "translate-y-0 rotate-0"
                  }`}
                />
              </span>
            </button>

            {/* Animated Navigation Drawer */}
            {menuOpen && (
              <>
                <div
                  className="fixed inset-0 z-30 bg-black/5 dark:bg-black/30 backdrop-blur-[1px]"
                  onClick={() => setMenuOpen(false)}
                  aria-hidden="true"
                />
                <nav
                  aria-label="LINGUAX tools navigation"
                  className="animate-drawer-in absolute right-4 sm:right-8 lg:right-10 top-full mt-2.5 z-40 w-64 max-w-[calc(100vw-2rem)] rounded-2xl bg-[#FDFBF7] dark:bg-[#1E1A17] border border-[#E2D9CA] dark:border-[#342E27] shadow-[0_16px_38px_rgba(20,18,14,0.16)] dark:shadow-[0_18px_42px_rgba(0,0,0,0.55)] p-2"
                >

                  <button
                    type="button"
                    onClick={() => navigateToTool(null)}
                    className={`w-full flex items-center gap-3 rounded-xl px-3.5 py-2.5 min-h-[44px] sm:min-h-[40px] text-[14px] font-medium transition-all duration-150 cursor-pointer ${
                      activeTool === null
                        ? "bg-[#FFF4E5] dark:bg-[#2F2316] text-[#C2410C] dark:text-[#FBBF24] font-semibold"
                        : "text-[#171717] dark:text-[#F5F0E6] hover:bg-white dark:hover:bg-[#27221E]"
                    }`}
                  >
                    <Home className="w-4 h-4 shrink-0" />
                    <span>Home</span>
                  </button>

                  <div className="my-1.5 border-t border-[#EDE6D8] dark:border-[#2E2822]" />

                  <button
                    type="button"
                    onClick={() => navigateToTool("translator")}
                    className={`w-full flex items-center gap-3 rounded-xl px-3.5 py-2.5 min-h-[44px] sm:min-h-[40px] text-[14px] font-medium transition-all duration-150 cursor-pointer ${
                      activeTool === "translator"
                        ? "bg-[#FFF4E5] dark:bg-[#2F2316] text-[#C2410C] dark:text-[#FBBF24] font-semibold"
                        : "text-[#171717] dark:text-[#F5F0E6] hover:bg-white dark:hover:bg-[#27221E]"
                    }`}
                  >
                    <Globe className="w-4 h-4 shrink-0" />
                    <span>Translator</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => navigateToTool("grammar")}
                    className={`w-full flex items-center gap-3 rounded-xl px-3.5 py-2.5 min-h-[44px] sm:min-h-[40px] text-[14px] font-medium transition-all duration-150 cursor-pointer ${
                      activeTool === "grammar"
                        ? "bg-[#FFF4E5] dark:bg-[#2F2316] text-[#C2410C] dark:text-[#FBBF24] font-semibold"
                        : "text-[#171717] dark:text-[#F5F0E6] hover:bg-white dark:hover:bg-[#27221E]"
                    }`}
                  >
                    <Check className="w-4 h-4 shrink-0 text-[#7C8C38] dark:text-[#A3B84C]" />
                    <span>Grammar Checker</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => navigateToTool("rewrite")}
                    className={`w-full flex items-center gap-3 rounded-xl px-3.5 py-2.5 min-h-[44px] sm:min-h-[40px] text-[14px] font-medium transition-all duration-150 cursor-pointer ${
                      activeTool === "rewrite"
                        ? "bg-[#FFF4E5] dark:bg-[#2F2316] text-[#C2410C] dark:text-[#FBBF24] font-semibold"
                        : "text-[#171717] dark:text-[#F5F0E6] hover:bg-white dark:hover:bg-[#27221E]"
                    }`}
                  >
                    <Sparkles className="w-4 h-4 shrink-0 text-[#F59E0B]" />
                    <span>AI Rewrite</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => navigateToTool("transliteration")}
                    className={`w-full flex items-center gap-3 rounded-xl px-3.5 py-2.5 min-h-[44px] sm:min-h-[40px] text-[14px] font-medium transition-all duration-150 cursor-pointer ${
                      activeTool === "transliteration"
                        ? "bg-[#FFF4E5] dark:bg-[#2F2316] text-[#C2410C] dark:text-[#FBBF24] font-semibold"
                        : "text-[#171717] dark:text-[#F5F0E6] hover:bg-white dark:hover:bg-[#27221E]"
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
            key={activeTool}
            activeTool={activeTool}
            onSelectTool={(tool) => navigateToTool(tool)}
            onBackHome={() => navigateToTool(null)}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-[#FAF6EF] dark:bg-[#141210] transition-colors duration-200">
        <div className="max-w-[1140px] mx-auto px-4 sm:px-8 lg:px-10 py-5 sm:py-7 flex items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-4 min-w-0">
            <button
              type="button"
              onClick={() => navigateToTool(null)}
              className="flex items-center gap-2 cursor-pointer shrink-0"
            >
              <PixelLogoL className="w-6 h-6" />
              <span className="font-display text-[16px] sm:text-[17px] font-bold tracking-[-0.02em] text-[#171717] dark:text-[#F5F0E6]">
                LINGUAX
              </span>
            </button>

            <span className="h-4 sm:h-5 w-px bg-[#D7CFC1] dark:bg-[#38322B] shrink-0" aria-hidden="true" />

            <span className="text-[12.5px] sm:text-[13px] text-[#5F5B54] dark:text-[#ABA396]">
              © 2026 LINGUAX. All rights reserved.
            </span>
          </div>

          <PixelFourPointStar className="w-6 h-6 sm:w-7 sm:h-7 shrink-0" />
        </div>
      </footer>
    </div>
  );
}
