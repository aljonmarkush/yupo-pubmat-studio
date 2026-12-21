import { NextResponse } from "next/server";
import type {
  BrandThemeId,
  CanvasFormatId,
  PhotoPosition,
  PubmatData,
  PubmatTemplate,
  VisualStyleId,
} from "@/types/pubmat";

const VALID_TEMPLATES: PubmatTemplate[] = [
  "officer",
  "dpblast",
  "recruitment",
  "event",
  "advisory",
  "spotlight",
  "birthday",
];
const VALID_STYLES: VisualStyleId[] = [
  "bento-grid",
  "editorial-poster",
  "swiss-clean",
];
const VALID_FORMATS: CanvasFormatId[] = [
  "square",
  "portrait",
  "story",
  "landscape",
];
const VALID_THEMES: BrandThemeId[] = ["midnight", "navy", "royal", "editorial"];
const VALID_POSITIONS: PhotoPosition[] = ["top", "center", "bottom"];

function sanitizePatch(raw: Record<string, unknown>): Partial<PubmatData> {
  const patch: Partial<PubmatData> = {};

  if (
    typeof raw.template === "string" &&
    VALID_TEMPLATES.includes(raw.template as PubmatTemplate)
  ) {
    patch.template = raw.template as PubmatTemplate;
  }
  if (
    typeof raw.visualStyle === "string" &&
    VALID_STYLES.includes(raw.visualStyle as VisualStyleId)
  ) {
    patch.visualStyle = raw.visualStyle as VisualStyleId;
  }
  if (
    typeof raw.format === "string" &&
    VALID_FORMATS.includes(raw.format as CanvasFormatId)
  ) {
    patch.format = raw.format as CanvasFormatId;
  }
  if (
    typeof raw.theme === "string" &&
    VALID_THEMES.includes(raw.theme as BrandThemeId)
  ) {
    patch.theme = raw.theme as BrandThemeId;
  }
  if (
    typeof raw.photoPosition === "string" &&
    VALID_POSITIONS.includes(raw.photoPosition as PhotoPosition)
  ) {
    patch.photoPosition = raw.photoPosition as PhotoPosition;
  }

  const stringFields: (keyof PubmatData)[] = [
    "eyebrow",
    "headline",
    "accentWord",
    "body",
    "date",
    "time",
    "venue",
    "highlights",
    "ctaNote",
    "personName",
    "personRole",
    "personAffiliation",
    "termLabel",
    "backdropText",
    "dpCaption",
    "footerEmail",
    "footerLink",
  ];

  for (const field of stringFields) {
    if (typeof raw[field] === "string") {
      (patch as Record<string, unknown>)[field] = raw[field];
    }
  }

  if (typeof raw.photoZoom === "number" && Number.isFinite(raw.photoZoom)) {
    patch.photoZoom = Math.min(1.6, Math.max(1.0, raw.photoZoom));
  }
  if (
    typeof raw.headlineScale === "number" &&
    Number.isFinite(raw.headlineScale)
  ) {
    patch.headlineScale = Math.min(1.35, Math.max(0.75, raw.headlineScale));
  }
  if (
    typeof raw.photoOverlayOpacity === "number" &&
    Number.isFinite(raw.photoOverlayOpacity)
  ) {
    patch.photoOverlayOpacity = Math.min(
      90,
      Math.max(20, raw.photoOverlayOpacity)
    );
  }

  const boolFields: (keyof PubmatData)[] = [
    "showDotGrid",
    "showAmbientGlow",
    "showFrameBorder",
  ];
  for (const field of boolFields) {
    if (typeof raw[field] === "boolean") {
      (patch as Record<string, unknown>)[field] = raw[field];
    }
  }

  return patch;
}

function localFallbackInterpreter(
  prompt: string,
  current: PubmatData
): { patch: Partial<PubmatData>; reply: string } {
  const q = prompt.toLowerCase();
  const patch: Partial<PubmatData> = {};
  const changes: string[] = [];

  if (q.includes("dp blast") || q.includes("dpblast") || q.includes("profile pic")) {
    patch.template = "dpblast";
    patch.format = "square";
    patch.eyebrow = "OFFICIAL DP BLAST";
    patch.headline = "UNITED YOUTH.";
    patch.accentWord = "LASTING PEACE.";
    changes.push("switched to 1:1 DP Blast layout");
  } else if (q.includes("officer") && !q.includes("vacan") && !q.includes("recruit") && !q.includes("looking")) {
    patch.template = "officer";
    patch.format = "portrait";
    patch.visualStyle = "editorial-poster";
    changes.push("switched to Officer Pubmat (4:5 Editorial Poster)");
  } else if (q.includes("birthday") || q.includes("hbd")) {
    patch.template = "birthday";
    patch.eyebrow = "YUP-O CELEBRATION";
    patch.headline = "HAPPY";
    patch.accentWord = "BIRTHDAY!";
    changes.push("switched to Happy Birthday template");
  } else if (q.includes("recruit") || q.includes("vacan") || q.includes("pio") || q.includes("mcm")) {
    patch.template = "recruitment";
    patch.eyebrow = "CALL FOR OFFICERS • 2026";
    patch.headline = "WE ARE LOOKING FOR";
    patch.accentWord = "NEW YUP-O OFFICERS.";
    changes.push("switched to Officer Vacancies layout");
  } else if (q.includes("spotlight") || q.includes("quote")) {
    patch.template = "spotlight";
    changes.push("switched to Spotlight Quote layout");
  } else if (q.includes("advisory") || q.includes("memo") || q.includes("announce")) {
    patch.template = "advisory";
    changes.push("switched to Official Advisory layout");
  } else if (q.includes("event") || q.includes("summit") || q.includes("seminar")) {
    patch.template = "event";
    changes.push("switched to Event Poster layout");
  }

  if (q.includes("bento") || q.includes("aws") || q.includes("tech") || q.includes("grid")) {
    patch.visualStyle = "bento-grid";
    changes.push("applied Bento Grid Glow style");
  } else if (q.includes("editorial") || q.includes("magazine") || q.includes("yes-o") || q.includes("ring")) {
    patch.visualStyle = "editorial-poster";
    changes.push("applied Editorial Poster style");
  } else if (q.includes("swiss") || q.includes("minimal")) {
    patch.visualStyle = "swiss-clean";
    changes.push("applied Swiss Clean style");
  }

  if (q.includes("white") || q.includes("light") || q.includes("bright")) {
    patch.theme = "editorial";
    changes.push("switched to Clean Light theme");
  } else if (q.includes("royal") || q.includes("blue")) {
    patch.theme = "royal";
    changes.push("switched to Royal Blue theme");
  } else if (q.includes("navy")) {
    patch.theme = "navy";
    changes.push("switched to YUP-O Navy theme");
  } else if (q.includes("dark") || q.includes("midnight")) {
    patch.theme = "midnight";
    changes.push("switched to Midnight Studio theme");
  }

  if (q.includes("square") || q.includes("1:1")) {
    patch.format = "square";
    changes.push("resized to 1:1 Square");
  } else if (q.includes("story") || q.includes("reel") || q.includes("9:16")) {
    patch.format = "story";
    changes.push("resized to 9:16 Story");
  } else if (q.includes("banner") || q.includes("landscape") || q.includes("16:9")) {
    patch.format = "landscape";
    changes.push("resized to 16:9 Banner");
  } else if (q.includes("portrait") || q.includes("4:5")) {
    patch.format = "portrait";
    changes.push("resized to 4:5 Portrait");
  }

  if (q.includes("bigger text") || q.includes("bigger headline") || q.includes("larger text")) {
    patch.headlineScale = Math.min(1.35, +(current.headlineScale + 0.15).toFixed(2));
    changes.push("increased headline scale");
  } else if (q.includes("smaller text") || q.includes("smaller headline")) {
    patch.headlineScale = Math.max(0.75, +(current.headlineScale - 0.15).toFixed(2));
    changes.push("reduced headline scale");
  }

  if (q.includes("zoom in")) {
    patch.photoZoom = Math.min(1.6, +(current.photoZoom + 0.15).toFixed(2));
    changes.push("zoomed photo in");
  } else if (q.includes("zoom out")) {
    patch.photoZoom = Math.max(1.0, +(current.photoZoom - 0.15).toFixed(2));
    changes.push("zoomed photo out");
  }

  if (changes.length === 0) {
    return {
      patch: {},
      reply:
        "Local quick-mode didn't catch a specific layout command. Add GEMINI_API_KEY to .env.local to unlock full AI copywriting & custom design editing, or try: 'Switch to DP Blast', 'Make an Officer Pubmat in Bento Grid', or 'Use Royal Blue theme'.",
    };
  }

  return {
    patch,
    reply: `Updated canvas: ${changes.join(", ")}. (Tip: add GEMINI_API_KEY in .env.local for full generative AI copy & custom edits.)`,
  };
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      prompt?: string;
      currentData?: PubmatData;
    };

    const prompt = body.prompt?.trim();
    const currentData = body.currentData;

    if (!prompt || !currentData) {
      return NextResponse.json(
        { error: "Missing prompt or currentData" },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;

    // Work immediately with local smart commands if no Gemini API key is configured yet
    if (!apiKey) {
      const result = localFallbackInterpreter(prompt, currentData);
      return NextResponse.json({ ...result, mode: "local" });
    }

    // Strip potentially huge base64 images before sending context to Gemini
    const { photoUrl: _p, logoUrl: _l, ...safeCurrentState } = currentData;
    void _p;
    void _l;

    const systemInstruction = `You are the Creative Director AI embedded inside the YUP-O Pubmat Studio (Youth United for Peace Organization — Tabuk City, Kalinga).
Your job is to interpret the user's design/content change request and return a JSON object with:
{
  "reply": "Short, clear confirmation of what you changed (1-2 sentences).",
  "patch": { ...only the PubmatData fields that should change... }
}

Available enum values:
- template: "officer" | "dpblast" | "recruitment" | "event" | "advisory" | "spotlight" | "birthday"
- visualStyle: "bento-grid" (luminous modular grid + corner brackets + crosshairs) | "editorial-poster" (giant backdrop typography + geometric rings + layered frames) | "swiss-clean" (sharp minimalist hairline rules)
- format: "square" (1:1, best for DP blast & IG) | "portrait" (4:5, best for FB officer/event posts) | "story" (9:16) | "landscape" (16:9)
- theme: "midnight" (#050914 dark) | "navy" (deep YUP-O navy) | "royal" (vibrant royal blue) | "editorial" (clean bright light paper)
- photoPosition: "top" | "center" | "bottom"
- photoZoom: number between 1.0 and 1.6
- headlineScale: number between 0.75 and 1.35
- photoOverlayOpacity: number between 20 and 90

Other editable string fields:
eyebrow, headline, accentWord, body, date, time, venue, highlights (for recruitment use "Role Title | SLOT BADGE | Short duties" one per line; for advisory use one bullet per line), ctaNote, personName, personRole, personAffiliation, termLabel (e.g. "'26–'27"), backdropText (short bold background word e.g. "YUP-O" or "PEACE"), dpCaption (Facebook DP blast caption with hashtags), footerEmail, footerLink.

Boolean layer toggles: showDotGrid, showAmbientGlow, showFrameBorder.

Rules:
- Keep YUP-O branding accurate (Youth United for Peace Organization, Tabuk City, Kalinga, website yupo-website.vercel.app).
- For DP blast requests, default format to "square" and generate an engaging, copy-paste-ready "dpCaption".
- For Officer pubmat requests, format nicely with "personName", "personRole", "personAffiliation", "termLabel", and bold "backdropText" (like "YUP-O").
- Return ONLY valid JSON.`;

    const geminiRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
        apiKey
      )}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemInstruction }] },
          contents: [
            {
              role: "user",
              parts: [
                {
                  text: `Current Pubmat State:\n${JSON.stringify(
                    safeCurrentState,
                    null,
                    2
                  )}\n\nUser Request:\n${prompt}`,
                },
              ],
            },
          ],
          generationConfig: {
            temperature: 0.5,
            responseMimeType: "application/json",
          },
        }),
      }
    );

    if (!geminiRes.ok) {
      const fallback = localFallbackInterpreter(prompt, currentData);
      return NextResponse.json({
        ...fallback,
        mode: "fallback",
      });
    }

    const geminiJson = (await geminiRes.json()) as {
      candidates?: Array<{
        content?: { parts?: Array<{ text?: string }> };
      }>;
    };

    const rawText = geminiJson.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawText) {
      throw new Error("Empty Gemini response");
    }

    const parsed = JSON.parse(rawText) as {
      reply?: string;
      patch?: Record<string, unknown>;
    };

    const patch = sanitizePatch(parsed.patch || {});
    const reply =
      typeof parsed.reply === "string" && parsed.reply.trim()
        ? parsed.reply.trim()
        : "Applied your design update to the canvas.";

    return NextResponse.json({ patch, reply, mode: "gemini" });
  } catch (error) {
    console.error("AI Assistant error:", error);
    return NextResponse.json(
      { error: "Unable to process AI request right now." },
      { status: 500 }
    );
  }
}