import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Globe,
  History,
  Home,
  Languages,
  Moon,
  PenLine,
  Sun,
  Trash2,
} from "lucide-react";
import { LandingView, type ToolId } from "./components/LandingView";
import { ToolWorkspace } from "./components/ToolWorkspace";
import { HistoryView } from "./components/HistoryView";
import { InfoPagesView, type InfoPageId } from "./components/InfoPagesView";
import { PixelFourPointStar, PixelLogoL } from "./components/PixelArt";
import {
  clearAllHistory,
  HISTORY_UPDATED_EVENT,
  loadAllHistory,
  type RecentHistoryItem,
} from "./lib/history";

type AppView = ToolId | InfoPageId | "home" | "history";

const VALID_VIEWS: AppView[] = [
  "home",
  "translator",
  "grammar",
  "rewrite",
  "transliteration",
  "history",
  "about",
  "blog",
  "privacy",
];

const THEME_STORAGE_KEY = "linguax_theme";
const LAST_VIEW_STORAGE_KEY = "linguax_last_view_v1";

function readViewFromHash(): AppView {
  if (typeof window === "undefined") return "home";
  const raw = window.location.hash.replace(/^#\/?/, "") as AppView;
  return VALID_VIEWS.includes(raw) ? raw : "home";
}

function getInitialDarkState(): boolean {
  if (typeof document === "undefined") return false;
  return document.documentElement.classList.contains("dark");
}

function viewLabel(view: AppView): string {
  switch (view) {
    case "home":
      return "Home";
    case "translator":
      return "Translator";
    case "grammar":
      return "Grammar Checker";
    case "rewrite":
      return "AI Rewrite";
    case "transliteration":
      return "Transliteration";
    case "history":
      return "History";
    case "about":
      return "About Us";
    case "blog":
      return "Blog";
    case "privacy":
      return "Privacy Policy";
  }
}

export default function App() {
  const initialView = readViewFromHash();
  const [navStack, setNavStack] = useState<AppView[]>([initialView]);
  const [navIndex, setNavIndex] = useState<number>(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState<boolean>(() => getInitialDarkState());
  const [historyItems, setHistoryItems] = useState<RecentHistoryItem[]>(() =>
    loadAllHistory()
  );
  const [restoreItem, setRestoreItem] = useState<RecentHistoryItem | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const drawerRef = useRef<HTMLElement | null>(null);

  const activeView = navStack[navIndex] ?? "home";
  const canGoBack = navIndex > 0 || activeView !== "home";
  const canGoForward = navIndex < navStack.length - 1;

  // Close the 3-line menu when clicking/tapping anywhere outside the drawer or pressing Escape
  useEffect(() => {
    if (!menuOpen) return;

    function handleOutsidePointerDown(event: PointerEvent) {
      const target = event.target as Node | null;
      if (!target) return;
      if (
        drawerRef.current?.contains(target) ||
        menuButtonRef.current?.contains(target)
      ) {
        return;
      }
      setMenuOpen(false);
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }

    document.addEventListener("pointerdown", handleOutsidePointerDown, true);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handleOutsidePointerDown, true);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  // Keep localStorage history synced across tabs & tools
  useEffect(() => {
    const syncHistory = () => setHistoryItems(loadAllHistory());
    window.addEventListener(HISTORY_UPDATED_EVENT, syncHistory);
    window.addEventListener("storage", syncHistory);
    return () => {
      window.removeEventListener(HISTORY_UPDATED_EVENT, syncHistory);
      window.removeEventListener("storage", syncHistory);
    };
  }, []);

  // Sync browser hash changes (hardware back button / browser back & forward)
  useEffect(() => {
    function onHashChange() {
      const next = readViewFromHash();
      setNavStack((prev) => {
        const current = prev[navIndex];
        if (current === next) return prev;
        // Check if matching adjacent step
        if (navIndex > 0 && prev[navIndex - 1] === next) {
          setNavIndex(navIndex - 1);
          return prev;
        }
        if (navIndex < prev.length - 1 && prev[navIndex + 1] === next) {
          setNavIndex(navIndex + 1);
          return prev;
        }
        const trimmed = prev.slice(0, navIndex + 1);
        trimmed.push(next);
        setNavIndex(trimmed.length - 1);
        return trimmed;
      });
    }
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, [navIndex]);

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

  useEffect(() => {
    try {
      localStorage.setItem(LAST_VIEW_STORAGE_KEY, activeView);
    } catch {
      // Ignore storage failures
    }
  }, [activeView]);

  const syncHash = useCallback((view: AppView) => {
    if (typeof window === "undefined") return;
    const targetHash = view === "home" ? "" : `#${view}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  function navigateTo(view: AppView, itemToRestore?: RecentHistoryItem | null) {
    setMenuOpen(false);
    setRestoreItem(itemToRestore ? { ...itemToRestore } : null);

    if (view === activeView && !itemToRestore) {
      if (typeof window !== "undefined") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }

    if (view !== activeView) {
      const nextStack = [...navStack.slice(0, navIndex + 1), view];
      setNavStack(nextStack);
      setNavIndex(nextStack.length - 1);
    }
    syncHash(view);
  }

  function handleBack() {
    setMenuOpen(false);
    if (navIndex > 0) {
      const targetIdx = navIndex - 1;
      const targetView = navStack[targetIdx] ?? "home";
      setNavIndex(targetIdx);
      syncHash(targetView);
      return;
    }
    if (activeView !== "home") {
      navigateTo("home");
    }
  }

  function handleForward() {
    setMenuOpen(false);
    if (navIndex < navStack.length - 1) {
      const targetIdx = navIndex + 1;
      const targetView = navStack[targetIdx] ?? "home";
      setNavIndex(targetIdx);
      syncHash(targetView);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6EF] dark:bg-[#141210] text-[#171717] dark:text-[#F5F0E6] overflow-x-clip transition-colors duration-200">
      {/* Top Header Bar */}
      <header className="sticky top-0 z-30 bg-[#FAF6EF]/95 dark:bg-[#141210]/95 backdrop-blur-xs border-b border-[#E7E0D4] dark:border-[#2E2923] transition-colors duration-200">
        <div className="w-full flex items-stretch justify-between">
          {/* Left Brand Block + Phone/Tablet Back & Forward Controls */}
          <div className="flex items-center gap-2 sm:gap-3 border-r border-[#E7E0D4] dark:border-[#2E2923] px-3 sm:px-6 lg:px-8 py-2.5 sm:py-4 min-w-0">
            {/* Phone & Tablet Quick Back/Forward Navigation */}
            <div className="flex lg:hidden items-center gap-1 shrink-0">
              <button
                type="button"
                aria-label="Go back"
                disabled={!canGoBack}
                onClick={handleBack}
                className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#E2D9CA] dark:border-[#38322B] bg-white/80 dark:bg-[#1C1916] text-[#171717] dark:text-[#F5F0E6] disabled:opacity-35 disabled:cursor-not-allowed active:scale-95 transition-all cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Go forward"
                disabled={!canGoForward}
                onClick={handleForward}
                className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#E2D9CA] dark:border-[#38322B] bg-white/80 dark:bg-[#1C1916] text-[#171717] dark:text-[#F5F0E6] disabled:opacity-35 disabled:cursor-not-allowed active:scale-95 transition-all cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => navigateTo("home")}
              className="flex items-center gap-2 sm:gap-2.5 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00] rounded-lg min-h-[36px]"
            >
              <PixelLogoL className="w-6 h-6 sm:w-7 sm:h-7" />
              <span className="font-display text-[17.5px] sm:text-[21px] font-bold tracking-[-0.02em] text-[#171717] dark:text-[#F5F0E6]">
                LINGUAXX
              </span>
            </button>

            {activeView !== "home" && (
              <span className="hidden md:inline-flex lg:hidden items-center text-[12.5px] font-medium text-[#7A746A] dark:text-[#9A9184] truncate pl-1">
                / {viewLabel(activeView)}
              </span>
            )}
          </div>

          {/* Right Single Orange Theme Toggle + Animated 3-Line Menu Pill Button */}
          <div className="relative flex items-center gap-2 sm:gap-2.5 px-3 sm:px-6 lg:px-8 py-2.5 sm:py-3">
            {/* Minimal Circular Theme Toggle matching attached design */}
            <button
              type="button"
              aria-pressed={isDark}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              onClick={() => setIsDark((prev) => !prev)}
              className="group relative inline-flex items-center justify-center w-10 h-10 sm:w-9 sm:h-9 rounded-full border border-[#E2D9CA] dark:border-[#38322B] bg-[#FAF6EF] dark:bg-[#1C1916] text-[#171717] dark:text-[#F5F0E6] hover:bg-white dark:hover:bg-[#26211D] hover:border-[#D4CBB9] dark:hover:border-[#4A4239] active:scale-95 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer shrink-0 overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF6EF] dark:focus-visible:ring-offset-[#141210]"
            >
              <span className="relative w-4.5 h-4.5 flex items-center justify-center" aria-hidden="true">
                <Sun
                  strokeWidth={2.25}
                  className={`absolute w-4.5 h-4.5 text-[#171717] dark:text-[#F5F0E6] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    !isDark
                      ? "opacity-100 rotate-0 scale-100"
                      : "opacity-0 -rotate-90 scale-0"
                  }`}
                />
                <Moon
                  strokeWidth={2.25}
                  className={`absolute w-4 h-4 text-[#171717] dark:text-[#F5F0E6] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isDark
                      ? "opacity-100 rotate-0 scale-100"
                      : "opacity-0 rotate-90 scale-0"
                  }`}
                />
              </span>
            </button>

            <button
              ref={menuButtonRef}
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="group relative inline-flex items-center justify-center rounded-full border border-[#E2D9CA] dark:border-[#38322B] bg-[#FAF6EF] dark:bg-[#1C1916] w-11 h-10 sm:w-12 sm:h-9 hover:bg-white dark:hover:bg-[#26211D] hover:border-[#D4CBB9] dark:hover:border-[#4A4239] active:scale-95 transition-all duration-200 cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00]"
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

            {/* Animated Navigation Drawer with History & Recent Data */}
            {menuOpen && (
              <nav
                ref={drawerRef}
                aria-label="LINGUAXX tools navigation"
                className="animate-drawer-in absolute right-3 sm:right-6 lg:right-8 top-full mt-2.5 z-40 w-76 max-w-[calc(100vw-1.5rem)] max-h-[calc(100vh-5.5rem)] overflow-y-auto rounded-2xl bg-[#FDFBF7] dark:bg-[#1E1A17] border border-[#E2D9CA] dark:border-[#342E27] shadow-[0_16px_38px_rgba(20,18,14,0.16)] dark:shadow-[0_18px_42px_rgba(0,0,0,0.55)] p-2"
              >
                  <button
                    type="button"
                    onClick={() => navigateTo("home")}
                    className={`w-full flex items-center gap-3 rounded-xl px-3.5 py-2.5 min-h-[44px] sm:min-h-[40px] text-[14px] font-medium transition-all duration-150 cursor-pointer ${
                      activeView === "home"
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
                    onClick={() => navigateTo("translator")}
                    className={`w-full flex items-center gap-3 rounded-xl px-3.5 py-2.5 min-h-[44px] sm:min-h-[40px] text-[14px] font-medium transition-all duration-150 cursor-pointer ${
                      activeView === "translator"
                        ? "bg-[#FFF4E5] dark:bg-[#2F2316] text-[#C2410C] dark:text-[#FBBF24] font-semibold"
                        : "text-[#171717] dark:text-[#F5F0E6] hover:bg-white dark:hover:bg-[#27221E]"
                    }`}
                  >
                    <Globe className="w-4 h-4 shrink-0" />
                    <span>Translator</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => navigateTo("grammar")}
                    className={`w-full flex items-center gap-3 rounded-xl px-3.5 py-2.5 min-h-[44px] sm:min-h-[40px] text-[14px] font-medium transition-all duration-150 cursor-pointer ${
                      activeView === "grammar"
                        ? "bg-[#FFF4E5] dark:bg-[#2F2316] text-[#C2410C] dark:text-[#FBBF24] font-semibold"
                        : "text-[#171717] dark:text-[#F5F0E6] hover:bg-white dark:hover:bg-[#27221E]"
                    }`}
                  >
                    <Check className="w-4 h-4 shrink-0 text-[#7C8C38] dark:text-[#A3B84C]" />
                    <span>Grammar Checker</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => navigateTo("rewrite")}
                    className={`w-full flex items-center gap-3 rounded-xl px-3.5 py-2.5 min-h-[44px] sm:min-h-[40px] text-[14px] font-medium transition-all duration-150 cursor-pointer ${
                      activeView === "rewrite"
                        ? "bg-[#FFF4E5] dark:bg-[#2F2316] text-[#C2410C] dark:text-[#FBBF24] font-semibold"
                        : "text-[#171717] dark:text-[#F5F0E6] hover:bg-white dark:hover:bg-[#27221E]"
                    }`}
                  >
                    <PenLine className="w-4 h-4 shrink-0 text-[#F59E0B]" />
                    <span>AI Rewrite</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => navigateTo("transliteration")}
                    className={`w-full flex items-center gap-3 rounded-xl px-3.5 py-2.5 min-h-[44px] sm:min-h-[40px] text-[14px] font-medium transition-all duration-150 cursor-pointer ${
                      activeView === "transliteration"
                        ? "bg-[#FFF4E5] dark:bg-[#2F2316] text-[#C2410C] dark:text-[#FBBF24] font-semibold"
                        : "text-[#171717] dark:text-[#F5F0E6] hover:bg-white dark:hover:bg-[#27221E]"
                    }`}
                  >
                    <Languages className="w-4 h-4 shrink-0" />
                    <span>Transliteration</span>
                  </button>

                  <div className="my-1.5 border-t border-[#EDE6D8] dark:border-[#2E2822]" />

                  {/* History Option in 3-line Menu */}
                  <button
                    type="button"
                    onClick={() => navigateTo("history")}
                    className={`w-full flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 min-h-[44px] sm:min-h-[40px] text-[14px] font-medium transition-all duration-150 cursor-pointer ${
                      activeView === "history"
                        ? "bg-[#FFF4E5] dark:bg-[#2F2316] text-[#C2410C] dark:text-[#FBBF24] font-semibold"
                        : "text-[#171717] dark:text-[#F5F0E6] hover:bg-white dark:hover:bg-[#27221E]"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <History className="w-4 h-4 shrink-0 text-[#EA580C] dark:text-[#FBBF24]" />
                      <span>History</span>
                    </span>
                    <span className="font-mono-tabular text-[11.5px] font-semibold px-2 py-0.5 rounded-full bg-[#FFF4E5] dark:bg-[#2F2316] text-[#C2410C] dark:text-[#FBBF24]">
                      {historyItems.length}
                    </span>
                  </button>

                  {/* Quick Recent Data Preview & Clear right inside 3-line Menu */}
                  <div className="mt-1.5 rounded-xl bg-white/80 dark:bg-[#171411] border border-[#EDE6D8] dark:border-[#2E2822] p-2.5 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11.5px] font-semibold text-[#5F5B54] dark:text-[#ABA396]">
                        Recent data
                      </span>
                      {historyItems.length > 0 && (
                        <button
                          type="button"
                          onClick={() => clearAllHistory()}
                          className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#B91C1C] dark:text-[#FCA5A5] hover:underline cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" />
                          Clear
                        </button>
                      )}
                    </div>

                    {historyItems.length === 0 ? (
                      <p className="text-[12px] text-[#8A847A] dark:text-[#756D62] py-1">
                        No recent history saved yet.
                      </p>
                    ) : (
                      <div className="space-y-1.5">
                        {historyItems.slice(0, 3).map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => navigateTo(item.tool, item)}
                            className="w-full text-left rounded-lg bg-[#FAF6EF] dark:bg-[#211D19] hover:bg-[#FFF4E5] dark:hover:bg-[#2A2218] px-2.5 py-1.5 transition-colors cursor-pointer"
                          >
                            <div className="text-[11px] font-semibold text-[#EA580C] dark:text-[#FBBF24] truncate">
                              {item.title}
                            </div>
                            <div className="text-[12px] text-[#171717] dark:text-[#F5F0E6] truncate">
                              {item.outputText || item.inputText}
                            </div>
                          </button>
                        ))}

                        {historyItems.length > 3 && (
                          <button
                            type="button"
                            onClick={() => navigateTo("history")}
                            className="w-full text-center text-[12px] font-semibold text-[#EA580C] dark:text-[#FBBF24] py-1 hover:underline cursor-pointer"
                          >
                            View all {historyItems.length} items →
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </nav>
            )}
          </div>
        </div>
      </header>

      {/* Full-viewport backdrop outside header (not trapped by backdrop-blur containing block) */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/5 dark:bg-black/30 backdrop-blur-[1px]"
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Main Content */}
      <main className="flex-1">
        {activeView === "home" && (
          <LandingView onSelectTool={(tool) => navigateTo(tool)} />
        )}
        {activeView === "history" && (
          <HistoryView
            onBack={handleBack}
            onOpenTool={(tool) => navigateTo(tool)}
            onRestoreItem={(item) => navigateTo(item.tool, item)}
          />
        )}
        {(activeView === "about" ||
          activeView === "blog" ||
          activeView === "privacy") && (
          <InfoPagesView
            page={activeView}
            onBack={handleBack}
            onOpenTool={(tool) => navigateTo(tool)}
            onNavigatePage={(page) => navigateTo(page)}
          />
        )}
        {(activeView === "translator" ||
          activeView === "grammar" ||
          activeView === "rewrite" ||
          activeView === "transliteration") && (
          <ToolWorkspace
            key={activeView}
            activeTool={activeView}
            restoreItem={restoreItem}
            onSelectTool={(tool) => navigateTo(tool)}
            onBack={handleBack}
          />
        )}
      </main>

      {/* Footer (extra bottom space on phone & tablet for bottom navigation dock) */}
      <footer className="bg-[#FAF6EF] dark:bg-[#141210] transition-colors duration-200 pb-20 lg:pb-0">
        {/* Multi-Column Brand, Navigate & Features Footer Section */}
        <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 py-9 sm:py-12 border-b border-[#E7E0D4] dark:border-[#2E2923]">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10">
            {/* Brand Column keeping existing PixelLogoL and LINGUAXX name */}
            <div className="md:col-span-6 space-y-3">
              <button
                type="button"
                onClick={() => navigateTo("home")}
                className="inline-flex items-center gap-2.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00] rounded-lg"
              >
                <PixelLogoL className="w-7 h-7" />
                <span className="font-display text-[20px] sm:text-[21px] font-bold tracking-[-0.02em] text-[#171717] dark:text-[#F5F0E6]">
                  LINGUAXX
                </span>
              </button>

              <p className="text-[14px] sm:text-[14.5px] leading-[1.6] text-[#5F5B54] dark:text-[#ABA396] max-w-xs">
                Words without barriers.
                <br />
                A smarter way to translate, correct, rewrite and transliterate.
              </p>
            </div>

            {/* Navigate Column (including Privacy Policy moved from Resources) */}
            <div className="md:col-span-3 space-y-3">
              <h2 className="font-display text-[15px] font-bold text-[#171717] dark:text-[#F5F0E6]">
                Navigate
              </h2>
              <ul className="space-y-2 text-[14px]">
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo("home")}
                    className={`transition-colors cursor-pointer ${
                      activeView === "home"
                        ? "text-[#EA580C] dark:text-[#FBBF24] font-semibold"
                        : "text-[#5F5B54] dark:text-[#ABA396] hover:text-[#171717] dark:hover:text-[#F5F0E6]"
                    }`}
                  >
                    Home
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo("about")}
                    className={`transition-colors cursor-pointer ${
                      activeView === "about"
                        ? "text-[#EA580C] dark:text-[#FBBF24] font-semibold"
                        : "text-[#5F5B54] dark:text-[#ABA396] hover:text-[#171717] dark:hover:text-[#F5F0E6]"
                    }`}
                  >
                    About Us
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo("blog")}
                    className={`transition-colors cursor-pointer ${
                      activeView === "blog"
                        ? "text-[#EA580C] dark:text-[#FBBF24] font-semibold"
                        : "text-[#5F5B54] dark:text-[#ABA396] hover:text-[#171717] dark:hover:text-[#F5F0E6]"
                    }`}
                  >
                    Blog
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo("privacy")}
                    className={`transition-colors cursor-pointer ${
                      activeView === "privacy"
                        ? "text-[#EA580C] dark:text-[#FBBF24] font-semibold"
                        : "text-[#5F5B54] dark:text-[#ABA396] hover:text-[#171717] dark:hover:text-[#F5F0E6]"
                    }`}
                  >
                    Privacy Policy
                  </button>
                </li>
              </ul>
            </div>

            {/* Features Column */}
            <div className="md:col-span-3 space-y-3">
              <h2 className="font-display text-[15px] font-bold text-[#171717] dark:text-[#F5F0E6]">
                Features
              </h2>
              <ul className="space-y-2 text-[14px]">
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo("translator")}
                    className={`transition-colors cursor-pointer ${
                      activeView === "translator"
                        ? "text-[#EA580C] dark:text-[#FBBF24] font-semibold"
                        : "text-[#5F5B54] dark:text-[#ABA396] hover:text-[#171717] dark:hover:text-[#F5F0E6]"
                    }`}
                  >
                    Translator
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo("grammar")}
                    className={`transition-colors cursor-pointer ${
                      activeView === "grammar"
                        ? "text-[#EA580C] dark:text-[#FBBF24] font-semibold"
                        : "text-[#5F5B54] dark:text-[#ABA396] hover:text-[#171717] dark:hover:text-[#F5F0E6]"
                    }`}
                  >
                    Grammar Checker
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo("rewrite")}
                    className={`transition-colors cursor-pointer ${
                      activeView === "rewrite"
                        ? "text-[#EA580C] dark:text-[#FBBF24] font-semibold"
                        : "text-[#5F5B54] dark:text-[#ABA396] hover:text-[#171717] dark:hover:text-[#F5F0E6]"
                    }`}
                  >
                    AI Rewrite
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo("transliteration")}
                    className={`transition-colors cursor-pointer ${
                      activeView === "transliteration"
                        ? "text-[#EA580C] dark:text-[#FBBF24] font-semibold"
                        : "text-[#5F5B54] dark:text-[#ABA396] hover:text-[#171717] dark:hover:text-[#F5F0E6]"
                    }`}
                  >
                    Transliteration
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Star Bar */}
        <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 py-5 sm:py-6 flex items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-4 min-w-0">
            <button
              type="button"
              onClick={() => navigateTo("home")}
              className="flex items-center gap-2 cursor-pointer shrink-0"
            >
              <PixelLogoL className="w-6 h-6" />
              <span className="font-display text-[16px] sm:text-[17px] font-bold tracking-[-0.02em] text-[#171717] dark:text-[#F5F0E6]">
                LINGUAXX
              </span>
            </button>

            <span className="h-4 sm:h-5 w-px bg-[#D7CFC1] dark:bg-[#38322B] shrink-0" aria-hidden="true" />

            <span className="text-[12.5px] sm:text-[13px] text-[#5F5B54] dark:text-[#ABA396]">
              © 2026 LINGUAXX. All rights reserved.
            </span>
          </div>

          <PixelFourPointStar className="w-6 h-6 sm:w-7 sm:h-7 shrink-0" />
        </div>
      </footer>

      {/* Sticky Phone & Tablet Bottom Navigation Dock */}
      <nav
        aria-label="Phone and tablet navigation"
        className="fixed bottom-0 inset-x-0 z-30 lg:hidden bg-[#FAF6EF]/95 dark:bg-[#141210]/95 backdrop-blur-md border-t border-[#E7E0D4] dark:border-[#2E2923] pb-[env(safe-area-inset-bottom)]"
      >
        <div className="grid grid-cols-7 items-stretch h-15 sm:h-16 px-1 sm:px-4">
          <button
            type="button"
            disabled={!canGoBack}
            onClick={handleBack}
            className="flex flex-col items-center justify-center gap-0.5 text-[9.5px] sm:text-[11px] font-medium text-[#5F5B54] dark:text-[#ABA396] disabled:opacity-35 disabled:cursor-not-allowed active:scale-95 transition-all cursor-pointer px-0.5"
          >
            <ArrowLeft className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
            <span className="whitespace-nowrap">Back</span>
          </button>

          <button
            type="button"
            onClick={() => navigateTo("home")}
            className={`flex flex-col items-center justify-center gap-0.5 text-[9.5px] sm:text-[11px] font-medium transition-colors cursor-pointer px-0.5 ${
              activeView === "home"
                ? "text-[#EA580C] dark:text-[#FBBF24] font-semibold"
                : "text-[#5F5B54] dark:text-[#ABA396]"
            }`}
          >
            <Home className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
            <span className="whitespace-nowrap">Home</span>
          </button>

          <button
            type="button"
            onClick={() => navigateTo("translator")}
            className={`flex flex-col items-center justify-center gap-0.5 text-[9.5px] sm:text-[11px] font-medium transition-colors cursor-pointer px-0.5 ${
              activeView === "translator"
                ? "text-[#EA580C] dark:text-[#FBBF24] font-semibold"
                : "text-[#5F5B54] dark:text-[#ABA396]"
            }`}
          >
            <Globe className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
            <span className="whitespace-nowrap">Translate</span>
          </button>

          <button
            type="button"
            onClick={() => navigateTo("grammar")}
            className={`flex flex-col items-center justify-center gap-0.5 text-[9.5px] sm:text-[11px] font-medium transition-colors cursor-pointer px-0.5 ${
              activeView === "grammar"
                ? "text-[#EA580C] dark:text-[#FBBF24] font-semibold"
                : "text-[#5F5B54] dark:text-[#ABA396]"
            }`}
          >
            <Check className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
            <span className="whitespace-nowrap">Grammar</span>
          </button>

          <button
            type="button"
            onClick={() => navigateTo("rewrite")}
            className={`flex flex-col items-center justify-center gap-0.5 text-[9.5px] sm:text-[11px] font-medium transition-colors cursor-pointer px-0.5 ${
              activeView === "rewrite"
                ? "text-[#EA580C] dark:text-[#FBBF24] font-semibold"
                : "text-[#5F5B54] dark:text-[#ABA396]"
            }`}
          >
            <PenLine className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
            <span className="whitespace-nowrap">Rewrite</span>
          </button>

          <button
            type="button"
            onClick={() => navigateTo("transliteration")}
            className={`flex flex-col items-center justify-center gap-0.5 text-[9.5px] sm:text-[11px] font-medium transition-colors cursor-pointer px-0.5 ${
              activeView === "transliteration"
                ? "text-[#EA580C] dark:text-[#FBBF24] font-semibold"
                : "text-[#5F5B54] dark:text-[#ABA396]"
            }`}
          >
            <Languages className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
            <span className="whitespace-nowrap">Script</span>
          </button>

          <button
            type="button"
            onClick={() => navigateTo("history")}
            className={`relative flex flex-col items-center justify-center gap-0.5 text-[9.5px] sm:text-[11px] font-medium transition-colors cursor-pointer px-0.5 ${
              activeView === "history"
                ? "text-[#EA580C] dark:text-[#FBBF24] font-semibold"
                : "text-[#5F5B54] dark:text-[#ABA396]"
            }`}
          >
            <span className="relative">
              <History className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
              {historyItems.length > 0 && (
                <span className="absolute -top-1 -right-2 min-w-[14px] h-[14px] px-1 rounded-full bg-[#FF7A00] text-white text-[9px] font-bold flex items-center justify-center leading-none">
                  {historyItems.length > 9 ? "9+" : historyItems.length}
                </span>
              )}
            </span>
            <span className="whitespace-nowrap">History</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
