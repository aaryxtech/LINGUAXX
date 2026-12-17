import React, { useEffect, useMemo, useState } from "react";
import { ArrowLeftRight, Check, Copy, Loader2, X } from "lucide-react";
import { NATIVE_SCRIPTS } from "../../data/languages";
import { postToolApi } from "../../lib/api";
import {
  addHistoryItem,
  loadDraft,
  saveDraft,
  type RecentHistoryItem,
} from "../../lib/history";
import { TransliterationCardIcon } from "../PixelArt";

interface WordMapItem {
  source: string;
  target: string;
  pronunciation: string;
}

interface TransliterationResult {
  transliteratedText: string;
  phoneticGuide: string;
  wordMap: WordMapItem[];
}

export function TransliterationTool({
  restoreItem,
}: {
  restoreItem?: RecentHistoryItem | null;
}) {
  const initialDraft = loadDraft("transliteration", {
    selectedScriptId: NATIVE_SCRIPTS[0].id,
    direction: "to-native" as "to-native" | "to-latin",
    text: "",
  });

  const [selectedScriptId, setSelectedScriptId] = useState(initialDraft.selectedScriptId);
  const [direction, setDirection] = useState<"to-native" | "to-latin">(
    initialDraft.direction
  );
  const [text, setText] = useState(initialDraft.text);
  const [result, setResult] = useState<TransliterationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const activeScript = useMemo(
    () => NATIVE_SCRIPTS.find((s) => s.id === selectedScriptId) || NATIVE_SCRIPTS[0],
    [selectedScriptId]
  );

  useEffect(() => {
    saveDraft("transliteration", { selectedScriptId, direction, text });
  }, [selectedScriptId, direction, text]);

  useEffect(() => {
    if (!restoreItem || restoreItem.tool !== "transliteration") return;
    setText(restoreItem.inputText);
    if (restoreItem.meta?.scriptId) {
      setSelectedScriptId(restoreItem.meta.scriptId);
    }
    if (restoreItem.meta?.direction) {
      setDirection(restoreItem.meta.direction);
    }
    setResult({
      transliteratedText: restoreItem.outputText,
      phoneticGuide: restoreItem.meta?.phoneticGuide || "",
      wordMap: [],
    });
    setError(null);
  }, [restoreItem]);

  async function handleTransliterate() {
    if (!text.trim()) {
      setError("Please enter text to transliterate.");
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const data = await postToolApi<TransliterationResult>("/api/transliterate", {
        text,
        targetScript: selectedScriptId,
        direction,
      });
      setResult(data);
      addHistoryItem({
        tool: "transliteration",
        title:
          direction === "to-native"
            ? `Latin → ${selectedScriptId}`
            : `${selectedScriptId} → Latin`,
        inputText: text.trim(),
        outputText: data.transliteratedText,
        meta: {
          scriptId: selectedScriptId,
          direction,
          phoneticGuide: data.phoneticGuide,
        },
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to transliterate.");
    } finally {
      setLoading(false);
    }
  }

  function handleLoadSample() {
    setText(
      direction === "to-native"
        ? activeScript.sampleRomanized
        : activeScript.sampleNative
    );
    setResult(null);
    setError(null);
  }

  function handleToggleDirection() {
    const nextDir = direction === "to-native" ? "to-latin" : "to-native";
    setDirection(nextDir);
    if (result?.transliteratedText) {
      setText(result.transliteratedText);
      setResult(null);
    }
  }

  function handleCopy() {
    if (!result?.transliteratedText) return;
    navigator.clipboard.writeText(result.transliteratedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <TransliterationCardIcon />
          <div>
            <h1 className="font-display text-[24px] sm:text-[28px] font-bold tracking-[-0.02em] text-[#171717] dark:text-[#F5F0E6]">
              Transliteration
            </h1>
            <p className="text-[14px] text-[#5F5B54] dark:text-[#ABA396]">
              Convert phonetic text directly into native scripts, or romanize native scripts.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleLoadSample}
          className="rounded-full bg-[#FDFBF7] dark:bg-[#1E1A17] border border-[#E7E0D4] dark:border-[#342E27] px-3.5 py-1.5 text-[12.5px] font-medium text-[#4A463F] dark:text-[#D5CEC2] hover:border-[#D4CBB9] dark:hover:border-[#4B4238] hover:bg-white dark:hover:bg-[#26211D] transition-colors cursor-pointer"
        >
          Try sample for {activeScript.id.split(" ")[0]}
        </button>
      </div>

      <div className="rounded-2xl bg-[#FDFBF7] dark:bg-[#1C1916] border border-[#EAE3D6] dark:border-[#2E2923] p-4 sm:p-5 shadow-[0_2px_10px_rgba(20,18,14,0.03)] dark:shadow-[0_4px_18px_rgba(0,0,0,0.28)] space-y-4">
        {/* Controls Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-[#EDE6D8] dark:border-[#2E2923]">
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 min-w-0">
            <select
              aria-label="Target script"
              value={selectedScriptId}
              onChange={(e) => {
                setSelectedScriptId(e.target.value);
                setResult(null);
              }}
              className="w-full sm:w-auto max-w-full rounded-xl bg-white dark:bg-[#231F1B] border border-[#E7E0D4] dark:border-[#342E27] px-3.5 py-2.5 sm:py-2 min-h-[44px] sm:min-h-[40px] text-[14px] font-semibold text-[#171717] dark:text-[#F5F0E6] focus:outline-none focus:border-[#FF7A00]"
            >
              {NATIVE_SCRIPTS.map((script) => (
                <option key={script.id} value={script.id}>
                  {script.label}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={handleToggleDirection}
              className="w-full sm:w-auto inline-flex items-center justify-between sm:justify-center gap-2 rounded-xl bg-white dark:bg-[#231F1B] border border-[#E7E0D4] dark:border-[#342E27] px-3.5 py-2.5 sm:py-2 min-h-[44px] sm:min-h-[40px] text-[13px] font-medium text-[#171717] dark:text-[#F5F0E6] hover:border-[#D4CBB9] dark:hover:border-[#4A4239] transition-colors cursor-pointer min-w-0"
            >
              <span className="truncate">
                {direction === "to-native"
                  ? "Latin (Phonetic) → Native Script"
                  : "Native Script → Latin (Romanized)"}
              </span>
              <ArrowLeftRight className="w-3.5 h-3.5 text-[#F97316] shrink-0" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleTransliterate}
            disabled={loading || !text.trim()}
            className="w-full md:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#171717] dark:bg-[#FF7A00] px-5 py-2.5 min-h-[44px] text-[14px] font-semibold text-white dark:text-[#141210] hover:bg-[#2A2A2A] dark:hover:bg-[#FB923C] disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Converting...</span>
              </>
            ) : (
              <span>Convert Script</span>
            )}
          </button>
        </div>

        {/* Input / Output Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-[#EDE6D8] dark:divide-[#2E2923]">
          <div className="pb-4 lg:pb-0 lg:pr-5 flex flex-col">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[12px] font-semibold text-[#7A746A] dark:text-[#9A9184]">
                {direction === "to-native"
                  ? "Phonetic Latin input"
                  : `${activeScript.id} input`}
              </span>
              {text && (
                <button
                  type="button"
                  onClick={() => {
                    setText("");
                    setResult(null);
                    setError(null);
                  }}
                  className="inline-flex items-center gap-1 text-[12px] text-[#7A746A] dark:text-[#9A9184] hover:text-[#171717] dark:hover:text-[#F5F0E6] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                  Clear
                </button>
              )}
            </div>

            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder={
                direction === "to-native"
                  ? `Type phonetically (e.g. "${activeScript.sampleRomanized}")`
                  : `Paste native script text (e.g. "${activeScript.sampleNative}")`
              }
              rows={6}
              className="w-full resize-none bg-transparent text-[16px] leading-[1.6] text-[#171717] dark:text-[#F5F0E6] placeholder:text-[#9A9387] dark:placeholder:text-[#756D62] focus:outline-none"
            />
          </div>

          <div className="pt-4 lg:pt-0 lg:pl-5 flex flex-col justify-between min-h-[180px]">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[12px] font-semibold text-[#7A746A] dark:text-[#9A9184]">
                  {direction === "to-native"
                    ? `${activeScript.id} output`
                    : "Romanized Latin output"}
                </span>
                {result?.transliteratedText && (
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[12px] font-medium text-[#5F5B54] dark:text-[#D5CEC2] hover:bg-[#FAF6EF] dark:hover:bg-[#26211D] hover:text-[#171717] dark:hover:text-[#F5F0E6] cursor-pointer"
                  >
                    {copied ? (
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
                )}
              </div>

              {error && (
                <div className="rounded-xl bg-[#FEF2F2] dark:bg-[#2B1616] border border-[#FECACA] dark:border-[#6B2626] px-4 py-3 text-[13.5px] text-[#B91C1C] dark:text-[#FCA5A5]">
                  {error}
                </div>
              )}

              {!error && loading && (
                <div className="space-y-2.5 py-2 animate-pulse">
                  <div className="h-5 bg-[#EDE6D8] dark:bg-[#2C2620] rounded w-3/4" />
                  <div className="h-4 bg-[#EDE6D8] dark:bg-[#2C2620] rounded w-1/2" />
                </div>
              )}

              {!error && !loading && result && (
                <div className="space-y-3">
                  <p className="text-[20px] leading-[1.6] font-medium text-[#171717] dark:text-[#F5F0E6] whitespace-pre-wrap">
                    {result.transliteratedText}
                  </p>
                  {result.phoneticGuide && (
                    <p className="text-[13.5px] text-[#EA580C] dark:text-[#FBBF24]">
                      Reading guide: {result.phoneticGuide}
                    </p>
                  )}
                </div>
              )}

              {!error && !loading && !result && (
                <p className="text-[15px] text-[#9A9387] dark:text-[#756D62] py-4">
                  Converted native script and word-by-word phonetics will appear here.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Word-by-word Breakdown */}
        {result && result.wordMap.length > 0 && (
          <div className="pt-4 border-t border-[#EDE6D8] dark:border-[#2E2923]">
            <h3 className="text-[12.5px] font-semibold text-[#5F5B54] dark:text-[#ABA396] mb-2.5">
              Word-by-word breakdown
            </h3>
            <div className="flex flex-wrap gap-2">
              {result.wordMap.map((item, idx) => (
                <div
                  key={`${item.source}-${idx}`}
                  className="rounded-xl bg-white dark:bg-[#231F1B] border border-[#EAE3D6] dark:border-[#342E27] px-3 py-2 text-[13px]"
                >
                  <div className="font-semibold text-[#171717] dark:text-[#F5F0E6] text-[15px]">
                    {item.target}
                  </div>
                  <div className="text-[#5F5B54] dark:text-[#ABA396] text-[12px]">
                    {item.source} · {item.pronunciation}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
