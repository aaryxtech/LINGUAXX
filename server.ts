import express from "express";
import type { NextFunction, Request, Response } from "express";
import dotenv from "dotenv";
import path from "node:path";
import fs from "node:fs";
import { fileURLToPath } from "node:url";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const OPENROUTER_API_URL = "https://openrouter.ai/api/v1/chat/completions";
const DEFAULT_OPENROUTER_MODEL = "google/gemini-2.5-flash";
const MAX_TEXT_LENGTH = 12000;
const MAX_LABEL_LENGTH = 64;
const REQUEST_TIMEOUT_MS = 30000;

const ALLOWED_STYLES = new Set([
  "Professional",
  "Casual",
  "Concise",
  "Academic",
  "Creative",
  "Persuasive",
  "Empathetic",
  "Plain Language",
]);

const ALLOWED_LENGTHS = new Set(["Keep Similar", "Shorter", "More Detailed"]);
const ALLOWED_DIRECTIONS = new Set(["to-native", "to-latin"]);

function redactSecrets(text: string): string {
  return text
    .replace(/sk-or-[a-zA-Z0-9_-]+/g, "[REDACTED]")
    .replace(/sk-[a-zA-Z0-9_-]{16,}/g, "[REDACTED]")
    .replace(/AIza[a-zA-Z0-9_-]{16,}/g, "[REDACTED]")
    .replace(/Bearer\s+[a-zA-Z0-9._-]+/gi, "Bearer [REDACTED]");
}

function getOpenRouterConfig(): { apiKey: string; model: string; referer: string } {
  const apiKey = process.env.OPENROUTER_API_KEY?.trim() || "";
  if (
    !apiKey ||
    apiKey === "MY_OPENROUTER_API_KEY" ||
    apiKey === "YOUR_OPENROUTER_API_KEY"
  ) {
    throw new Error("OPENROUTER_API_KEY_MISSING");
  }
  const model = process.env.OPENROUTER_MODEL?.trim() || DEFAULT_OPENROUTER_MODEL;
  const referer = process.env.APP_URL?.trim() || "http://localhost:3000";
  return { apiKey, model, referer };
}

class UpstreamHttpError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

function formatApiError(error: unknown): { status: number; message: string } {
  if (error instanceof Error && error.message === "OPENROUTER_API_KEY_MISSING") {
    return {
      status: 503,
      message:
        "OpenRouter API key is not configured. Please set OPENROUTER_API_KEY in Settings > Secrets.",
    };
  }
  if (error instanceof Error && error.name === "TimeoutError") {
    return {
      status: 504,
      message: "The AI service took too long to respond. Please try again.",
    };
  }
  if (error instanceof UpstreamHttpError) {
    if (error.status === 401 || error.status === 403) {
      return {
        status: 401,
        message:
          "OpenRouter API key is invalid or unauthorized. Please verify OPENROUTER_API_KEY in Settings > Secrets.",
      };
    }
    if (error.status === 402) {
      return {
        status: 402,
        message:
          "OpenRouter account credit limit reached. Please check your OpenRouter balance.",
      };
    }
    if (error.status === 429) {
      return {
        status: 429,
        message: "Rate limit reached. Please wait a moment and try again.",
      };
    }
    return {
      status: error.status >= 400 && error.status < 600 ? error.status : 502,
      message: redactSecrets(error.message),
    };
  }

  return {
    status: 500,
    message: "Unable to process your request right now. Please try again.",
  };
}

function extractJsonString(raw: string): string {
  const trimmed = raw.trim();
  const fenced = trimmed.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/i);
  if (fenced && fenced[1]) {
    return fenced[1].trim();
  }
  const firstBrace = trimmed.indexOf("{");
  const lastBrace = trimmed.lastIndexOf("}");
  if (firstBrace !== -1 && lastBrace > firstBrace) {
    return trimmed.slice(firstBrace, lastBrace + 1);
  }
  return trimmed;
}

function validateTextInput(value: unknown, emptyMessage: string): string {
  if (typeof value !== "string" || !value.trim()) {
    throw new UpstreamHttpError(400, emptyMessage);
  }
  if (value.length > MAX_TEXT_LENGTH) {
    throw new UpstreamHttpError(
      400,
      `Input exceeds the ${MAX_TEXT_LENGTH.toLocaleString()} character limit.`
    );
  }
  return value;
}

function sanitizeLabel(value: unknown, fallback: string): string {
  if (typeof value !== "string") return fallback;
  const cleaned = value.replace(/[\r\n\t]+/g, " ").trim();
  if (!cleaned || cleaned.length > MAX_LABEL_LENGTH) return fallback;
  return cleaned;
}

async function runOpenRouterJson<T>(
  systemInstruction: string,
  userPrompt: string,
  fallback: T
): Promise<T> {
  const { apiKey, model, referer } = getOpenRouterConfig();

  const response = await fetch(OPENROUTER_API_URL, {
    method: "POST",
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "HTTP-Referer": referer,
      "X-Title": "LINGUAX",
    },
    body: JSON.stringify({
      model,
      temperature: 0.2,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: systemInstruction },
        { role: "user", content: userPrompt },
      ],
    }),
  });

  if (!response.ok) {
    let safeDetail = `OpenRouter request failed with status ${response.status}.`;
    try {
      const errBody = (await response.json()) as { error?: { message?: string } };
      if (typeof errBody?.error?.message === "string" && errBody.error.message.trim()) {
        safeDetail = redactSecrets(errBody.error.message.trim()).slice(0, 200);
      }
    } catch {
      // Keep generic error message when upstream body is not JSON
    }
    throw new UpstreamHttpError(response.status, safeDetail);
  }

  const data = (await response.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  const content = data?.choices?.[0]?.message?.content;
  if (typeof content !== "string" || !content.trim()) {
    return fallback;
  }

  try {
    const parsed = JSON.parse(extractJsonString(content)) as T;
    return parsed ?? fallback;
  } catch {
    throw new UpstreamHttpError(502, "Received an invalid response format from the AI service.");
  }
}

// Lightweight per-IP sliding-window rate limiter for /api/*
const rateBuckets = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 40;

function apiRateLimiter(req: Request, res: Response, next: NextFunction) {
  const ip = req.ip || req.socket.remoteAddress || "unknown";
  const now = Date.now();
  const bucket = rateBuckets.get(ip);

  if (!bucket || now > bucket.resetAt) {
    rateBuckets.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    next();
    return;
  }

  if (bucket.count >= RATE_LIMIT_MAX_REQUESTS) {
    res.status(429).json({
      error: "Too many requests. Please wait a minute before trying again.",
    });
    return;
  }

  bucket.count += 1;
  next();
}

const app = express();
app.disable("x-powered-by");
app.set("trust proxy", 1);

// Defensive security headers (omitting X-Frame-Options to preserve iframe preview compatibility)
app.use((_req: Request, res: Response, next: NextFunction) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  next();
});

app.use("/api", (_req: Request, res: Response, next: NextFunction) => {
  res.setHeader("Cache-Control", "no-store");
  next();
});

app.use("/api", apiRateLimiter);
app.use(express.json({ limit: "100kb" }));

// Handle malformed JSON bodies cleanly without leaking stack traces
app.use((err: unknown, _req: Request, res: Response, next: NextFunction) => {
  if (err instanceof SyntaxError && "body" in err) {
    res.status(400).json({ error: "Invalid JSON request body." });
    return;
  }
  next(err);
});

app.post("/api/translate", async (req: Request, res: Response) => {
  try {
    const body = (req.body || {}) as Record<string, unknown>;
    const text = validateTextInput(body.text, "Please enter text to translate.");
    const targetLang = sanitizeLabel(body.targetLang, "");
    if (!targetLang) {
      res.status(400).json({ error: "Please select a target language." });
      return;
    }
    const sourceLang = sanitizeLabel(body.sourceLang, "Auto-detect");

    const sourceInstruction =
      sourceLang === "Auto-detect"
        ? "Detect the source language automatically."
        : `The source language is ${sourceLang}.`;

    const result = await runOpenRouterJson(
      `You are an expert multilingual translator. ${sourceInstruction} Translate accurately into ${targetLang}, preserving tone, idioms, formatting, and nuance. Respond ONLY with a valid JSON object matching this exact schema: {"translatedText": string, "detectedLanguage": string, "romanization": string, "notes": string}. Set "romanization" to a Latin phonetic pronunciation guide if the target language uses a non-Latin script, otherwise empty string "".`,
      `Translate the following text into ${targetLang}:\n\n${text}`,
      {
        translatedText: "",
        detectedLanguage: sourceLang,
        romanization: "",
        notes: "",
      }
    );

    res.json({
      translatedText: typeof result.translatedText === "string" ? result.translatedText : "",
      detectedLanguage:
        typeof result.detectedLanguage === "string" ? result.detectedLanguage : sourceLang,
      romanization: typeof result.romanization === "string" ? result.romanization : "",
      notes: typeof result.notes === "string" ? result.notes : "",
    });
  } catch (error) {
    const formatted = formatApiError(error);
    console.error(`[translate] status=${formatted.status}`);
    res.status(formatted.status).json({ error: formatted.message });
  }
});

app.post("/api/grammar", async (req: Request, res: Response) => {
  try {
    const body = (req.body || {}) as Record<string, unknown>;
    const text = validateTextInput(body.text, "Please enter text to check.");
    const language = sanitizeLabel(body.language, "Auto-detect");

    const langContext =
      language === "Auto-detect"
        ? "Detect the language automatically."
        : `Use ${language} grammar, spelling, and punctuation standards.`;

    const result = await runOpenRouterJson(
      `You are a meticulous copy editor and grammar checker. ${langContext} Fix grammar, spelling, punctuation, and awkward phrasing while preserving the author's original voice and meaning. If the text already has zero errors, return an empty issues array and identical correctedText. Respond ONLY with a valid JSON object matching this exact schema: {"correctedText": string, "summary": string, "issues": [{"original": string, "correction": string, "category": "Grammar" | "Spelling" | "Punctuation" | "Clarity", "explanation": string}]}.`,
      `Check and correct the following text:\n\n${text}`,
      {
        correctedText: text,
        summary: "No changes needed.",
        issues: [] as Array<{
          original: string;
          correction: string;
          category: string;
          explanation: string;
        }>,
      }
    );

    const safeIssues = Array.isArray(result.issues)
      ? result.issues
          .filter((item) => item && typeof item === "object")
          .map((item) => ({
            original: typeof item.original === "string" ? item.original : "",
            correction: typeof item.correction === "string" ? item.correction : "",
            category: typeof item.category === "string" ? item.category : "Grammar",
            explanation: typeof item.explanation === "string" ? item.explanation : "",
          }))
      : [];

    res.json({
      correctedText: typeof result.correctedText === "string" ? result.correctedText : text,
      summary: typeof result.summary === "string" ? result.summary : "Review complete.",
      issues: safeIssues,
    });
  } catch (error) {
    const formatted = formatApiError(error);
    console.error(`[grammar] status=${formatted.status}`);
    res.status(formatted.status).json({ error: formatted.message });
  }
});

app.post("/api/rewrite", async (req: Request, res: Response) => {
  try {
    const body = (req.body || {}) as Record<string, unknown>;
    const text = validateTextInput(body.text, "Please enter text to rewrite.");

    const rawStyle = sanitizeLabel(body.style, "Professional");
    const chosenStyle = ALLOWED_STYLES.has(rawStyle) ? rawStyle : "Professional";

    const rawLength = sanitizeLabel(body.length, "Keep Similar");
    const chosenLength = ALLOWED_LENGTHS.has(rawLength) ? rawLength : "Keep Similar";

    const lengthInstruction =
      chosenLength === "Shorter"
        ? "Make the rewritten text noticeably more concise."
        : chosenLength === "More Detailed"
          ? "Expand slightly with clearer supporting flow while staying faithful to the meaning."
          : "Keep roughly the same length as the original.";

    const result = await runOpenRouterJson(
      `You are an accomplished editorial writer. Rewrite the user's text in a ${chosenStyle} style. ${lengthInstruction} Preserve all factual meaning and keep the same language as the input text. Respond ONLY with a valid JSON object matching this exact schema: {"rewrittenText": string, "alternatives": [string, string], "toneSummary": string}.`,
      `Rewrite this text in a ${chosenStyle} style:\n\n${text}`,
      {
        rewrittenText: text,
        alternatives: [] as string[],
        toneSummary: "",
      }
    );

    const safeAlts = Array.isArray(result.alternatives)
      ? result.alternatives.filter((a): a is string => typeof a === "string").slice(0, 3)
      : [];

    res.json({
      rewrittenText: typeof result.rewrittenText === "string" ? result.rewrittenText : text,
      alternatives: safeAlts,
      toneSummary: typeof result.toneSummary === "string" ? result.toneSummary : "",
    });
  } catch (error) {
    const formatted = formatApiError(error);
    console.error(`[rewrite] status=${formatted.status}`);
    res.status(formatted.status).json({ error: formatted.message });
  }
});

app.post("/api/transliterate", async (req: Request, res: Response) => {
  try {
    const body = (req.body || {}) as Record<string, unknown>;
    const text = validateTextInput(body.text, "Please enter text to transliterate.");

    const rawDirection = sanitizeLabel(body.direction, "to-native");
    const mode = ALLOWED_DIRECTIONS.has(rawDirection) ? rawDirection : "to-native";
    const scriptName = sanitizeLabel(body.targetScript, "Hindi (Devanagari)");

    const systemPrompt =
      mode === "to-latin"
        ? `You are a linguistics and orthography specialist. Transliterate (romanize) the given ${scriptName} native script text into clear Latin alphabet phonetics. Do NOT translate the meaning—strictly convert the sounds/characters into Latin script. Respond ONLY with a valid JSON object matching this exact schema: {"transliteratedText": string, "phoneticGuide": string, "wordMap": [{"source": string, "target": string, "pronunciation": string}]}.`
        : `You are a linguistics and orthography specialist. Transliterate the given phonetic Latin-script input into accurate ${scriptName} native script. Do NOT translate words from English unless they are phonetic words meant to be spelled in ${scriptName}; convert the spoken sounds accurately into ${scriptName} orthography. Respond ONLY with a valid JSON object matching this exact schema: {"transliteratedText": string, "phoneticGuide": string, "wordMap": [{"source": string, "target": string, "pronunciation": string}]}.`;

    const result = await runOpenRouterJson(
      systemPrompt,
      `Transliterate the following text:\n\n${text}`,
      {
        transliteratedText: "",
        phoneticGuide: "",
        wordMap: [] as Array<{ source: string; target: string; pronunciation: string }>,
      }
    );

    const safeWordMap = Array.isArray(result.wordMap)
      ? result.wordMap
          .filter((item) => item && typeof item === "object")
          .map((item) => ({
            source: typeof item.source === "string" ? item.source : "",
            target: typeof item.target === "string" ? item.target : "",
            pronunciation:
              typeof item.pronunciation === "string" ? item.pronunciation : "",
          }))
      : [];

    res.json({
      transliteratedText:
        typeof result.transliteratedText === "string" ? result.transliteratedText : "",
      phoneticGuide:
        typeof result.phoneticGuide === "string" ? result.phoneticGuide : "",
      wordMap: safeWordMap,
    });
  } catch (error) {
    const formatted = formatApiError(error);
    console.error(`[transliterate] status=${formatted.status}`);
    res.status(formatted.status).json({ error: formatted.message });
  }
});

async function startServer() {
  const isProd = process.env.NODE_ENV === "production";

  if (isProd) {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("/{*splat}", (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  } else {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);

    app.get("/{*splat}", async (req: Request, res: Response, next) => {
      try {
        const templatePath = path.resolve(__dirname, "index.html");
        const template = fs.readFileSync(templatePath, "utf-8");
        const html = await vite.transformIndexHtml(req.originalUrl, template);
        res.status(200).set({ "Content-Type": "text/html" }).end(html);
      } catch (err) {
        next(err);
      }
    });
  }

  const PORT = Number(process.env.PORT) || 3000;
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`LINGUAX server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
