export type VoiceEmotion = "warm" | "cheerful" | "calm" | "clear";
export type VoicePersona = "neural_female" | "neural_male" | "gemini_expressive";

export interface EmotionPreset {
  id: VoiceEmotion;
  labelBn: string;
  pitch: number;
  rate: number;
}

export interface PersonaOption {
  id: VoicePersona;
  labelBn: string;
}

export const VOICE_EMOTIONS: EmotionPreset[] = [
  { id: "warm", labelBn: "আন্তরিক ও স্বাভাবিক", pitch: 1.03, rate: 1.08 },
  { id: "cheerful", labelBn: "উৎসাহী ও প্রাণবন্ত", pitch: 1.1, rate: 1.15 },
  { id: "calm", labelBn: "শান্ত ও আবেগপূর্ণ", pitch: 0.96, rate: 1.0 },
  { id: "clear", labelBn: "ধীর ও স্পষ্ট উচ্চারণ", pitch: 1.0, rate: 0.92 },
];

export const VOICE_PERSONAS: PersonaOption[] = [
  { id: "neural_female", labelBn: "স্বাভাবিক নারী কণ্ঠ (Human)" },
  { id: "neural_male", labelBn: "সৌম্য পুরুষ কণ্ঠ (Human)" },
  { id: "gemini_expressive", labelBn: "আবেগী স্টুডিও কণ্ঠ (Expressive)" },
];

let cachedVoices: SpeechSynthesisVoice[] = [];
let queueTimers: number[] = [];
let activeSessionId = 0;
let activeFetchController: AbortController | null = null;
let sharedAudio: HTMLAudioElement | null = null;

// Client-side Blob URL cache so replaying phrases is 0ms instant with zero network calls
const clientAudioCache = new Map<string, string>();
function cacheBlobUrl(key: string, url: string) {
  if (clientAudioCache.size > 80) {
    const firstKey = clientAudioCache.keys().next().value;
    if (firstKey) {
      const oldUrl = clientAudioCache.get(firstKey);
      if (oldUrl) URL.revokeObjectURL(oldUrl);
      clientAudioCache.delete(firstKey);
    }
  }
  clientAudioCache.set(key, url);
}

// 1-frame silent WAV to unlock mobile HTMLAudioElement playback inside user gestures
const SILENT_WAV_DATA_URI =
  "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA";

function getSharedAudio(): HTMLAudioElement | null {
  if (typeof window === "undefined") return null;
  if (!sharedAudio) {
    sharedAudio = new Audio();
    sharedAudio.preload = "auto";
  }
  return sharedAudio;
}

export function unlockAudioPlayback(): void {
  try {
    const audio = getSharedAudio();
    if (!audio) return;
    if (audio.paused && !audio.currentSrc) {
      audio.src = SILENT_WAV_DATA_URI;
      audio.volume = 0;
      const p = audio.play();
      if (p && typeof p.then === "function") {
        p.then(() => {
          audio.pause();
          audio.volume = 1;
        }).catch(() => {
          audio.volume = 1;
        });
      }
    }
  } catch {
    // Ignore autoplay restriction issues
  }
}

function refreshVoices(): SpeechSynthesisVoice[] {
  try {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      const list = window.speechSynthesis.getVoices();
      if (list.length > 0) {
        cachedVoices = list;
      }
    }
  } catch {
    // Ignore browser speech synthesis quirks
  }
  return cachedVoices;
}

if (typeof window !== "undefined" && "speechSynthesis" in window) {
  refreshVoices();
  try {
    window.speechSynthesis.addEventListener("voiceschanged", refreshVoices);
  } catch {
    // Older browsers fallback
  }
}

function scoreVoiceQuality(voice: SpeechSynthesisVoice, targetLang: string): number {
  const vLang = voice.lang.toLowerCase();
  const tLang = targetLang.toLowerCase();
  const baseLang = tLang.split("-")[0];

  let score = 0;
  if (vLang === tLang) score += 100;
  else if (vLang.startsWith(tLang)) score += 85;
  else if (vLang.startsWith(baseLang)) score += 60;
  else return -1;

  const name = voice.name.toLowerCase();
  if (name.includes("natural") || name.includes("neural")) score += 50;
  if (name.includes("online")) score += 35;
  if (name.includes("google")) score += 30;
  if (name.includes("enhanced") || name.includes("premium") || name.includes("siri")) {
    score += 25;
  }
  if (name.includes("espeak") || name.includes("robot")) score -= 40;

  return score;
}

export function getBestVoiceForLang(
  langCode: string,
  preferredVoiceURI?: string
): SpeechSynthesisVoice | null {
  const voices = cachedVoices.length > 0 ? cachedVoices : refreshVoices();
  if (voices.length === 0) return null;

  if (preferredVoiceURI) {
    const chosen = voices.find((v) => v.voiceURI === preferredVoiceURI);
    if (chosen) return chosen;
  }

  let bestVoice: SpeechSynthesisVoice | null = null;
  let bestScore = -1;

  for (const v of voices) {
    const s = scoreVoiceQuality(v, langCode);
    if (s > bestScore) {
      bestScore = s;
      bestVoice = v;
    }
  }

  return bestVoice;
}

export function getVoicesForLanguage(langCode: string): SpeechSynthesisVoice[] {
  const voices = cachedVoices.length > 0 ? cachedVoices : refreshVoices();
  const baseLang = langCode.split("-")[0].toLowerCase();
  const sorted = voices
    .filter((v) => v.lang.toLowerCase().startsWith(baseLang))
    .sort((a, b) => scoreVoiceQuality(b, langCode) - scoreVoiceQuality(a, langCode));

  const seen = new Set<string>();
  return sorted.filter((v) => {
    const uri = v.voiceURI || v.name;
    if (seen.has(uri)) return false;
    seen.add(uri);
    return true;
  });
}

function clearTimers() {
  for (const id of queueTimers) {
    window.clearTimeout(id);
  }
  queueTimers = [];
}

export function stopSpeaking(): void {
  activeSessionId++;
  clearTimers();
  if (activeFetchController) {
    try {
      activeFetchController.abort();
    } catch {
      // Ignore abort errors
    }
    activeFetchController = null;
  }
  try {
    if (sharedAudio) {
      sharedAudio.onended = null;
      sharedAudio.onerror = null;
      sharedAudio.pause();
    }
  } catch {
    // Ignore audio pause errors
  }
  try {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  } catch {
    // Ignore
  }
}

interface ProsodyChunk {
  text: string;
  pitchOffset: number;
  rateOffset: number;
  pauseAfterMs: number;
}

function splitIntoExpressiveChunks(rawText: string): ProsodyChunk[] {
  const cleaned = rawText
    .replace(/\[নাম\]/g, "বন্ধু")
    .replace(/\[Name\]/gi, "friend")
    .replace(/\([^)]*\)/g, "")
    .trim();

  if (!cleaned) return [];

  const parts = cleaned
    .split(/(?<=[।?!.,;！？।])\s+/)
    .map((p) => p.trim())
    .filter(Boolean);

  if (parts.length <= 1) {
    const isQuestion = /[?？]$/.test(cleaned);
    const isExclaim = /[!！]$/.test(cleaned);
    return [
      {
        text: cleaned,
        pitchOffset: isQuestion ? 0.08 : isExclaim ? 0.05 : 0,
        rateOffset: isQuestion ? -0.02 : isExclaim ? 0.03 : 0,
        pauseAfterMs: 0,
      },
    ];
  }

  return parts.map((part, idx) => {
    const isQuestion = /[?？]$/.test(part);
    const isExclaim = /[!！]$/.test(part);
    const isComma = /[,;،]$/.test(part);
    return {
      text: part,
      pitchOffset: isQuestion ? 0.09 : isExclaim ? 0.06 : idx === 0 ? 0.02 : -0.02,
      rateOffset: isQuestion ? -0.02 : isExclaim ? 0.03 : 0,
      pauseAfterMs: isComma ? 110 : 180,
    };
  });
}

function speakWithBrowserFallback(
  text: string,
  langCode: string,
  emotion: VoiceEmotion,
  sessionId: number,
  onEnd?: () => void
): void {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    onEnd?.();
    return;
  }
  try {
    const synth = window.speechSynthesis;
    try {
      if (synth.paused) synth.resume();
    } catch {
      // Ignore
    }

    const preset =
      VOICE_EMOTIONS.find((e) => e.id === emotion) || VOICE_EMOTIONS[0];
    const voice = getBestVoiceForLang(langCode);
    const chunks = splitIntoExpressiveChunks(text);

    if (chunks.length === 0) {
      onEnd?.();
      return;
    }

    let chunkIndex = 0;
    const speakNext = () => {
      if (sessionId !== activeSessionId || chunkIndex >= chunks.length) {
        if (sessionId === activeSessionId) onEnd?.();
        return;
      }

      const chunk = chunks[chunkIndex++];
      try {
        const utterance = new SpeechSynthesisUtterance(chunk.text);
        utterance.lang = voice?.lang || langCode;
        if (voice) utterance.voice = voice;

        utterance.pitch = Math.min(
          1.4,
          Math.max(0.75, preset.pitch + chunk.pitchOffset)
        );
        utterance.rate = Math.min(
          1.25,
          Math.max(0.65, preset.rate + chunk.rateOffset)
        );
        utterance.volume = 1.0;

        utterance.onend = () => {
          if (sessionId !== activeSessionId) return;
          if (chunkIndex < chunks.length) {
            const t = window.setTimeout(speakNext, chunk.pauseAfterMs);
            queueTimers.push(t);
          } else {
            onEnd?.();
          }
        };
        utterance.onerror = () => {
          if (sessionId === activeSessionId) onEnd?.();
        };

        synth.speak(utterance);
      } catch {
        onEnd?.();
      }
    };

    const startTimer = window.setTimeout(speakNext, 25);
    queueTimers.push(startTimer);
  } catch {
    onEnd?.();
  }
}

function normalizePersona(personaOrUri?: string): VoicePersona {
  if (
    personaOrUri === "neural_female" ||
    personaOrUri === "neural_male" ||
    personaOrUri === "gemini_expressive"
  ) {
    return personaOrUri;
  }
  return "neural_female";
}

function playBlobUrl(
  blobUrl: string,
  sessionId: number,
  fallbackArgs: { text: string; langCode: string; emotion: VoiceEmotion },
  onEnd?: () => void
) {
  const audio = getSharedAudio();
  if (!audio || sessionId !== activeSessionId) {
    onEnd?.();
    return;
  }

  audio.volume = 1;
  audio.src = blobUrl;
  audio.onended = () => {
    if (sessionId === activeSessionId) onEnd?.();
  };
  audio.onerror = () => {
    if (sessionId === activeSessionId) {
      speakWithBrowserFallback(
        fallbackArgs.text,
        fallbackArgs.langCode,
        fallbackArgs.emotion,
        sessionId,
        onEnd
      );
    }
  };

  const p = audio.play();
  if (p && typeof p.catch === "function") {
    p.catch(() => {
      if (sessionId === activeSessionId) {
        speakWithBrowserFallback(
          fallbackArgs.text,
          fallbackArgs.langCode,
          fallbackArgs.emotion,
          sessionId,
          onEnd
        );
      }
    });
  }
}

export function speakText(
  text: string,
  langCode: string,
  emotion: VoiceEmotion = "warm",
  personaOrVoiceURI?: string,
  onStart?: () => void,
  onEnd?: () => void
): void {
  if (typeof window === "undefined" || !text?.trim()) {
    onEnd?.();
    return;
  }

  stopSpeaking();
  const sessionId = activeSessionId;
  const persona = normalizePersona(personaOrVoiceURI);
  const cleanedText = text.trim();
  const cacheKey = `${langCode.toLowerCase()}|${emotion}|${persona}|${cleanedText}`;

  onStart?.();

  // 1. Instant 0ms playback if already synthesized and cached in browser
  const cachedUrl = clientAudioCache.get(cacheKey);
  if (cachedUrl) {
    playBlobUrl(cachedUrl, sessionId, { text: cleanedText, langCode, emotion }, onEnd);
    return;
  }

  // 2. If truly offline, use browser offline fallback
  if (typeof navigator !== "undefined" && !navigator.onLine) {
    speakWithBrowserFallback(cleanedText, langCode, emotion, sessionId, onEnd);
    return;
  }

  // 3. Request studio-quality 100% Human Neural Audio from /api/tts
  const controller = new AbortController();
  activeFetchController = controller;
  const timeoutId = window.setTimeout(() => controller.abort(), 7500);

  fetch("/api/tts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    signal: controller.signal,
    body: JSON.stringify({
      text: cleanedText,
      speechLang: langCode,
      emotion,
      persona,
    }),
  })
    .then(async (res) => {
      window.clearTimeout(timeoutId);
      if (!res.ok) throw new Error("TTS failed");
      const blob = await res.blob();
      if (!blob || blob.size < 128) throw new Error("Empty TTS blob");
      const url = URL.createObjectURL(blob);
      cacheBlobUrl(cacheKey, url);
      if (sessionId === activeSessionId) {
        playBlobUrl(url, sessionId, { text: cleanedText, langCode, emotion }, onEnd);
      }
    })
    .catch(() => {
      window.clearTimeout(timeoutId);
      if (sessionId === activeSessionId) {
        speakWithBrowserFallback(cleanedText, langCode, emotion, sessionId, onEnd);
      }
    });
}

export function playInlineAudio(
  base64Audio: string,
  mimeType: string,
  text: string,
  langCode: string,
  emotion: VoiceEmotion = "warm",
  personaOrVoiceURI?: string,
  onStart?: () => void,
  onEnd?: () => void
): void {
  if (typeof window === "undefined" || !base64Audio) {
    speakText(text, langCode, emotion, personaOrVoiceURI, onStart, onEnd);
    return;
  }

  try {
    stopSpeaking();
    const sessionId = activeSessionId;
    const persona = normalizePersona(personaOrVoiceURI);
    const cleanedText = text.trim();
    const cacheKey = `${langCode.toLowerCase()}|${emotion}|${persona}|${cleanedText}`;

    const binary = window.atob(base64Audio);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    const blob = new Blob([bytes], { type: mimeType || "audio/mpeg" });
    const url = URL.createObjectURL(blob);
    cacheBlobUrl(cacheKey, url);

    onStart?.();
    playBlobUrl(url, sessionId, { text: cleanedText, langCode, emotion }, onEnd);
  } catch {
    speakText(text, langCode, emotion, personaOrVoiceURI, onStart, onEnd);
  }
}

export function prefetchSpeech(
  text: string,
  langCode: string,
  emotion: VoiceEmotion = "warm",
  personaOrVoiceURI?: string
): void {
  if (
    typeof window === "undefined" ||
    !text?.trim() ||
    (typeof navigator !== "undefined" && !navigator.onLine)
  ) {
    return;
  }
  const persona = normalizePersona(personaOrVoiceURI);
  const cleanedText = text.trim();
  const cacheKey = `${langCode.toLowerCase()}|${emotion}|${persona}|${cleanedText}`;
  if (clientAudioCache.has(cacheKey)) return;

  fetch("/api/tts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      text: cleanedText,
      speechLang: langCode,
      emotion,
      persona,
    }),
  })
    .then(async (res) => {
      if (!res.ok) return;
      const blob = await res.blob();
      if (!blob || blob.size < 128) return;
      if (!clientAudioCache.has(cacheKey)) {
        cacheBlobUrl(cacheKey, URL.createObjectURL(blob));
      }
    })
    .catch(() => {
      // Silent background warm-up
    });
}

export interface SpeechRecognitionResultEventLike {
  results: {
    [index: number]: {
      [index: number]: {
        transcript: string;
      };
    };
  };
}

export interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  onresult: ((event: SpeechRecognitionResultEventLike) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
}

export function getSpeechRecognitionConstructor():
  | (new () => SpeechRecognitionInstance)
  | null {
  if (typeof window === "undefined") return null;
  try {
    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionInstance;
      webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
    };
    return win.SpeechRecognition || win.webkitSpeechRecognition || null;
  } catch {
    return null;
  }
}
