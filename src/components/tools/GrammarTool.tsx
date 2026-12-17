import React, { useEffect, useState } from "react";
import { Check, CheckCheck, Copy, Loader2, X } from "lucide-react";
import { postToolApi } from "../../lib/api";
import {
  addHistoryItem,
  loadDraft,
  saveDraft,
  type RecentHistoryItem,
} from "../../lib/history";
import { GrammarCardIcon } from "../PixelArt";

interface GrammarIssue {
  original: string;
  correction: string;
  category: string;
  explanation: string;
}

interface GrammarResult {
  correctedText: string;
  summary: string;
  issues: GrammarIssue[];
}

const SAMPLE_TEXTS = [
  {
    label: "Business email",
    text: "Hi team, I wanted to let you know that the report are almost ready, however we still need to review the final numbers before Friday afternoon. Please sends your feedback by noon.",
  },
  {
    label: "Essay draft",
    text: "Language allow people from different cultures to share there ideas, even though miscommunication can sometimes happens when idioms are translated too literally.",
  },
];

const DIALECTS = [
  "Auto-detect",
  "English (US)",
  "English (UK)",
  "Spanish",
  "French",
  "German",
  "Portuguese",
  "Italian",
];

export function GrammarTool({
  restoreItem,
}: {
  restoreItem?: RecentHistoryItem | null;
}) {
  const initialDraft = loadDraft("grammar", {
    text: "",
    language: "Auto-detect",
  });

  const [text, setText] = useState(initialDraft.text);
  const [language, setLanguage] = useState(initialDraft.language);
  const [result, setResult] = useState<GrammarResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    saveDraft("grammar", { text, language });
  }, [text, language]);

  useEffect(() => {
    if (!restoreItem || restoreItem.tool !== "grammar") return;
    setText(restoreItem.inputText);
    if (restoreItem.meta?.language) {
      setLanguage(restoreItem.meta.language);
    }
    setResult({
      correctedText: restoreItem.outputText,
      summary: restoreItem.meta?.summary || "Restored from history.",
      issues: [],
    });
    setError(null);
  }, [restoreItem]);

  async function handleCheck() {
    if (!text.trim()) {
      setError("Please enter text to check.");
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const data = await postToolApi<GrammarResult>("/api/grammar", {
        text,
        language,
      });
      setResult(data);
      addHistoryItem({
        tool: "grammar",
        title: `${language} · ${data.issues.length} ${data.issues.length === 1 ? "issue" : "issues"}`,
        inputText: text.trim(),
        outputText: data.correctedText,
        meta: {
          language,
          summary: data.summary,
        },
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to check grammar.");
    } finally {
      setLoading(false);
    }
  }

  function handleApplyAll() {
    if (!result?.correctedText) return;
    setText(result.correctedText);
  }

  function handleCopy() {
    if (!result?.correctedText) return;
    navigator.clipboard.writeText(result.correctedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <GrammarCardIcon />
          <div>
            <h1 className="font-display text-[24px] sm:text-[28px] font-bold tracking-[-0.02em] text-[#171717] dark:text-[#F5F0E6]">
              Grammar Checker
            </h1>
            <p className="text-[14px] text-[#5F5B54] dark:text-[#ABA396]">
              Fix grammar, spelling, and punctuation with clear explanations.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {SAMPLE_TEXTS.map((sample) => (
            <button
              key={sample.label}
              type="button"
              onClick={() => {
                setText(sample.text);
                setResult(null);
                setError(null);
              }}
              className="rounded-full bg-[#FDFBF7] dark:bg-[#1E1A17] border border-[#E7E0D4] dark:border-[#342E27] px-3 py-1.5 text-[12.5px] font-medium text-[#4A463F] dark:text-[#D5CEC2] hover:border-[#D4CBB9] dark:hover:border-[#4B4238] hover:bg-white dark:hover:bg-[#26211D] transition-colors cursor-pointer"
            >
              Try: {sample.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Input Editor */}
        <div className="lg:col-span-7 rounded-2xl bg-[#FDFBF7] dark:bg-[#1C1916] border border-[#EAE3D6] dark:border-[#2E2923] p-4 sm:p-5 shadow-[0_2px_10px_rgba(20,18,14,0.03)] dark:shadow-[0_4px_18px_rgba(0,0,0,0.28)] flex flex-col min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#EDE6D8] dark:border-[#2E2923]">
            <div className="flex items-center gap-2 min-w-0">
              <label htmlFor="grammar-lang" className="text-[13px] font-medium text-[#5F5B54] dark:text-[#ABA396] shrink-0">
                Standard:
              </label>
              <select
                id="grammar-lang"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="rounded-lg bg-white dark:bg-[#231F1B] border border-[#E7E0D4] dark:border-[#342E27] px-2.5 py-2 sm:py-1.5 min-h-[40px] sm:min-h-[34px] text-[13px] font-semibold text-[#171717] dark:text-[#F5F0E6] focus:outline-none focus:border-[#FF7A00] max-w-full"
              >
                {DIALECTS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
              {text && (
                <button
                  type="button"
                  onClick={() => {
                    setText("");
                    setResult(null);
                    setError(null);
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-2 sm:py-1.5 text-[12.5px] text-[#7A746A] dark:text-[#9A9184] hover:text-[#171717] dark:hover:text-[#F5F0E6] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={handleCheck}
                disabled={loading || !text.trim()}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 rounded-xl bg-[#171717] dark:bg-[#FF7A00] px-4 py-2.5 sm:py-2 min-h-[44px] sm:min-h-[38px] text-[13.5px] font-semibold text-white dark:text-[#141210] hover:bg-[#2A2A2A] dark:hover:bg-[#FB923C] disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Checking...</span>
                  </>
                ) : (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Check Grammar</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste or write your paragraph here to check grammar, spelling, and punctuation..."
            rows={10}
            className="mt-4 w-full flex-1 resize-none bg-transparent text-[15.5px] leading-[1.65] text-[#171717] dark:text-[#F5F0E6] placeholder:text-[#9A9387] dark:placeholder:text-[#756D62] focus:outline-none"
          />

          <div className="mt-3 pt-3 border-t border-[#EDE6D8] dark:border-[#2E2923] flex items-center justify-between text-[12px] text-[#7A746A] dark:text-[#9A9184] font-mono-tabular">
            <span>{text.trim() ? text.trim().split(/\s+/).length : 0} words</span>
            <span>{text.length} characters</span>
          </div>
        </div>

        {/* Results & Corrections Panel */}
        <div className="lg:col-span-5 rounded-2xl bg-[#FDFBF7] dark:bg-[#1C1916] border border-[#EAE3D6] dark:border-[#2E2923] p-4 sm:p-5 shadow-[0_2px_10px_rgba(20,18,14,0.03)] dark:shadow-[0_4px_18px_rgba(0,0,0,0.28)] flex flex-col">
          <div className="flex items-center justify-between pb-3 border-b border-[#EDE6D8] dark:border-[#2E2923]">
            <h2 className="font-display text-[16px] font-bold text-[#171717] dark:text-[#F5F0E6]">
              Review & Corrections
            </h2>
            {result && (
              <span className="font-mono-tabular text-[12.5px] font-semibold text-[#5F5B54] dark:text-[#ABA396]">
                {result.issues.length === 0
                  ? "0 issues"
                  : `${result.issues.length} ${result.issues.length === 1 ? "issue" : "issues"}`}
              </span>
            )}
          </div>

          <div className="mt-4 flex-1 space-y-4">
            {error && (
              <div className="rounded-xl bg-[#FEF2F2] dark:bg-[#2B1616] border border-[#FECACA] dark:border-[#6B2626] px-4 py-3 text-[13.5px] text-[#B91C1C] dark:text-[#FCA5A5]">
                {error}
              </div>
            )}

            {!error && loading && (
              <div className="space-y-3 animate-pulse">
                <div className="h-20 bg-[#EDE6D8] dark:bg-[#2C2620] rounded-xl" />
                <div className="h-14 bg-[#EDE6D8] dark:bg-[#2C2620] rounded-xl" />
                <div className="h-14 bg-[#EDE6D8] dark:bg-[#2C2620] rounded-xl" />
              </div>
            )}

            {!error && !loading && result && (
              <>
                <div className="rounded-xl bg-white dark:bg-[#231F1B] border border-[#EAE3D6] dark:border-[#342E27] p-4 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[12px] font-semibold text-[#5F5B54] dark:text-[#ABA396]">
                      Corrected version
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleApplyAll}
                        className="inline-flex items-center gap-1 rounded-lg bg-[#FFF4E5] dark:bg-[#2F2316] px-2.5 py-1 text-[12px] font-semibold text-[#C2410C] dark:text-[#FBBF24] hover:bg-[#FFE8CC] dark:hover:bg-[#3A2B1B] transition-colors cursor-pointer"
                      >
                        <CheckCheck className="w-3.5 h-3.5" />
                        Accept all
                      </button>
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[12px] font-medium text-[#5F5B54] dark:text-[#D5CEC2] hover:bg-[#FAF6EF] dark:hover:bg-[#2C2620] cursor-pointer"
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
                  </div>
                  <p className="text-[14.5px] leading-[1.6] text-[#171717] dark:text-[#F5F0E6] whitespace-pre-wrap">
                    {result.correctedText}
                  </p>
                  <p className="text-[12.5px] text-[#6A655D] dark:text-[#ABA396] pt-2 border-t border-[#F3EFE6] dark:border-[#342E27]">
                    {result.summary}
                  </p>
                </div>

                {result.issues.length > 0 && (
                  <div className="space-y-2.5 max-h-[300px] overflow-y-auto pr-1">
                    {result.issues.map((issue, idx) => (
                      <div
                        key={`${issue.original}-${idx}`}
                        className="rounded-xl bg-white dark:bg-[#231F1B] border border-[#EAE3D6] dark:border-[#342E27] p-3.5 space-y-1.5"
                      >
                        <div className="flex items-center justify-between gap-2 text-[11.5px] text-[#7A746A] dark:text-[#9A9184]">
                          <span className="font-semibold text-[#EA580C] dark:text-[#FBBF24]">
                            {issue.category}
                          </span>
                        </div>
                        <div className="flex flex-wrap items-baseline gap-2 text-[13.5px]">
                          <span className="line-through text-[#B91C1C] dark:text-[#F87171]">
                            {issue.original}
                          </span>
                          <span className="text-[#7A746A] dark:text-[#9A9184]">→</span>
                          <span className="font-semibold text-[#15803D] dark:text-[#4ADE80]">
                            {issue.correction}
                          </span>
                        </div>
                        <p className="text-[12.5px] text-[#5F5B54] dark:text-[#ABA396]">
                          {issue.explanation}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}

            {!error && !loading && !result && (
              <div className="py-10 text-center text-[14px] text-[#8A847A] dark:text-[#756D62]">
                Run a check to see grammar, spelling, and punctuation suggestions here.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
