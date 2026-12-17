import React, { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Globe,
  Languages,
  PenLine,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import type { ToolId } from "./LandingView";
import {
  FloatingBalloonsSky,
  PixelCastleTerrain,
  PixelFlag,
} from "./PixelArt";

export type InfoPageId = "about" | "blog" | "privacy";

interface InfoPagesViewProps {
  page: InfoPageId;
  onBack: () => void;
  onOpenTool: (tool: ToolId) => void;
  onNavigatePage: (page: InfoPageId) => void;
}

interface BlogArticle {
  id: string;
  category: string;
  readTime: string;
  title: string;
  excerpt: string;
  paragraphs: string[];
  relatedTool: ToolId;
  relatedToolLabel: string;
}

const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: "natural-translation",
    category: "Translation",
    readTime: "4 min read",
    title: "Translating Idioms Without Losing Tone or Cultural Nuance",
    excerpt:
      "Word-for-word translation often strips away warmth and intent. Here is how context-aware translation preserves meaning across 100+ languages.",
    paragraphs: [
      "Every language carries cultural shortcuts—greetings, polite hedges, and everyday idioms that sound stiff or confusing when translated literally. Good multilingual communication captures what the speaker meant, not just the dictionary definition of each word.",
      "In LINGUAXX Translator, pronunciation guides and nuance notes accompany your translated output whenever a script or expression needs extra context. Whether you are writing to an international client or reading a sign abroad, preserving tone keeps conversations natural.",
      "Tip: When translating formal requests or friendly notes, test swapping back to your source language or pairing Translator with AI Rewrite to fine-tune the register before sending.",
    ],
    relatedTool: "translator",
    relatedToolLabel: "Open Translator",
  },
  {
    id: "phonetic-transliteration",
    category: "Scripts & Phonetics",
    readTime: "3 min read",
    title: "Why Transliteration Bridges Alphabets Faster Than Translation",
    excerpt:
      "Sometimes you do not want to change the language—you just want your spoken words written cleanly in Devanagari, Arabic, Hangul, or Cyrillic.",
    paragraphs: [
      "Millions of multilingual speakers type Hindi, Bengali, Arabic, Japanese, or Korean phonetically using a standard Latin keyboard. Translation would alter their words into English, whereas transliteration converts the exact sounds into the native script.",
      "LINGUAXX Transliteration supports 16 major scripts bidirectionally: type phonetically in Latin letters to produce native characters, or paste native script to see a word-by-word romanized pronunciation breakdown.",
      "This makes it easy to write names accurately, learn unfamiliar alphabets, and communicate naturally in regional languages without switching keyboard layouts.",
    ],
    relatedTool: "transliteration",
    relatedToolLabel: "Open Transliteration",
  },
  {
    id: "editorial-rewriting",
    category: "Writing Craft",
    readTime: "4 min read",
    title: "Choosing the Right Voice: Concise, Professional, or Empathetic",
    excerpt:
      "One draft rarely fits every audience. Learn how adjusting sentence rhythm and length transforms everyday messages.",
    paragraphs: [
      "The difference between an ignored email and an actionable reply often comes down to clarity and tone. Too formal feels distant; too casual can seem hurried.",
      "With LINGUAXX AI Rewrite, you can keep your core facts intact while shifting between 8 tailored styles—from Academic and Persuasive to Plain Language—and choosing Shorter or More Detailed length variations.",
      "Comparing the primary rewrite alongside two alternative versions lets you pick the phrasing that sounds most like you.",
    ],
    relatedTool: "rewrite",
    relatedToolLabel: "Open AI Rewrite",
  },
  {
    id: "grammar-habits",
    category: "Editing",
    readTime: "3 min read",
    title: "Spot Subject-Verb & Punctuation Slips Before You Hit Send",
    excerpt:
      "Quick proofing habits that eliminate common agreement errors, comma splices, and awkward phrasing in second-language drafts.",
    paragraphs: [
      "When drafting quickly across languages, small slips like mismatched plural verbs, missing commas, or literal prepositions sneak past standard spellcheckers.",
      "LINGUAXX Grammar Checker highlights each issue individually with a short explanation of why the fix improves readability, alongside a one-click Accept all option so you stay in full control of your voice.",
    ],
    relatedTool: "grammar",
    relatedToolLabel: "Open Grammar Checker",
  },
];

const PAGE_BANNERS: Record<
  InfoPageId,
  { kicker: string; headline: string; sub: string }
> = {
  about: {
    kicker: "About LINGUAXX",
    headline: "Built for words without barriers.",
    sub: "LINGUAXX brings translation, grammar editing, AI rewriting, and script transliteration together in one fast, distraction-free workspace.",
  },
  blog: {
    kicker: "LINGUAXX Journal",
    headline: "Notes on language, scripts, and clear writing.",
    sub: "Practical guides and insights on multilingual communication, tone, and cross-script writing.",
  },
  privacy: {
    kicker: "Privacy Policy",
    headline: "Your words stay yours.",
    sub: "Clear, straightforward details on how LINGUAXX handles your text, browser history, and requests.",
  },
};

export function InfoPagesView({
  page,
  onBack,
  onOpenTool,
  onNavigatePage,
}: InfoPagesViewProps) {
  const [openArticleId, setOpenArticleId] = useState<string>(BLOG_ARTICLES[0].id);
  const banner = PAGE_BANNERS[page];

  return (
    <div className="animate-panel-in">
      {/* Shared Pixel Sky Banner */}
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

            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  { id: "about", label: "About Us" },
                  { id: "blog", label: "Blog" },
                  { id: "privacy", label: "Privacy Policy" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onNavigatePage(tab.id)}
                  className={`rounded-full px-3.5 py-2 sm:py-1.5 min-h-[40px] sm:min-h-[34px] text-[13px] font-medium transition-colors cursor-pointer ${
                    page === tab.id
                      ? "bg-white dark:bg-[#26211D] border border-[#171717] dark:border-[#F59E0B] text-[#171717] dark:text-[#F5F0E6] shadow-xs font-semibold"
                      : "bg-[#FDFBF7]/90 dark:bg-[#1C1916]/90 border border-[#E7E0D4] dark:border-[#342E27] text-[#5F5B54] dark:text-[#ABA396] hover:text-[#171717] dark:hover:text-[#F5F0E6]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="max-w-2xl pr-16 sm:pr-44">
            <div className="flex items-center gap-2 mb-2">
              <PixelFlag className="w-5 h-5" />
              <span className="text-[12.5px] font-semibold tracking-wide text-[#EA580C] dark:text-[#FBBF24]">
                {banner.kicker}
              </span>
            </div>
            <h1 className="font-display text-[clamp(1.625rem,4.2vw,2.35rem)] leading-[1.08] font-bold tracking-[-0.025em] text-[#171717] dark:text-[#F5F0E6]">
              {banner.headline}
            </h1>
            <p className="mt-2 text-[14px] sm:text-[15.5px] leading-[1.48] text-[#5E5A53] dark:text-[#ABA396]">
              {banner.sub}
            </p>
          </div>
        </div>
      </section>

      {/* Page Body */}
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 py-7 sm:py-10">
        {page === "about" && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              <div className="lg:col-span-2 rounded-2xl bg-[#FDFBF7] dark:bg-[#1C1916] border border-[#EAE3D6] dark:border-[#2E2923] p-5 sm:p-7 space-y-4">
                <h2 className="font-display text-[20px] sm:text-[22px] font-bold text-[#171717] dark:text-[#F5F0E6]">
                  Why we built LINGUAXX
                </h2>
                <p className="text-[15px] leading-[1.65] text-[#4A463F] dark:text-[#D5CEC2]">
                  Communicating across languages should feel effortless, not fragmented across half a dozen cluttered tabs. LINGUAXX unites four essential writing and language tools—multilingual translation, grammar proofing, stylistic rewriting, and native-script transliteration—inside one warm, responsive workspace.
                </p>
                <p className="text-[15px] leading-[1.65] text-[#4A463F] dark:text-[#D5CEC2]">
                  Whether you are polishing an academic paper, replying to teammates in another country, learning a new alphabet, or converting phonetic typing into Devanagari, Arabic, Japanese, or Korean script, LINGUAXX keeps your work fast, clear, and accessible on phone, tablet, and laptop.
                </p>
              </div>

              <div className="rounded-2xl bg-[#FDFBF7] dark:bg-[#1C1916] border border-[#EAE3D6] dark:border-[#2E2923] p-5 sm:p-7 space-y-4">
                <div className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#EA580C] dark:text-[#FBBF24]">
                  <Sparkles className="w-4 h-4" />
                  <span>At a glance</span>
                </div>
                <ul className="space-y-3 text-[14px] text-[#4A463F] dark:text-[#D5CEC2]">
                  <li className="flex items-start gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-[#FF7A00] mt-2 shrink-0" />
                    <span>100+ world languages with automatic detection and pronunciation cues.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-[#7C8C38] mt-2 shrink-0" />
                    <span>Line-by-line grammar, spelling, and clarity explanations.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-[#F59E0B] mt-2 shrink-0" />
                    <span>8 distinct rewrite voices with concise and expanded variations.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-[#EA580C] mt-2 shrink-0" />
                    <span>16 bidirectional native scripts with word-by-word breakdowns.</span>
                  </li>
                </ul>
              </div>
            </div>

            <div>
              <h3 className="font-display text-[18px] font-bold text-[#171717] dark:text-[#F5F0E6] mb-4">
                Explore the four LINGUAXX tools
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {(
                  [
                    {
                      id: "translator",
                      title: "Translator",
                      desc: "Accurate translations across 100+ languages with speech playback.",
                      icon: <Globe className="w-5 h-5 text-[#171717] dark:text-[#F5F0E6]" />,
                    },
                    {
                      id: "grammar",
                      title: "Grammar Checker",
                      desc: "Instant grammar, punctuation, and clarity polish.",
                      icon: <Check className="w-5 h-5 text-[#7C8C38] dark:text-[#A3B84C]" />,
                    },
                    {
                      id: "rewrite",
                      title: "AI Rewrite",
                      desc: "Shape drafts across 8 writing styles and lengths.",
                      icon: <PenLine className="w-5 h-5 text-[#F59E0B]" />,
                    },
                    {
                      id: "transliteration",
                      title: "Transliteration",
                      desc: "Convert Latin phonetics into native scripts and back.",
                      icon: <Languages className="w-5 h-5 text-[#EA580C] dark:text-[#FBBF24]" />,
                    },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onOpenTool(item.id)}
                    className="group text-left rounded-2xl bg-[#FDFBF7] dark:bg-[#1C1916] border border-[#EAE3D6] dark:border-[#2E2923] p-5 hover:bg-white dark:hover:bg-[#231F1B] hover:border-[#D4CBB9] dark:hover:border-[#443C33] transition-all cursor-pointer flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-2">
                      <div className="w-10 h-10 rounded-xl bg-white dark:bg-[#231F1B] border border-[#EAE3D6] dark:border-[#342E27] flex items-center justify-center">
                        {item.icon}
                      </div>
                      <div className="font-display text-[16.5px] font-bold text-[#171717] dark:text-[#F5F0E6]">
                        {item.title}
                      </div>
                      <p className="text-[13.5px] text-[#5F5B54] dark:text-[#ABA396]">
                        {item.desc}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#EA580C] dark:text-[#FBBF24]">
                      Open tool
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {page === "blog" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 space-y-3">
              {BLOG_ARTICLES.map((article) => {
                const selected = article.id === openArticleId;
                return (
                  <button
                    key={article.id}
                    type="button"
                    onClick={() => setOpenArticleId(article.id)}
                    className={`w-full text-left rounded-2xl border p-4 sm:p-5 transition-all cursor-pointer ${
                      selected
                        ? "bg-white dark:bg-[#231F1B] border-[#FF7A00] dark:border-[#F59E0B] shadow-[0_4px_14px_rgba(255,122,0,0.08)]"
                        : "bg-[#FDFBF7] dark:bg-[#1C1916] border-[#EAE3D6] dark:border-[#2E2923] hover:bg-white dark:hover:bg-[#231F1B]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-[12px] font-semibold text-[#EA580C] dark:text-[#FBBF24] mb-1.5">
                      <span>{article.category}</span>
                      <span className="text-[#7A746A] dark:text-[#9A9184] font-normal">
                        {article.readTime}
                      </span>
                    </div>
                    <h2 className="font-display text-[16.5px] font-bold text-[#171717] dark:text-[#F5F0E6] leading-snug">
                      {article.title}
                    </h2>
                    <p className="mt-1.5 text-[13.5px] text-[#5F5B54] dark:text-[#ABA396] line-clamp-2">
                      {article.excerpt}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7">
              {BLOG_ARTICLES.filter((a) => a.id === openArticleId).map((article) => (
                <article
                  key={article.id}
                  className="rounded-2xl bg-[#FDFBF7] dark:bg-[#1C1916] border border-[#EAE3D6] dark:border-[#2E2923] p-5 sm:p-7 space-y-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#EDE6D8] dark:border-[#2E2923]">
                    <span className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#EA580C] dark:text-[#FBBF24]">
                      <BookOpen className="w-4 h-4" />
                      {article.category} · {article.readTime}
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenTool(article.relatedTool)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#171717] dark:bg-[#FF7A00] px-4 py-2 text-[12.5px] font-semibold text-white dark:text-[#141210] hover:bg-[#2A2A2A] dark:hover:bg-[#FB923C] transition-colors cursor-pointer"
                    >
                      <span>{article.relatedToolLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <h2 className="font-display text-[22px] sm:text-[26px] font-bold tracking-[-0.02em] text-[#171717] dark:text-[#F5F0E6] leading-tight">
                    {article.title}
                  </h2>

                  <div className="space-y-4">
                    {article.paragraphs.map((para, idx) => (
                      <p
                        key={idx}
                        className="text-[15.5px] leading-[1.7] text-[#4A463F] dark:text-[#D5CEC2]"
                      >
                        {para}
                      </p>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {page === "privacy" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-2xl bg-[#FDFBF7] dark:bg-[#1C1916] border border-[#EAE3D6] dark:border-[#2E2923] p-5 sm:p-6 space-y-2.5">
              <div className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#EA580C] dark:text-[#FBBF24]">
                <ShieldCheck className="w-4 h-4" />
                <span>1. Text Processing & Security</span>
              </div>
              <h2 className="font-display text-[17.5px] font-bold text-[#171717] dark:text-[#F5F0E6]">
                How your text is processed
              </h2>
              <p className="text-[14.5px] leading-[1.65] text-[#4A463F] dark:text-[#D5CEC2]">
                When you run Translator, Grammar Checker, AI Rewrite, or Transliteration, your input text is sent over encrypted HTTPS to the LINGUAXX server solely to generate your requested output. API credentials are kept strictly server-side and never exposed in your browser.
              </p>
            </div>

            <div className="rounded-2xl bg-[#FDFBF7] dark:bg-[#1C1916] border border-[#EAE3D6] dark:border-[#2E2923] p-5 sm:p-6 space-y-2.5">
              <div className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#EA580C] dark:text-[#FBBF24]">
                <ShieldCheck className="w-4 h-4" />
                <span>2. Local Browser Storage</span>
              </div>
              <h2 className="font-display text-[17.5px] font-bold text-[#171717] dark:text-[#F5F0E6]">
                Drafts, Theme & Recent History
              </h2>
              <p className="text-[14.5px] leading-[1.65] text-[#4A463F] dark:text-[#D5CEC2]">
                LINGUAXX saves your light/dark theme preference, active tool drafts, and recent results locally inside your own browser&apos;s <code className="font-mono text-[13px]">localStorage</code>. You remain in complete control and can wipe your saved history anytime from the History page or the 3-line menu.
              </p>
            </div>

            <div className="rounded-2xl bg-[#FDFBF7] dark:bg-[#1C1916] border border-[#EAE3D6] dark:border-[#2E2923] p-5 sm:p-6 space-y-2.5">
              <div className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#EA580C] dark:text-[#FBBF24]">
                <ShieldCheck className="w-4 h-4" />
                <span>3. No Account Required & No Data Selling</span>
              </div>
              <h2 className="font-display text-[17.5px] font-bold text-[#171717] dark:text-[#F5F0E6]">
                Minimal footprint
              </h2>
              <p className="text-[14.5px] leading-[1.65] text-[#4A463F] dark:text-[#D5CEC2]">
                LINGUAXX does not require user sign-up, does not run invasive ad trackers, and never sells or rents your text inputs. Audio playback uses your browser&apos;s built-in speech synthesis directly on your device.
              </p>
            </div>

            <div className="rounded-2xl bg-[#FDFBF7] dark:bg-[#1C1916] border border-[#EAE3D6] dark:border-[#2E2923] p-5 sm:p-6 space-y-2.5">
              <div className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#EA580C] dark:text-[#FBBF24]">
                <ShieldCheck className="w-4 h-4" />
                <span>4. Responsible Use</span>
              </div>
              <h2 className="font-display text-[17.5px] font-bold text-[#171717] dark:text-[#F5F0E6]">
                Your content, your control
              </h2>
              <p className="text-[14.5px] leading-[1.65] text-[#4A463F] dark:text-[#D5CEC2]">
                Please avoid submitting sensitive passwords, banking credentials, or private medical identifiers into language tools. Rate limiting is applied purely by request count to keep the service reliable for everyone.
              </p>
            </div>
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
