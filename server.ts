import express from "express";
import { createServer } from "http";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { MsEdgeTTS, OUTPUT_FORMAT } from "msedge-tts";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;

let cachedAi: GoogleGenAI | null = null;
function getAiClient(): GoogleGenAI {
  if (cachedAi) return cachedAi;
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured in environment secrets.");
  }
  cachedAi = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
  return cachedAi;
}

// Dedicated v1beta client for Gemini 3.8 TTS & Gemini 3.5 Transcribe (SDK 3.x defaults to v1)
let cachedTtsAi: GoogleGenAI | null = null;
function getTtsAiClient(): GoogleGenAI {
  if (cachedTtsAi) return cachedTtsAi;
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured in environment secrets.");
  }
  cachedTtsAi = new GoogleGenAI({
    apiKey,
    apiVersion: "v1beta",
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
  return cachedTtsAi;
}

// Fast in-memory cache to avoid duplicate API round-trips
const memoryCache = new Map<string, unknown>();
function setMemCache(key: string, value: unknown) {
  if (memoryCache.size > 300) {
    const firstKey = memoryCache.keys().next().value;
    if (firstKey) memoryCache.delete(firstKey);
  }
  memoryCache.set(key, value);
}

// Dedicated in-memory binary cache for synthesized human neural audio clips
const ttsAudioCache = new Map<string, { buffer: Buffer; mimeType: string }>();
function setTtsCache(key: string, value: { buffer: Buffer; mimeType: string }) {
  if (ttsAudioCache.size > 160) {
    const firstKey = ttsAudioCache.keys().next().value;
    if (firstKey) ttsAudioCache.delete(firstKey);
  }
  ttsAudioCache.set(key, value);
}

async function callWithRetry<T>(fn: () => Promise<T>, retries = 1): Promise<T> {
  let lastErr: unknown;
  for (let i = 0; i <= retries; i++) {
    try {
      return await fn();
    } catch (err: unknown) {
      lastErr = err;
      const status = (err as { status?: number })?.status;
      if (status && status >= 400 && status < 500 && status !== 429) {
        throw err;
      }
      if (i < retries) {
        await new Promise((r) => setTimeout(r, 250 * (i + 1)));
      }
    }
  }
  throw lastErr;
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function cleanSpeechText(raw: string): string {
  return raw
    .replace(/\[নাম\]/g, "বন্ধু")
    .replace(/\[Name\]/gi, "friend")
    .replace(/\([^)]*\)/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 450);
}

const EDGE_VOICE_MAP: Record<string, { female: string; male: string }> = {
  "bn-in": { female: "bn-IN-TanishaaNeural", male: "bn-IN-BashkarNeural" },
  "bn-bd": { female: "bn-BD-NabanitaNeural", male: "bn-BD-PradeepNeural" },
  "hi-in": { female: "hi-IN-SwaraNeural", male: "hi-IN-MadhurNeural" },
  "sa-in": { female: "hi-IN-SwaraNeural", male: "hi-IN-MadhurNeural" },
  "en-in": { female: "en-IN-NeerjaExpressiveNeural", male: "en-IN-PrabhatNeural" },
  "en-gb": { female: "en-GB-SoniaNeural", male: "en-GB-RyanNeural" },
  "en-us": { female: "en-US-AvaMultilingualNeural", male: "en-US-AndrewMultilingualNeural" },
  "ja-jp": { female: "ja-JP-NanamiNeural", male: "ja-JP-KeitaNeural" },
  "es-es": { female: "es-ES-ElviraNeural", male: "es-ES-AlvaroNeural" },
  "es-mx": { female: "es-MX-DaliaNeural", male: "es-MX-JorgeNeural" },
  "ko-kr": { female: "ko-KR-SunHiNeural", male: "ko-KR-InJoonNeural" },
  "ar-sa": { female: "ar-SA-ZariyahNeural", male: "ar-SA-HamedNeural" },
  "fr-fr": { female: "fr-FR-YvetteNeural", male: "fr-FR-YvesNeural" },
  "de-ch": { female: "de-CH-LeniNeural", male: "de-CH-JanNeural" },
  "de-de": { female: "de-DE-KatjaNeural", male: "de-DE-ConradNeural" },
  "ta-in": { female: "ta-IN-PallaviNeural", male: "ta-IN-ValluvarNeural" },
  "te-in": { female: "te-IN-ShrutiNeural", male: "te-IN-MohanNeural" },
  "kn-in": { female: "kn-IN-SapnaNeural", male: "kn-IN-GaganNeural" },
  "ml-in": { female: "ml-IN-SobhanaNeural", male: "ml-IN-MidhunNeural" },
  "mr-in": { female: "mr-IN-AarohiNeural", male: "mr-IN-ManoharNeural" },
  "gu-in": { female: "gu-IN-DhwaniNeural", male: "gu-IN-NiranjanNeural" },
  "ur-in": { female: "ur-IN-GulNeural", male: "ur-IN-SalmanNeural" },
  "ne-np": { female: "ne-NP-HemkalaNeural", male: "ne-NP-SagarNeural" },
  "as-in": { female: "bn-IN-TanishaaNeural", male: "bn-IN-BashkarNeural" },
  "or-in": { female: "bn-IN-TanishaaNeural", male: "bn-IN-BashkarNeural" },
  "pa-in": { female: "hi-IN-SwaraNeural", male: "hi-IN-MadhurNeural" },
};

const EDGE_ONLY_FALLBACK_LOCALES = new Set(["as-in", "or-in", "pa-in"]);

function pickEdgeVoice(speechLang: string, persona: string): string {
  const norm = (speechLang || "en-IN").toLowerCase();
  const base = norm.split("-")[0];
  const pair =
    EDGE_VOICE_MAP[norm] ||
    Object.entries(EDGE_VOICE_MAP).find(([k]) => k.startsWith(base + "-"))?.[1] ||
    EDGE_VOICE_MAP["en-in"];
  return persona === "neural_male" ? pair.male : pair.female;
}

function getEdgeProsody(emotion: string): { rate: number; pitch: string } {
  switch (emotion) {
    case "cheerful":
      return { rate: 1.15, pitch: "+4%" };
    case "calm":
      return { rate: 1.0, pitch: "-2%" };
    case "clear":
      return { rate: 0.92, pitch: "+0%" };
    case "warm":
    default:
      return { rate: 1.08, pitch: "+2%" };
  }
}

function getGeminiEmotionStyle(emotion: string): string {
  switch (emotion) {
    case "cheerful":
      return "Cheerful, lively, enthusiastic human friend speaking at a natural upbeat conversational pace";
    case "calm":
      return "Calm, gentle, deeply empathetic human speaker at a natural steady conversational pace";
    case "clear":
      return "Warm, friendly human tutor speaking clearly at a crisp natural pace";
    case "warm":
    default:
      return "Warm, natural, expressive human friend replying immediately at a lively everyday conversational pace";
  }
}

// Persistent pooled Edge TTS connections per voiceName to eliminate 1s+ WebSocket handshake lag
const edgePool = new Map<string, Promise<MsEdgeTTS>>();

async function getPooledEdgeTts(voiceName: string): Promise<MsEdgeTTS> {
  let existing = edgePool.get(voiceName);
  if (!existing) {
    existing = (async () => {
      const tts = new MsEdgeTTS({
        connectionTimeoutMs: 6000,
        synthesisTimeoutMs: 10000,
      });
      await tts.setMetadata(voiceName, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
      return tts;
    })();
    edgePool.set(voiceName, existing);
    existing.catch(() => {
      if (edgePool.get(voiceName) === existing) {
        edgePool.delete(voiceName);
      }
    });
  }
  return existing;
}

async function streamEdgeAudio(
  tts: MsEdgeTTS,
  text: string,
  prosody: { rate: number; pitch: string }
): Promise<Buffer> {
  const { audioStream } = tts.toStream(escapeXml(text), prosody);
  const chunks: Buffer[] = [];
  for await (const chunk of audioStream) {
    chunks.push(Buffer.from(chunk));
  }
  const buffer = Buffer.concat(chunks);
  if (buffer.length === 0) {
    throw new Error("Empty Edge Neural audio stream");
  }
  return buffer;
}

async function synthesizeWithEdgeNeural(
  text: string,
  speechLang: string,
  emotion: string,
  persona: string
): Promise<{ buffer: Buffer; mimeType: string }> {
  const voiceName = pickEdgeVoice(speechLang, persona);
  const prosody = getEdgeProsody(emotion);

  try {
    const tts = await getPooledEdgeTts(voiceName);
    const buffer = await streamEdgeAudio(tts, text, prosody);
    return { buffer, mimeType: "audio/mpeg" };
  } catch {
    // Pooled socket may have closed after idle; evict and retry once cleanly
    const stale = edgePool.get(voiceName);
    edgePool.delete(voiceName);
    if (stale) {
      stale.then((t) => t.close()).catch(() => {});
    }
    const fresh = await getPooledEdgeTts(voiceName);
    const buffer = await streamEdgeAudio(fresh, text, prosody);
    return { buffer, mimeType: "audio/mpeg" };
  }
}

async function synthesizeWithGeminiTts(
  text: string,
  emotion: string,
  persona: string
): Promise<{ buffer: Buffer; mimeType: string }> {
  const ttsAi = getTtsAiClient();
  const voiceName = persona === "neural_male" ? "Charon" : emotion === "cheerful" ? "Puck" : "Kore";
  const style = getGeminiEmotionStyle(emotion);

  const response = await ttsAi.models.generateContent({
    model: "gemini-3.8-flash-lite-tts",
    contents: [
      {
        role: "user",
        parts: [
          {
            text,
            speechMetadata: { style },
          },
        ],
      },
    ],
    config: {
      responseModalities: ["AUDIO"],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName },
        },
      },
    },
  });

  const base64Audio =
    response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
  if (!base64Audio) {
    throw new Error("Gemini TTS returned empty audio payload");
  }
  return {
    buffer: Buffer.from(base64Audio, "base64"),
    mimeType: "audio/wav",
  };
}

async function synthesizeSpeechClip(
  rawText: string,
  speechLang: string,
  emotion: string,
  persona: string
): Promise<{ buffer: Buffer; mimeType: string }> {
  const cleaned = cleanSpeechText(rawText);
  if (!cleaned) {
    throw new Error("Empty speech text");
  }

  const normLang = String(speechLang || "bn-IN").toLowerCase();
  const normEmotion = String(emotion || "warm");
  const normPersona = String(persona || "neural_female");
  const cacheKey = `${normLang}|${normEmotion}|${normPersona}|${cleaned}`;

  const cached = ttsAudioCache.get(cacheKey);
  if (cached) return cached;

  const preferGemini =
    normPersona === "gemini_expressive" ||
    EDGE_ONLY_FALLBACK_LOCALES.has(normLang);

  let result: { buffer: Buffer; mimeType: string };
  if (preferGemini) {
    try {
      result = await synthesizeWithGeminiTts(cleaned, normEmotion, normPersona);
    } catch (geminiErr) {
      console.warn("Gemini TTS fallback to Edge Neural:", geminiErr);
      result = await synthesizeWithEdgeNeural(cleaned, normLang, normEmotion, normPersona);
    }
  } else {
    try {
      result = await synthesizeWithEdgeNeural(cleaned, normLang, normEmotion, normPersona);
    } catch (edgeErr) {
      console.warn("Edge Neural fallback to Gemini TTS:", edgeErr);
      result = await synthesizeWithGeminiTts(cleaned, normEmotion, normPersona);
    }
  }

  setTtsCache(cacheKey, result);
  return result;
}

const app = express();
app.use(express.json({ limit: "6mb" }));

app.post("/api/transcribe", async (req, res) => {
  try {
    const { audioBase64, mimeType = "audio/webm", language } = req.body ?? {};
    if (!audioBase64 || typeof audioBase64 !== "string") {
      return res.status(400).json({ error: "Audio data is required." });
    }

    const cleanMime = String(mimeType).split(";")[0].trim() || "audio/webm";
    const v1betaAi = getTtsAiClient();
    const langDesc = language?.nameEn
      ? `${language.nameEn} (${language.nativeName || ""}, ${language.region || ""})`
      : "the target language";

    const response = await callWithRetry(() =>
      v1betaAi.models.generateContent({
        model: "gemini-3.5-transcribe",
        contents: {
          parts: [
            {
              inlineData: {
                mimeType: cleanMime,
                data: audioBase64,
              },
            },
            {
              text: `Transcribe the exact spoken words in this audio accurately. The speaker is a native Bengali speaker practicing ${langDesc} and may speak in ${language?.nameEn || "the target language"}, Bengali, English, or a mix. Return ONLY the verbatim spoken text in its natural script without quotes, labels, or extra words. If there is only silence or noise, return an empty string.`,
            },
          ],
        },
      })
    );

    const text = (response.text ?? "").trim();
    return res.json({ text });
  } catch (err: unknown) {
    console.error("Error in /api/transcribe:", err);
    const status = (err as { status?: number })?.status;
    const message =
      err instanceof Error ? err.message : "Failed to transcribe audio.";
    return res.status(status === 429 ? 429 : 500).json({ error: message });
  }
});

app.post("/api/tts", async (req, res) => {
  try {
    const {
      text,
      speechLang = "bn-IN",
      emotion = "warm",
      persona = "neural_female",
    } = req.body ?? {};

    const cleaned = cleanSpeechText(String(text || ""));
    if (!cleaned) {
      return res.status(400).json({ error: "Text is required for TTS." });
    }

    const result = await synthesizeSpeechClip(
      cleaned,
      String(speechLang || "bn-IN"),
      String(emotion || "warm"),
      String(persona || "neural_female")
    );

    res.setHeader("Content-Type", result.mimeType);
    res.setHeader("Cache-Control", "public, max-age=86400");
    return res.send(result.buffer);
  } catch (err: unknown) {
    console.error("Error in /api/tts:", err);
    const message =
      err instanceof Error ? err.message : "Failed to synthesize speech.";
    return res.status(500).json({ error: message });
  }
});

app.post("/api/language-context", async (req, res) => {
  try {
    const { languageName, nativeName, country, region } = req.body ?? {};
    if (!languageName) {
      return res.status(400).json({ error: "Language name is required." });
    }

    const cacheKey = `ctx:${languageName}:${country}:${region}`;
    if (memoryCache.has(cacheKey)) {
      return res.json(memoryCache.get(cacheKey));
    }

    const ai = getAiClient();
    const prompt = `Concise Bengali cultural/linguistic guide for a Bengali speaker learning:
Language/Dialect: ${languageName} (${nativeName || languageName}), Country: ${country || "Global"}, Region: ${region || "Standard"}.
Return JSON with scriptInfo (2 sentences in Bengali), formality (1-2 sentences in Bengali), tipsForBengaliSpeakers (3 short Bengali tips), speechLang (BCP-47 tag), nativeName, nameBn.`;

    const response = await callWithRetry(() =>
      ai.models.generateContent({
        model: "gemini-3.5-flash-lite",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              scriptInfo: { type: Type.STRING },
              formality: { type: Type.STRING },
              tipsForBengaliSpeakers: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              speechLang: { type: Type.STRING },
              nativeName: { type: Type.STRING },
              nameBn: { type: Type.STRING },
            },
            required: [
              "scriptInfo",
              "formality",
              "tipsForBengaliSpeakers",
              "speechLang",
              "nativeName",
              "nameBn",
            ],
          },
        },
      })
    );

    const parsed = JSON.parse((response.text ?? "{}").trim());
    setMemCache(cacheKey, parsed);
    return res.json(parsed);
  } catch (err: unknown) {
    console.error("Error in /api/language-context:", err);
    const message =
      err instanceof Error ? err.message : "Failed to load language context.";
    return res.status(500).json({ error: message });
  }
});

app.post("/api/lesson", async (req, res) => {
  try {
    const { language, dayNumber, dayTitleBn, dayFocusBn } = req.body ?? {};
    if (!language || !dayNumber) {
      return res.status(400).json({ error: "Language and dayNumber are required." });
    }

    const cacheKey = `lesson:${language.id}:${dayNumber}`;
    if (memoryCache.has(cacheKey)) {
      return res.json(memoryCache.get(cacheKey));
    }

    const ai = getAiClient();
    const prompt = `Design Day ${dayNumber} lesson for a native Bengali speaker learning:
${language.nameEn} (${language.nativeName}) — ${language.country} -> ${language.region}.
Topic: ${dayTitleBn} (${dayFocusBn}).
Rules:
- Authentic dialect/language phrasing for ${language.region}.
- 4 practical phrases (targetScript, transliteration, bengaliPhonetic in বাংলা script, bengaliMeaning, 1-sentence usageNoteBn).
- 2-sentence grammarSpotlightBn in Bengali.
- 3 short speakingDrills.
- 1 multiple-choice exercise (3 options) with explanationBn.
- 1 realLifeChallengeBn.`;

    const response = await callWithRetry(() =>
      ai.models.generateContent({
        model: "gemini-3.5-flash-lite",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              grammarSpotlightBn: { type: Type.STRING },
              phrases: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    targetScript: { type: Type.STRING },
                    transliteration: { type: Type.STRING },
                    bengaliPhonetic: { type: Type.STRING },
                    bengaliMeaning: { type: Type.STRING },
                    usageNoteBn: { type: Type.STRING },
                  },
                  required: [
                    "id",
                    "targetScript",
                    "transliteration",
                    "bengaliPhonetic",
                    "bengaliMeaning",
                    "usageNoteBn",
                  ],
                },
              },
              speakingDrills: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    instructionBn: { type: Type.STRING },
                    targetPhrase: { type: Type.STRING },
                    phoneticBn: { type: Type.STRING },
                  },
                  required: ["id", "instructionBn", "targetPhrase", "phoneticBn"],
                },
              },
              exercise: {
                type: Type.OBJECT,
                properties: {
                  promptBn: { type: Type.STRING },
                  questionTarget: { type: Type.STRING },
                  questionPhoneticBn: { type: Type.STRING },
                  options: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        target: { type: Type.STRING },
                        phoneticBn: { type: Type.STRING },
                        meaningBn: { type: Type.STRING },
                      },
                      required: ["target", "phoneticBn", "meaningBn"],
                    },
                  },
                  correctIndex: { type: Type.INTEGER },
                  explanationBn: { type: Type.STRING },
                },
                required: [
                  "promptBn",
                  "questionTarget",
                  "questionPhoneticBn",
                  "options",
                  "correctIndex",
                  "explanationBn",
                ],
              },
              realLifeChallengeBn: { type: Type.STRING },
            },
            required: [
              "grammarSpotlightBn",
              "phrases",
              "speakingDrills",
              "exercise",
              "realLifeChallengeBn",
            ],
          },
        },
      })
    );

    const parsed = JSON.parse((response.text ?? "{}").trim());
    const phaseWeek =
      dayNumber <= 7 ? 1 : dayNumber <= 14 ? 2 : dayNumber <= 21 ? 3 : 4;

    const payload = {
      day: Number(dayNumber),
      languageId: language.id,
      titleBn: dayTitleBn,
      subtitleBn: dayFocusBn,
      phaseWeek,
      ...parsed,
    };

    setMemCache(cacheKey, payload);
    return res.json(payload);
  } catch (err: unknown) {
    console.error("Error in /api/lesson:", err);
    const message =
      err instanceof Error ? err.message : "Failed to generate lesson.";
    return res.status(500).json({ error: message });
  }
});

app.post("/api/tutor", async (req, res) => {
  try {
    const {
      language,
      scenario,
      dayNumber,
      dayTopicBn,
      history,
      userMessage,
      includeAudio = true,
      emotion = "warm",
      persona = "neural_female",
    } = req.body ?? {};
    if (!language || !userMessage) {
      return res
        .status(400)
        .json({ error: "Language and userMessage are required." });
    }

    const scenarioDesc =
      scenario === "lesson"
        ? `Day ${dayNumber}: ${dayTopicBn}`
        : scenario === "cafe_travel"
          ? "Natural local cafe, market, or travel roleplay"
          : "Warm, natural everyday human conversation";

    const recentHistory = Array.isArray(history)
      ? history
          .slice(-6)
          .map(
            (m: { role: string; targetText: string }) =>
              `${m.role === "user" ? "Learner" : "Tutor"}: ${m.targetText}`
          )
          .join("\n")
      : "";

    const ai = getAiClient();
    const prompt = `Warm, expressive native human tutor for ${language.nameEn} (${language.nativeName}, ${language.region}, ${language.country}) talking live with a Bengali speaker.
Scenario: ${scenarioDesc}
Recent chat:
${recentHistory || "(Start)"}
Learner said: "${userMessage}"

Rules:
- Reply directly and naturally to what the learner said (1-2 crisp spoken sentences in ${language.nameEn}/${language.region} with a friendly follow-up question to keep conversation flowing).
- If learner used Bengali/English, respond naturally in ${language.nameEn}.
- Return replyTarget, replyRoman, replyBengaliPhonetic (বাংলা উচ্চারণ), replyBengaliMeaning (বাংলা অর্থ), feedbackTipBn (1 short warm Bengali coaching tip), and 2 short suggestedFollowUps.`;

    const response = await callWithRetry(() =>
      ai.models.generateContent({
        model: "gemini-3.5-flash-lite",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              replyTarget: { type: Type.STRING },
              replyRoman: { type: Type.STRING },
              replyBengaliPhonetic: { type: Type.STRING },
              replyBengaliMeaning: { type: Type.STRING },
              feedbackTipBn: { type: Type.STRING },
              suggestedFollowUps: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    target: { type: Type.STRING },
                    phoneticBn: { type: Type.STRING },
                    meaningBn: { type: Type.STRING },
                  },
                  required: ["target", "phoneticBn", "meaningBn"],
                },
              },
            },
            required: [
              "replyTarget",
              "replyRoman",
              "replyBengaliPhonetic",
              "replyBengaliMeaning",
              "feedbackTipBn",
              "suggestedFollowUps",
            ],
          },
        },
      })
    );

    const parsed = JSON.parse((response.text ?? "{}").trim());

    if (includeAudio && parsed?.replyTarget) {
      try {
        const audioClip = await Promise.race([
          synthesizeSpeechClip(
            parsed.replyTarget,
            language.speechLang || "bn-IN",
            String(emotion || "warm"),
            String(persona || "neural_female")
          ),
          new Promise<never>((_, reject) =>
            setTimeout(() => reject(new Error("TTS inline timeout")), 3500)
          ),
        ]);
        parsed.audioBase64 = audioClip.buffer.toString("base64");
        parsed.audioMimeType = audioClip.mimeType;
      } catch {
        // Client will fall back gracefully to /api/tts if inline synthesis timed out
      }
    }

    return res.json(parsed);
  } catch (err: unknown) {
    console.error("Error in /api/tutor:", err);
    const status = (err as { status?: number })?.status;
    const message =
      err instanceof Error ? err.message : "Voice tutor could not respond.";
    return res.status(status === 429 ? 429 : 500).json({ error: message });
  }
});

async function startServer() {
  const httpServer = createServer(app);

  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
        ws: { server: httpServer },
        allowedHosts: true,
      },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("/{*path}", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  httpServer.listen(PORT, "0.0.0.0", () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

startServer();
