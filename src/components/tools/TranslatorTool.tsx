import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowLeftRight,
  Check,
  Copy,
  History,
  Loader2,
  Search,
  Trash2,
  Volume2,
  X,
} from "lucide-react";
import { WORLD_LANGUAGES } from "../../data/languages";
import { postToolApi } from "../../lib/api";
import {
  addHistoryItem,
  clearToolHistory,
  HISTORY_UPDATED_EVENT,
  loadAllHistory,
  loadDraft,
  saveDraft,
  type RecentHistoryItem,
} from "../../lib/history";
import { TranslatorCardIcon } from "../PixelArt";

interface TranslationResult {
  translatedText: string;
  detectedLanguage: string;
  romanization: string;
  notes: string;
}

const SAMPLE_PRESETS = [
  {
    label: "Greeting",
    text: "Hello! It is wonderful to connect with you across borders and languages.",
  },
  {
    label: "Business",
    text: "Could we schedule a brief meeting tomorrow morning to review the project timeline?",
  },
  {
    label: "Travel",
    text: "Excuse me, could you tell me how to reach the nearest train station?",
  },
];

function LanguagePicker({
  value,
  onChange,
  includeAutoDetect = false,
  label,
}: {
  value: string;
  onChange: (lang: string) => void;
  includeAutoDetect?: boolean;
  label: string;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return WORLD_LANGUAGES;
    return WORLD_LANGUAGES.filter(
      (l) =>
        l.name.toLowerCase().includes(q) ||
        l.nativeName.toLowerCase().includes(q) ||
        l.code.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="relative w-full sm:w-auto">
      <button
        type="button"
        aria-label={label}
        onClick={() => setOpen((prev) => !prev)}
        className="w-full sm:w-auto sm:min-w-[180px] flex items-center justify-between gap-2 rounded-xl bg-white dark:bg-[#231F1B] border border-[#E7E0D4] dark:border-[#342E27] px-3.5 py-2.5 sm:py-2 min-h-[44px] sm:min-h-[40px] text-[14px] font-semibold text-[#171717] dark:text-[#F5F0E6] hover:border-[#D4CBB9] dark:hover:border-[#4A4239] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00]"
      >
        <span className="truncate">{value}</span>
        <span className="text-[11px] text-[#7A746A] dark:text-[#9A9184] shrink-0">▼</span>
      </button>

      {open && (
        <>
          <div
            className="fixed inset-0 z-30"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          <div className="animate-drawer-in fixed inset-x-4 top-24 sm:inset-auto sm:absolute sm:left-0 sm:top-full sm:mt-2 z-40 sm:w-[320px] rounded-2xl bg-white dark:bg-[#1E1A17] border border-[#E2D9CA] dark:border-[#342E27] shadow-[0_12px_32px_rgba(20,18,14,0.16)] dark:shadow-[0_16px_40px_rgba(0,0,0,0.55)] p-2.5">
            <div className="relative mb-2">
              <Search className="w-4 h-4 text-[#7A746A] dark:text-[#9A9184] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search 100+ languages..."
                className="w-full rounded-xl bg-[#FAF6EF] dark:bg-[#151210] border border-[#E7E0D4] dark:border-[#342E27] pl-9 pr-3 py-2 text-[14px] text-[#171717] dark:text-[#F5F0E6] placeholder:text-[#8A847A] focus:outline-none focus:border-[#FF7A00]"
              />
            </div>
            <div className="max-h-64 overflow-y-auto divide-y divide-[#F3EFE6] dark:divide-[#2A241E]">
              {includeAutoDetect && (
                <button
                  type="button"
                  onClick={() => {
                    onChange("Auto-detect");
                    setOpen(false);
                    setQuery("");
                  }}
                  className={`w-full text-left px-3 py-2 rounded-lg text-[13.5px] font-medium cursor-pointer transition-colors ${
                    value === "Auto-detect"
                      ? "bg-[#FFF4E5] dark:bg-[#2F2316] text-[#C2410C] dark:text-[#FBBF24]"
                      : "hover:bg-[#FAF6EF] dark:hover:bg-[#27221E] text-[#171717] dark:text-[#F5F0E6]"
                  }`}
                >
                  Auto-detect language
                </button>
              )}
              {filtered.map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => {
                    onChange(lang.name);
                    setOpen(false);
                    setQuery("");
                  }}
                  className={`w-full text-left px-3 py-2 rounded-lg text-[13.5px] flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                    value === lang.name
                      ? "bg-[#FFF4E5] dark:bg-[#2F2316] text-[#C2410C] dark:text-[#FBBF24] font-semibold"
                      : "hover:bg-[#FAF6EF] dark:hover:bg-[#27221E] text-[#171717] dark:text-[#F5F0E6]"
                  }`}
                >
                  <span>{lang.name}</span>
                  <span className="text-[12px] text-[#7A746A] dark:text-[#9A9184]">
                    {lang.nativeName}
                  </span>
                </button>
              ))}
              {filtered.length === 0 && (
                <p className="px-3 py-4 text-[13px] text-[#7A746A] dark:text-[#9A9184] text-center">
                  No matching language found.
                </p>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export function TranslatorTool({
  restoreItem,
}: {
  restoreItem?: RecentHistoryItem | null;
}) {
  const initialDraft = loadDraft("translator", {
    sourceLang: "Auto-detect",
    targetLang: "Spanish",
    inputText: "",
  });

  const [sourceLang, setSourceLang] = useState(initialDraft.sourceLang);
  const [targetLang, setTargetLang] = useState(initialDraft.targetLang);
  const [inputText, setInputText] = useState(initialDraft.inputText);
  const [result, setResult] = useState<TranslationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [history, setHistory] = useState<RecentHistoryItem[]>(() =>
    loadAllHistory().filter((item) => item.tool === "translator").slice(0, 8)
  );

  useEffect(() => {
    const sync = () => {
      setHistory(
        loadAllHistory().filter((item) => item.tool === "translator").slice(0, 8)
      );
    };
    window.addEventListener(HISTORY_UPDATED_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(HISTORY_UPDATED_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  useEffect(() => {
    saveDraft("translator", { sourceLang, targetLang, inputText });
  }, [sourceLang, targetLang, inputText]);

  useEffect(() => {
    if (!restoreItem || restoreItem.tool !== "translator") return;
    setInputText(restoreItem.inputText);
    if (restoreItem.meta?.sourceLang) {
      setSourceLang(restoreItem.meta.sourceLang);
    }
    if (restoreItem.meta?.targetLang) {
      setTargetLang(restoreItem.meta.targetLang);
    }
    setResult({
      translatedText: restoreItem.outputText,
      detectedLanguage:
        restoreItem.meta?.detectedLanguage || restoreItem.meta?.sourceLang || "Auto-detect",
      romanization: restoreItem.meta?.romanization || "",
      notes: restoreItem.meta?.notes || "",
    });
    setError(null);
  }, [restoreItem]);

  async function handleTranslate() {
    if (!inputText.trim()) {
      setError("Please enter text to translate.");
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const data = await postToolApi<TranslationResult>("/api/translate", {
        text: inputText,
        sourceLang,
        targetLang,
      });

      setResult(data);
      const detected = data.detectedLanguage || sourceLang;
      addHistoryItem({
        tool: "translator",
        title: `${detected} → ${targetLang}`,
        inputText: inputText.trim(),
        outputText: data.translatedText,
        meta: {
          sourceLang,
          targetLang,
          detectedLanguage: detected,
          romanization: data.romanization,
          notes: data.notes,
        },
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to translate.");
    } finally {
      setLoading(false);
    }
  }

  function handleSwapLanguages() {
    if (sourceLang === "Auto-detect") {
      const resolved = result?.detectedLanguage || "English";
      setSourceLang(targetLang);
      setTargetLang(resolved);
    } else {
      const prevSource = sourceLang;
      setSourceLang(targetLang);
      setTargetLang(prevSource);
    }
    if (result?.translatedText) {
      setInputText(result.translatedText);
      setResult(null);
    }
  }

  function handleCopy() {
    if (!result?.translatedText) return;
    navigator.clipboard.writeText(result.translatedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  function handleSpeak(text: string) {
    if (typeof window === "undefined" || !("speechSynthesis" in window) || !text) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const match = WORLD_LANGUAGES.find((l) => l.name === targetLang);
    if (match) utterance.lang = match.code;
    window.speechSynthesis.speak(utterance);
  }

  return (
    <div className="space-y-6">
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <TranslatorCardIcon />
          <div>
            <h1 className="font-display text-[24px] sm:text-[28px] font-bold tracking-[-0.02em] text-[#171717] dark:text-[#F5F0E6]">
              Translator
            </h1>
            <p className="text-[14px] text-[#5F5B54] dark:text-[#ABA396]">
              Translate text seamlessly across 100+ world languages.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {SAMPLE_PRESETS.map((sample) => (
            <button
              key={sample.label}
              type="button"
              onClick={() => {
                setInputText(sample.text);
                setError(null);
              }}
              className="rounded-full bg-[#FDFBF7] dark:bg-[#1E1A17] border border-[#E7E0D4] dark:border-[#342E27] px-3 py-1.5 text-[12.5px] font-medium text-[#4A463F] dark:text-[#D5CEC2] hover:border-[#D4CBB9] dark:hover:border-[#4B4238] hover:bg-white dark:hover:bg-[#26211D] transition-colors cursor-pointer"
            >
              Try: {sample.label}
            </button>
          ))}
        </div>
      </div>

      {/* Language Selector Bar */}
      <div className="rounded-2xl bg-[#FDFBF7] dark:bg-[#1C1916] border border-[#EAE3D6] dark:border-[#2E2923] p-4 sm:p-5 shadow-[0_2px_10px_rgba(20,18,14,0.03)] dark:shadow-[0_4px_18px_rgba(0,0,0,0.28)]">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 pb-4 border-b border-[#EDE6D8] dark:border-[#2E2923]">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-2.5 flex-1 min-w-0">
            <LanguagePicker
              value={sourceLang}
              onChange={setSourceLang}
              includeAutoDetect
              label="Select source language"
            />

            <button
              type="button"
              onClick={handleSwapLanguages}
              title="Swap languages"
              className="self-center inline-flex items-center justify-center w-10 h-10 sm:w-9 sm:h-9 rounded-full bg-white dark:bg-[#231F1B] border border-[#E7E0D4] dark:border-[#342E27] text-[#171717] dark:text-[#F5F0E6] hover:border-[#D4CBB9] dark:hover:border-[#4A4239] hover:bg-[#FAF6EF] dark:hover:bg-[#2A241F] transition-colors cursor-pointer shrink-0"
            >
              <ArrowLeftRight className="w-4 h-4" />
            </button>

            <LanguagePicker
              value={targetLang}
              onChange={setTargetLang}
              label="Select target language"
            />
          </div>

          <button
            type="button"
            onClick={handleTranslate}
            disabled={loading || !inputText.trim()}
            className="w-full md:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#171717] dark:bg-[#FF7A00] px-5 py-2.5 min-h-[44px] text-[14px] font-semibold text-white dark:text-[#141210] hover:bg-[#2A2A2A] dark:hover:bg-[#FB923C] disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Translating...</span>
              </>
            ) : (
              <span>Translate</span>
            )}
          </button>
        </div>

        {/* Dual Pane Editor */}
        <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-[#EDE6D8] dark:divide-[#2E2923] mt-4">
          {/* Source Pane */}
          <div className="pb-4 lg:pb-0 lg:pr-5 flex flex-col">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[12px] font-medium text-[#7A746A] dark:text-[#9A9184]">
                Source text
                {result?.detectedLanguage && sourceLang === "Auto-detect"
                  ? ` · Detected: ${result.detectedLanguage}`
                  : ""}
              </span>
              {inputText && (
                <button
                  type="button"
                  onClick={() => {
                    setInputText("");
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
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Type or paste text to translate..."
              rows={7}
              className="w-full resize-none bg-transparent text-[16px] leading-[1.6] text-[#171717] dark:text-[#F5F0E6] placeholder:text-[#9A9387] dark:placeholder:text-[#756D62] focus:outline-none"
            />

            <div className="mt-3 pt-2 flex items-center justify-between text-[12px] text-[#7A746A] dark:text-[#9A9184]">
              <span className="font-mono-tabular">{inputText.length} characters</span>
              <span>100+ languages supported</span>
            </div>
          </div>

          {/* Target Pane */}
          <div className="pt-4 lg:pt-0 lg:pl-5 flex flex-col justify-between min-h-[210px]">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[12px] font-medium text-[#7A746A] dark:text-[#9A9184]">
                  {targetLang} translation
                </span>
                {result?.translatedText && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleSpeak(result.translatedText)}
                      className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[12px] font-medium text-[#5F5B54] dark:text-[#D5CEC2] hover:bg-[#FAF6EF] dark:hover:bg-[#26211D] hover:text-[#171717] dark:hover:text-[#F5F0E6] cursor-pointer"
                      title="Listen"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      Listen
                    </button>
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
                  </div>
                )}
              </div>

              {error && (
                <div className="rounded-xl bg-[#FEF2F2] dark:bg-[#2B1616] border border-[#FECACA] dark:border-[#6B2626] px-4 py-3 text-[13.5px] text-[#B91C1C] dark:text-[#FCA5A5]">
                  {error}
                </div>
              )}

              {!error && loading && (
                <div className="space-y-2.5 py-2 animate-pulse">
                  <div className="h-4 bg-[#EDE6D8] dark:bg-[#2C2620] rounded w-4/5" />
                  <div className="h-4 bg-[#EDE6D8] dark:bg-[#2C2620] rounded w-3/5" />
                  <div className="h-4 bg-[#EDE6D8] dark:bg-[#2C2620] rounded w-2/3" />
                </div>
              )}

              {!error && !loading && result && (
                <div className="space-y-3">
                  <p className="text-[16.5px] leading-[1.6] text-[#171717] dark:text-[#F5F0E6] whitespace-pre-wrap">
                    {result.translatedText}
                  </p>
                  {result.romanization && (
                    <p className="text-[13.5px] text-[#EA580C] dark:text-[#FBBF24] font-medium">
                      Pronunciation: {result.romanization}
                    </p>
                  )}
                  {result.notes && (
                    <p className="text-[13px] text-[#6A655D] dark:text-[#ABA396] border-t border-[#F0EAE0] dark:border-[#2E2923] pt-2.5">
                      {result.notes}
                    </p>
                  )}
                </div>
              )}

              {!error && !loading && !result && (
                <p className="text-[15px] text-[#9A9387] dark:text-[#756D62] py-4">
                  Your translation, pronunciation guide, and nuance notes will appear here.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Recent History */}
      {history.length > 0 && (
        <div className="rounded-2xl bg-[#FDFBF7] dark:bg-[#1C1916] border border-[#EAE3D6] dark:border-[#2E2923] p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2 text-[14px] font-semibold text-[#171717] dark:text-[#F5F0E6]">
              <History className="w-4 h-4 text-[#F97316]" />
              <span>Recent translations</span>
            </div>
            <button
              type="button"
              onClick={() => clearToolHistory("translator")}
              className="inline-flex items-center gap-1 text-[12px] text-[#7A746A] dark:text-[#9A9184] hover:text-[#DC2626] dark:hover:text-[#F87171] cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Clear history
            </button>
          </div>
          <div className="divide-y divide-[#F0EAE0] dark:divide-[#2E2923]">
            {history.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setInputText(item.inputText);
                  if (item.meta?.targetLang) {
                    setTargetLang(item.meta.targetLang);
                  }
                  setResult({
                    translatedText: item.outputText,
                    detectedLanguage:
                      item.meta?.detectedLanguage || item.meta?.sourceLang || "Auto-detect",
                    romanization: item.meta?.romanization || "",
                    notes: item.meta?.notes || "",
                  });
                }}
                className="w-full text-left py-2.5 hover:bg-white dark:hover:bg-[#231F1B] px-2 -mx-2 rounded-lg transition-colors cursor-pointer"
              >
                <div className="flex items-center justify-between text-[11.5px] text-[#7A746A] dark:text-[#9A9184] mb-0.5">
                  <span>{item.title}</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[13.5px]">
                  <span className="truncate text-[#5F5B54] dark:text-[#ABA396]">
                    {item.inputText}
                  </span>
                  <span className="truncate font-medium text-[#171717] dark:text-[#F5F0E6]">
                    {item.outputText}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
