import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Globe,
  History,
  Languages,
  PenLine,
  Trash2,
} from "lucide-react";
import {
  clearAllHistory,
  HISTORY_UPDATED_EVENT,
  loadAllHistory,
  removeHistoryItem,
  type HistoryToolId,
  type RecentHistoryItem,
} from "../lib/history";
import {
  FloatingBalloonsSky,
  PixelCastleTerrain,
  PixelFlag,
} from "./PixelArt";

interface HistoryViewProps {
  onBack: () => void;
  onRestoreItem: (item: RecentHistoryItem) => void;
  onOpenTool: (tool: HistoryToolId) => void;
}

const TOOL_LABELS: Record<HistoryToolId, string> = {
  translator: "Translator",
  grammar: "Grammar",
  rewrite: "AI Rewrite",
  transliteration: "Transliteration",
};

function ToolBadgeIcon({ tool }: { tool: HistoryToolId }) {
  switch (tool) {
    case "translator":
      return <Globe className="w-3.5 h-3.5 text-[#171717] dark:text-[#F5F0E6]" />;
    case "grammar":
      return <Check className="w-3.5 h-3.5 text-[#7C8C38] dark:text-[#A3B84C]" />;
    case "rewrite":
      return <PenLine className="w-3.5 h-3.5 text-[#F59E0B]" />;
    case "transliteration":
      return <Languages className="w-3.5 h-3.5 text-[#EA580C] dark:text-[#FBBF24]" />;
  }
}

function formatRelativeTime(ts: number): string {
  const diff = Math.max(0, Date.now() - ts);
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return new Date(ts).toLocaleDateString();
}

export function HistoryView({
  onBack,
  onRestoreItem,
  onOpenTool,
}: HistoryViewProps) {
  const [items, setItems] = useState<RecentHistoryItem[]>(() => loadAllHistory());
  const [filter, setFilter] = useState<"all" | HistoryToolId>("all");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    const sync = () => setItems(loadAllHistory());
    window.addEventListener(HISTORY_UPDATED_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(HISTORY_UPDATED_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const filteredItems = useMemo(() => {
    if (filter === "all") return items;
    return items.filter((item) => item.tool === filter);
  }, [items, filter]);

  function handleCopy(id: string, text: string) {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1600);
  }

  function handleClearAll() {
    clearAllHistory();
    setItems([]);
  }

  function handleRemoveOne(id: string) {
    setItems(removeHistoryItem(id));
  }

  return (
    <div className="animate-panel-in">
      {/* Sky Banner matching all tool pages */}
      <section className="relative overflow-hidden border-b border-[#E7E0D4] dark:border-[#2E2923]">
        <FloatingBalloonsSky variant="banner" />

        <div className="relative w-full px-4 sm:px-6 lg:px-10 xl:px-12 pt-5 sm:pt-7 pb-10 sm:pb-12">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-5 border-b border-[#E7E0D4]/80 dark:border-[#2E2923]">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 min-h-[40px] text-[13.5px] font-semibold text-[#5F5B54] dark:text-[#ABA396] hover:text-[#171717] dark:hover:text-[#F5F0E6] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>

            {items.length > 0 && (
              <button
                type="button"
                onClick={handleClearAll}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#FEF2F2] dark:bg-[#2B1616] border border-[#FECACA] dark:border-[#6B2626] px-4 py-2 min-h-[40px] text-[13px] font-semibold text-[#B91C1C] dark:text-[#FCA5A5] hover:bg-[#FEE2E2] dark:hover:bg-[#3A1B1B] transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear all history</span>
              </button>
            )}
          </div>

          <div className="max-w-2xl pr-16 sm:pr-44">
            <div className="flex items-center gap-2 mb-2">
              <PixelFlag className="w-5 h-5" />
              <span className="text-[12.5px] font-semibold tracking-wide text-[#EA580C] dark:text-[#FBBF24]">
                Saved Locally
              </span>
            </div>
            <h1 className="font-display text-[clamp(1.625rem,4.2vw,2.35rem)] leading-[1.08] font-bold tracking-[-0.025em] text-[#171717] dark:text-[#F5F0E6]">
              Recent History
            </h1>
            <p className="mt-2 text-[14px] sm:text-[15.5px] leading-[1.48] text-[#5E5A53] dark:text-[#ABA396]">
              Your recent translations, grammar checks, rewrites, and transliterations saved right in this browser.
            </p>
          </div>
        </div>
      </section>

      {/* History List Container */}
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 py-6 sm:py-9 space-y-5">
        {/* Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: "all", label: `All (${items.length})` },
                { id: "translator", label: "Translator" },
                { id: "grammar", label: "Grammar" },
                { id: "rewrite", label: "AI Rewrite" },
                { id: "transliteration", label: "Transliteration" },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`rounded-full px-3.5 py-2 sm:py-1.5 min-h-[40px] sm:min-h-[34px] text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? "bg-[#171717] dark:bg-[#FF7A00] text-white dark:text-[#141210] font-semibold"
                      : "bg-[#FDFBF7] dark:bg-[#1C1916] border border-[#E7E0D4] dark:border-[#342E27] text-[#5F5B54] dark:text-[#ABA396] hover:border-[#D4CBB9] dark:hover:border-[#4A4239] hover:text-[#171717] dark:hover:text-[#F5F0E6]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {items.length > 0 && (
            <span className="font-mono-tabular text-[12.5px] text-[#7A746A] dark:text-[#9A9184]">
              Showing {filteredItems.length} of {items.length} saved items
            </span>
          )}
        </div>

        {/* Empty State */}
        {filteredItems.length === 0 ? (
          <div className="rounded-2xl bg-[#FDFBF7] dark:bg-[#1C1916] border border-[#EAE3D6] dark:border-[#2E2923] px-5 py-12 text-center space-y-4">
            <div className="mx-auto w-12 h-12 rounded-2xl bg-[#FFF4E5] dark:bg-[#2F2316] flex items-center justify-center text-[#EA580C] dark:text-[#FBBF24]">
              <History className="w-6 h-6" />
            </div>
            <div className="space-y-1 max-w-md mx-auto">
              <h2 className="font-display text-[18px] font-bold text-[#171717] dark:text-[#F5F0E6]">
                {items.length === 0 ? "No recent history yet" : "No entries in this tool"}
              </h2>
              <p className="text-[13.5px] text-[#5F5B54] dark:text-[#ABA396]">
                {items.length === 0
                  ? "Use Translator, Grammar Checker, AI Rewrite, or Transliteration and your recent results will appear here automatically."
                  : "Try switching filters or open a tool to create a new entry."}
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
              {(["translator", "grammar", "rewrite", "transliteration"] as HistoryToolId[]).map(
                (t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => onOpenTool(t)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white dark:bg-[#231F1B] border border-[#E7E0D4] dark:border-[#342E27] px-4 py-2 min-h-[40px] text-[13px] font-medium text-[#171717] dark:text-[#F5F0E6] hover:border-[#FF7A00] transition-colors cursor-pointer"
                  >
                    <ToolBadgeIcon tool={t} />
                    <span>{TOOL_LABELS[t]}</span>
                  </button>
                )
              )}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl bg-[#FDFBF7] dark:bg-[#1C1916] border border-[#EAE3D6] dark:border-[#2E2923] p-4 sm:p-5 shadow-[0_2px_10px_rgba(20,18,14,0.03)] dark:shadow-[0_4px_16px_rgba(0,0,0,0.28)] flex flex-col justify-between gap-3"
              >
                <div className="space-y-2.5">
                  {/* Card Top Meta */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="inline-flex items-center gap-1.5 rounded-lg bg-white dark:bg-[#231F1B] border border-[#EAE3D6] dark:border-[#342E27] px-2.5 py-1 text-[12px] font-semibold text-[#171717] dark:text-[#F5F0E6] shrink-0">
                        <ToolBadgeIcon tool={item.tool} />
                        <span>{TOOL_LABELS[item.tool]}</span>
                      </span>
                      <span className="text-[12.5px] font-medium text-[#EA580C] dark:text-[#FBBF24] truncate">
                        {item.title}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 text-[11.5px] text-[#7A746A] dark:text-[#9A9184] shrink-0">
                      <Clock className="w-3 h-3" />
                      {formatRelativeTime(item.timestamp)}
                    </span>
                  </div>

                  {/* Input & Output Preview */}
                  <div className="space-y-2 rounded-xl bg-white dark:bg-[#231F1B] border border-[#F0EAE0] dark:border-[#342E27] p-3">
                    <p className="text-[13px] text-[#5F5B54] dark:text-[#ABA396] line-clamp-2 whitespace-pre-wrap">
                      {item.inputText}
                    </p>
                    <div className="border-t border-[#F3EFE6] dark:border-[#2E2923] pt-2">
                      <p className="text-[14.5px] font-medium text-[#171717] dark:text-[#F5F0E6] line-clamp-3 whitespace-pre-wrap">
                        {item.outputText}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => onRestoreItem(item)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#171717] dark:bg-[#FF7A00] px-3.5 py-2 min-h-[38px] text-[12.5px] font-semibold text-white dark:text-[#141210] hover:bg-[#2A2A2A] dark:hover:bg-[#FB923C] transition-colors cursor-pointer"
                  >
                    <span>Open in {TOOL_LABELS[item.tool]}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleCopy(item.id, item.outputText)}
                      className="inline-flex items-center gap-1 rounded-xl bg-white dark:bg-[#231F1B] border border-[#E7E0D4] dark:border-[#342E27] px-3 py-2 min-h-[38px] text-[12.5px] font-medium text-[#5F5B54] dark:text-[#D5CEC2] hover:text-[#171717] dark:hover:text-[#F5F0E6] transition-colors cursor-pointer"
                    >
                      {copiedId === item.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#16A34A] dark:text-[#4ADE80]" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          Copy
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      aria-label="Delete history item"
                      onClick={() => handleRemoveOne(item.id)}
                      className="inline-flex items-center justify-center rounded-xl bg-white dark:bg-[#231F1B] border border-[#E7E0D4] dark:border-[#342E27] w-9 h-9 text-[#7A746A] dark:text-[#9A9184] hover:text-[#DC2626] dark:hover:text-[#F87171] hover:border-[#FECACA] dark:hover:border-[#6B2626] transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Lower Decorative Pixel Landscape */}
      <section className="pt-4 sm:pt-8 border-b border-[#E7E0D4] dark:border-[#2E2923]">
        <PixelCastleTerrain />
      </section>
    </div>
  );
}
