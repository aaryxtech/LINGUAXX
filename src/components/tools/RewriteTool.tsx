import React, { useState } from "react";
import { ArrowRight, Check, Copy, Loader2, Sparkles, X } from "lucide-react";
import { REWRITE_STYLES } from "../../data/languages";
import { RewriteCardIcon } from "../PixelArt";

interface RewriteResult {
  rewrittenText: string;
  alternatives: string[];
  toneSummary: string;
}

const LENGTH_OPTIONS = ["Keep Similar", "Shorter", "More Detailed"] as const;

const SAMPLE_DRAFT =
  "Just wanted to check in and see if you guys had time to look at the proposal we sent last week. Let us know what you think so we can move forward.";

export function RewriteTool() {
  const [text, setText] = useState("");
  const [style, setStyle] = useState<string>("Professional");
  const [length, setLength] = useState<string>("Keep Similar");
  const [result, setResult] = useState<RewriteResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  async function handleRewrite() {
    if (!text.trim()) {
      setError("Please enter text to rewrite.");
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/rewrite", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, style, length }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Rewrite failed.");
      }
      setResult(data as RewriteResult);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to rewrite text.");
    } finally {
      setLoading(false);
    }
  }

  function handleCopy(content: string, idx: number) {
    navigator.clipboard.writeText(content);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 1800);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <RewriteCardIcon />
          <div>
            <h1 className="font-display text-[24px] sm:text-[28px] font-bold tracking-[-0.02em] text-[#171717]">
              AI Rewrite
            </h1>
            <p className="text-[14px] text-[#5F5B54]">
              Transform your draft into distinct styles while keeping your core meaning.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setText(SAMPLE_DRAFT);
            setResult(null);
            setError(null);
          }}
          className="rounded-full bg-[#FDFBF7] border border-[#E7E0D4] px-3.5 py-1.5 text-[12.5px] font-medium text-[#4A463F] hover:border-[#D4CBB9] hover:bg-white transition-colors cursor-pointer"
        >
          Try: Follow-up draft
        </button>
      </div>

      {/* Style & Length Controls */}
      <div className="rounded-2xl bg-[#FDFBF7] border border-[#EAE3D6] p-4 sm:p-5 shadow-[0_2px_10px_rgba(20,18,14,0.03)] space-y-5">
        <div>
          <span className="block text-[12.5px] font-semibold text-[#5F5B54] mb-2.5">
            Choose writing style
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
            {REWRITE_STYLES.map((item) => {
              const active = style === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setStyle(item.id)}
                  className={`text-left rounded-xl border px-3.5 py-2.5 min-h-[44px] transition-all cursor-pointer min-w-0 ${
                    active
                      ? "bg-white border-[#FF7A00] shadow-[0_2px_8px_rgba(255,122,0,0.1)]"
                      : "bg-white/60 border-[#E7E0D4] hover:bg-white hover:border-[#D4CBB9]"
                  }`}
                >
                  <div className="text-[13.5px] font-semibold text-[#171717]">
                    {item.label}
                  </div>
                  <div className="text-[11.5px] text-[#7A746A] truncate">
                    {item.hint}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-[#EDE6D8]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[12.5px] font-semibold text-[#5F5B54] mr-1">
              Length:
            </span>
            <div className="inline-flex flex-wrap rounded-xl bg-[#F3EDE2] p-1 gap-1">
              {LENGTH_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setLength(opt)}
                  className={`px-3 py-1.5 sm:py-1 rounded-lg text-[12.5px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    length === opt
                      ? "bg-white text-[#171717] shadow-xs"
                      : "text-[#6A655D] hover:text-[#171717]"
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={handleRewrite}
            disabled={loading || !text.trim()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#171717] px-5 py-2.5 min-h-[44px] text-[14px] font-semibold text-white hover:bg-[#2A2A2A] disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Rewriting...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-[#FBBF24]" />
                <span>Rewrite Text</span>
              </>
            )}
          </button>
        </div>

        {/* Input & Output Split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 pt-2">
          <div className="rounded-xl bg-white border border-[#EAE3D6] p-4 flex flex-col">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[12px] font-semibold text-[#7A746A]">
                Original draft
              </span>
              {text && (
                <button
                  type="button"
                  onClick={() => {
                    setText("");
                    setResult(null);
                    setError(null);
                  }}
                  className="inline-flex items-center gap-1 text-[12px] text-[#7A746A] hover:text-[#171717] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                  Clear
                </button>
              )}
            </div>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Enter or paste the text you want to rewrite..."
              rows={8}
              className="w-full flex-1 resize-none bg-transparent text-[15.5px] leading-[1.6] text-[#171717] placeholder:text-[#9A9387] focus:outline-none"
            />
            <div className="mt-2 pt-2 border-t border-[#F3EFE6] text-[12px] text-[#7A746A] font-mono-tabular">
              {text.length} characters
            </div>
          </div>

          <div className="space-y-3">
            {error && (
              <div className="rounded-xl bg-[#FEF2F2] border border-[#FECACA] px-4 py-3 text-[13.5px] text-[#B91C1C]">
                {error}
              </div>
            )}

            {!error && loading && (
              <div className="rounded-xl bg-white border border-[#EAE3D6] p-4 space-y-3 animate-pulse">
                <div className="h-4 bg-[#EDE6D8] rounded w-3/4" />
                <div className="h-4 bg-[#EDE6D8] rounded w-5/6" />
                <div className="h-4 bg-[#EDE6D8] rounded w-2/3" />
              </div>
            )}

            {!error && !loading && result && (
              <div className="space-y-3">
                <div className="rounded-xl bg-white border border-[#EAE3D6] p-4 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] font-semibold text-[#EA580C]">
                      Primary {style} version
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setText(result.rewrittenText)}
                        className="inline-flex items-center gap-1 text-[12px] font-medium text-[#5F5B54] hover:text-[#171717] cursor-pointer"
                      >
                        Use as input
                        <ArrowRight className="w-3 h-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCopy(result.rewrittenText, 0)}
                        className="inline-flex items-center gap-1 text-[12px] font-medium text-[#5F5B54] hover:text-[#171717] cursor-pointer"
                      >
                        {copiedIdx === 0 ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#16A34A]" />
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
                  <p className="text-[15.5px] leading-[1.6] text-[#171717] whitespace-pre-wrap">
                    {result.rewrittenText}
                  </p>
                  {result.toneSummary && (
                    <p className="text-[12.5px] text-[#6A655D] pt-2 border-t border-[#F3EFE6]">
                      {result.toneSummary}
                    </p>
                  )}
                </div>

                {result.alternatives.map((alt, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl bg-white border border-[#EAE3D6] p-4 space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[12px] font-semibold text-[#7A746A]">
                        Alternative {idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopy(alt, idx + 1)}
                        className="inline-flex items-center gap-1 text-[12px] font-medium text-[#5F5B54] hover:text-[#171717] cursor-pointer"
                      >
                        {copiedIdx === idx + 1 ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#16A34A]" />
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
                    <p className="text-[14.5px] leading-[1.55] text-[#171717] whitespace-pre-wrap">
                      {alt}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {!error && !loading && !result && (
              <div className="h-full min-h-[220px] rounded-xl bg-white/60 border border-dashed border-[#DED5C5] flex items-center justify-center p-6 text-center text-[14px] text-[#8A847A]">
                Pick a writing style and click Rewrite Text to generate polished variations.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
