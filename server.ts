import express from "express";
import type { Request, Response } from "express";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import path from "node:path";
import fs from "node:fs";
import { fileURLToPath } from "node:url";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const MODEL_NAME = "gemini-4-hydrogen";

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured in environment secrets.");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { "User-Agent": "aistudio-build" } },
  });
}

function formatApiError(error: unknown): { status: number; message: string } {
  const err = error as { status?: number; message?: string };
  const msg = err?.message || "An unexpected error occurred while processing your request.";
  const status = typeof err?.status === "number" ? err.status : 500;

  if (msg.includes("GEMINI_API_KEY is not configured")) {
    return {
      status: 503,
      message: "Gemini API key is not configured. Please check Settings > Secrets.",
    };
  }
  if (status === 403 || msg.includes("PERMISSION_DENIED") || msg.includes("API_KEY_INVALID")) {
    return {
      status: 403,
      message: "API key permission error. Please verify your Gemini API key in Settings > Secrets.",
    };
  }
  if (status === 429 || msg.includes("RESOURCE_EXHAUSTED")) {
    return {
      status: 429,
      message: "Rate limit reached. Please wait a moment and try again.",
    };
  }
  return { status, message: msg };
}

async function runStructuredInteraction<T>(
  systemInstruction: string,
  userPrompt: string,
  schema: Record<string, unknown>,
  fallback: T
): Promise<T> {
  const ai = getGeminiClient();
  const interaction = await ai.interactions.create({
    model: MODEL_NAME,
    input: userPrompt,
    system_instruction: systemInstruction,
    generation_config: {
      thinking_level: "low",
    },
    response_format: {
      type: "text",
      mime_type: "application/json",
      schema,
    },
    store: false,
  });

  const raw = interaction.output_text?.trim();
  if (!raw) {
    return fallback;
  }
  return JSON.parse(raw) as T;
}

const app = express();
app.use(express.json({ limit: "1mb" }));

app.post("/api/translate", async (req: Request, res: Response) => {
  try {
    const { text, sourceLang, targetLang } = req.body as {
      text?: string;
      sourceLang?: string;
      targetLang?: string;
    };

    if (!text || !text.trim()) {
      res.status(400).json({ error: "Please enter text to translate." });
      return;
    }
    if (!targetLang) {
      res.status(400).json({ error: "Please select a target language." });
      return;
    }

    const sourceInstruction =
      !sourceLang || sourceLang === "Auto-detect"
        ? "Detect the source language automatically."
        : `The source language is ${sourceLang}.`;

    const result = await runStructuredInteraction(
      `You are an expert multilingual translator. ${sourceInstruction} Translate accurately into ${targetLang}, preserving tone, idioms, formatting, and nuance. Return JSON only.`,
      `Translate the following text into ${targetLang}:\n\n${text}`,
      {
        type: "object",
        properties: {
          translatedText: {
            type: "string",
            description: "The translated text in the target language.",
          },
          detectedLanguage: {
            type: "string",
            description: "The detected or confirmed source language name in English.",
          },
          romanization: {
            type: "string",
            description:
              "Latin/phonetic pronunciation guide if the target language uses a non-Latin script; empty string otherwise.",
          },
          notes: {
            type: "string",
            description: "A concise 1-sentence note on cultural or phrasing nuance, if relevant.",
          },
        },
        required: ["translatedText", "detectedLanguage", "romanization", "notes"],
      },
      {
        translatedText: "",
        detectedLanguage: sourceLang || "Unknown",
        romanization: "",
        notes: "",
      }
    );

    res.json(result);
  } catch (error) {
    const formatted = formatApiError(error);
    res.status(formatted.status).json({ error: formatted.message });
  }
});

app.post("/api/grammar", async (req: Request, res: Response) => {
  try {
    const { text, language } = req.body as {
      text?: string;
      language?: string;
    };

    if (!text || !text.trim()) {
      res.status(400).json({ error: "Please enter text to check." });
      return;
    }

    const langContext =
      !language || language === "Auto-detect"
        ? "Detect the language automatically."
        : `Use ${language} grammar, spelling, and punctuation standards.`;

    const result = await runStructuredInteraction(
      `You are a meticulous copy editor and grammar checker. ${langContext} Fix grammar, spelling, punctuation, and awkward phrasing while preserving the author's original voice and meaning. If the text already has zero errors, return an empty issues array and identical correctedText.`,
      `Check and correct the following text:\n\n${text}`,
      {
        type: "object",
        properties: {
          correctedText: {
            type: "string",
            description: "The fully corrected version of the input text.",
          },
          summary: {
            type: "string",
            description: "A short 1-sentence summary of the edits made or confirmation that the text is clean.",
          },
          issues: {
            type: "array",
            description: "List of specific corrections made.",
            items: {
              type: "object",
              properties: {
                original: { type: "string", description: "Original snippet with the issue." },
                correction: { type: "string", description: "Corrected replacement snippet." },
                category: {
                  type: "string",
                  description: "One of: Grammar, Spelling, Punctuation, Clarity",
                },
                explanation: {
                  type: "string",
                  description: "Brief plain-English reason for the correction.",
                },
              },
              required: ["original", "correction", "category", "explanation"],
            },
          },
        },
        required: ["correctedText", "summary", "issues"],
      },
      {
        correctedText: text,
        summary: "No changes needed.",
        issues: [],
      }
    );

    res.json(result);
  } catch (error) {
    const formatted = formatApiError(error);
    res.status(formatted.status).json({ error: formatted.message });
  }
});

app.post("/api/rewrite", async (req: Request, res: Response) => {
  try {
    const { text, style, length } = req.body as {
      text?: string;
      style?: string;
      length?: string;
    };

    if (!text || !text.trim()) {
      res.status(400).json({ error: "Please enter text to rewrite." });
      return;
    }

    const chosenStyle = style || "Professional";
    const lengthInstruction =
      length === "Shorter"
        ? "Make the rewritten text noticeably more concise."
        : length === "More Detailed"
          ? "Expand slightly with clearer supporting flow while staying faithful to the meaning."
          : "Keep roughly the same length as the original.";

    const result = await runStructuredInteraction(
      `You are an accomplished editorial writer. Rewrite the user's text in a ${chosenStyle} style. ${lengthInstruction} Preserve all factual meaning and keep the same language as the input text.`,
      `Rewrite this text in a ${chosenStyle} style:\n\n${text}`,
      {
        type: "object",
        properties: {
          rewrittenText: {
            type: "string",
            description: "The primary rewritten version in the requested style.",
          },
          alternatives: {
            type: "array",
            description: "Two distinct alternative phrasing variations in the same style.",
            items: { type: "string" },
          },
          toneSummary: {
            type: "string",
            description: "A concise 1-sentence note describing the stylistic adjustments applied.",
          },
        },
        required: ["rewrittenText", "alternatives", "toneSummary"],
      },
      {
        rewrittenText: text,
        alternatives: [],
        toneSummary: "",
      }
    );

    res.json(result);
  } catch (error) {
    const formatted = formatApiError(error);
    res.status(formatted.status).json({ error: formatted.message });
  }
});

app.post("/api/transliterate", async (req: Request, res: Response) => {
  try {
    const { text, targetScript, direction } = req.body as {
      text?: string;
      targetScript?: string;
      direction?: "to-native" | "to-latin";
    };

    if (!text || !text.trim()) {
      res.status(400).json({ error: "Please enter text to transliterate." });
      return;
    }

    const mode = direction === "to-latin" ? "to-latin" : "to-native";
    const scriptName = targetScript || "Hindi (Devanagari)";

    const systemPrompt =
      mode === "to-latin"
        ? `You are a linguistics and orthography specialist. Transliterate (romanize) the given ${scriptName} native script text into clear Latin alphabet phonetics. Do NOT translate the meaning—strictly convert the sounds/characters into Latin script.`
        : `You are a linguistics and orthography specialist. Transliterate the given phonetic Latin-script input into accurate ${scriptName} native script. Do NOT translate words from English unless they are phonetic words meant to be spelled in ${scriptName}; convert the spoken sounds accurately into ${scriptName} orthography.`;

    const result = await runStructuredInteraction(
      systemPrompt,
      `Transliterate the following text:\n\n${text}`,
      {
        type: "object",
        properties: {
          transliteratedText: {
            type: "string",
            description: "The resulting transliterated text in the target script.",
          },
          phoneticGuide: {
            type: "string",
            description: "Clean syllable-by-syllable pronunciation reading guide.",
          },
          wordMap: {
            type: "array",
            description: "Word-by-word transliteration breakdown.",
            items: {
              type: "object",
              properties: {
                source: { type: "string", description: "Original word." },
                target: { type: "string", description: "Transliterated word." },
                pronunciation: { type: "string", description: "Short phonetic cue." },
              },
              required: ["source", "target", "pronunciation"],
            },
          },
        },
        required: ["transliteratedText", "phoneticGuide", "wordMap"],
      },
      {
        transliteratedText: "",
        phoneticGuide: "",
        wordMap: [],
      }
    );

    res.json(result);
  } catch (error) {
    const formatted = formatApiError(error);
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
