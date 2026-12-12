import React, { memo, useCallback, useEffect, useRef, useState } from "react";
import {
  Bookmark,
  Loader2,
  Mic,
  RotateCcw,
  Send,
  SlidersHorizontal,
  Square,
  Volume2,
  VolumeX,
} from "lucide-react";
import {
  BookmarkedPhrase,
  DailyLesson,
  LanguageOption,
  PhraseItem,
  TutorMessage,
  TutorReplyPayload,
  TutorScenario,
} from "../types";
import {
  getSpeechRecognitionConstructor,
  playInlineAudio,
  prefetchSpeech,
  SpeechRecognitionInstance,
  speakText,
  stopSpeaking,
  unlockAudioPlayback,
  VOICE_EMOTIONS,
  VOICE_PERSONAS,
  VoiceEmotion,
} from "../utils/speech";
import { buildInstantTutorReply } from "../utils/offlineTutor";

interface VoiceTutorViewProps {
  language: LanguageOption;
  dayNumber: number;
  dayTitleBn: string;
  currentLesson: DailyLesson | null;
  bookmarks: BookmarkedPhrase[];
  onToggleBookmark: (phrase: PhraseItem) => void;
  voiceEmotion: VoiceEmotion;
  onChangeEmotion: (emotion: VoiceEmotion) => void;
  preferredVoiceURI: string;
  onChangePreferredVoice: (persona: string) => void;
  isOnline: boolean;
  offlineMode: boolean;
}

const SCENARIOS: { id: TutorScenario; labelBn: string }[] = [
  { id: "lesson", labelBn: "আজকের পাঠ" },
  { id: "free", labelBn: "ফ্রি চ্যাট" },
  { id: "cafe_travel", labelBn: "ক্যাফে ও ভ্রমণ" },
];

interface MessageBubbleProps {
  msg: TutorMessage;
  language: LanguageOption;
  isBookmarked: boolean;
  onToggleBookmark: (phrase: PhraseItem) => void;
  voiceEmotion: VoiceEmotion;
  preferredVoiceURI: string;
}

const MessageBubble = memo(
  ({
    msg,
    language,
    isBookmarked,
    onToggleBookmark,
    voiceEmotion,
    preferredVoiceURI,
  }: MessageBubbleProps) => {
    if (msg.role === "user") {
      return (
        <div className="flex justify-end">
          <div className="max-w-[84%] sm:max-w-[70%] bg-gradient-to-br from-teal-700 to-emerald-600 text-white rounded-2xl rounded-br-xs px-3.5 py-2 shadow-xs">
            <div className="text-sm font-medium leading-snug">{msg.targetText}</div>
            <div className="text-[10px] text-teal-100 mt-0.5 text-right font-mono-num">
              {msg.timestamp}
            </div>
          </div>
        </div>
      );
    }

    const phraseObj: PhraseItem = {
      id: msg.id,
      targetScript: msg.targetText,
      transliteration: msg.transliteration,
      bengaliPhonetic: msg.bengaliPhonetic || "",
      bengaliMeaning: msg.bengaliMeaning || "",
      usageNoteBn: msg.tipBn || "",
    };

    return (
      <div className="flex justify-start">
        <div className="max-w-[94%] sm:max-w-[78%] bg-white border border-slate-200 rounded-2xl rounded-bl-xs p-3 space-y-2 shadow-2xs">
          <div className="flex items-start justify-between gap-2.5">
            <div className="min-w-0">
              <div className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                {msg.targetText}
              </div>
              {msg.transliteration && (
                <div className="text-[11px] text-slate-500 mt-0.5">
                  {msg.transliteration}
                </div>
              )}
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() => {
                  unlockAudioPlayback();
                  speakText(
                    msg.targetText,
                    language.speechLang,
                    voiceEmotion,
                    preferredVoiceURI
                  );
                }}
                className="min-h-[32px] min-w-[32px] flex items-center justify-center rounded-xl bg-teal-50 text-teal-800 hover:bg-teal-100 active:scale-95 transition-transform"
                aria-label="উত্তর শুনুন"
              >
                <Volume2 className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onToggleBookmark(phraseObj)}
                className={`min-h-[32px] min-w-[32px] flex items-center justify-center rounded-xl border active:scale-95 transition-transform ${
                  isBookmarked
                    ? "bg-amber-50 border-amber-300 text-amber-600"
                    : "bg-white border-slate-200 text-slate-400 hover:text-amber-600"
                }`}
                aria-label="বুকমার্ক করুন"
              >
                <Bookmark
                  className="w-3.5 h-3.5"
                  fill={isBookmarked ? "currentColor" : "none"}
                />
              </button>
            </div>
          </div>

          <div className="pt-1.5 border-t border-slate-100 space-y-1">
            {msg.bengaliPhonetic && (
              <div className="text-xs font-bengali">
                <span className="text-slate-500">উচ্চারণ: </span>
                <span className="font-bold text-teal-800">
                  {msg.bengaliPhonetic}
                </span>
              </div>
            )}
            {msg.bengaliMeaning && (
              <div className="text-xs font-bengali">
                <span className="text-slate-500">অর্থ: </span>
                <span className="text-slate-900 font-semibold">
                  {msg.bengaliMeaning}
                </span>
              </div>
            )}
            {msg.tipBn && (
              <div className="text-[11px] text-slate-700 font-bengali bg-amber-50/75 border border-amber-200/70 rounded-xl px-2.5 py-1.5 mt-1 leading-snug">
                <span className="font-semibold text-amber-900">টিপস: </span>
                {msg.tipBn}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }
);

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = typeof reader.result === "string" ? reader.result : "";
      const commaIdx = result.indexOf(",");
      resolve(commaIdx >= 0 ? result.slice(commaIdx + 1) : result);
    };
    reader.onerror = () => reject(new Error("Failed to read audio"));
    reader.readAsDataURL(blob);
  });
}

function pickSupportedRecorderMime(): string | undefined {
  if (typeof MediaRecorder === "undefined") return undefined;
  const candidates = [
    "audio/webm;codecs=opus",
    "audio/webm",
    "audio/mp4",
    "audio/ogg;codecs=opus",
  ];
  for (const type of candidates) {
    if (MediaRecorder.isTypeSupported?.(type)) {
      return type;
    }
  }
  return undefined;
}

export const VoiceTutorView: React.FC<VoiceTutorViewProps> = ({
  language,
  dayNumber,
  dayTitleBn,
  currentLesson,
  bookmarks,
  onToggleBookmark,
  voiceEmotion,
  onChangeEmotion,
  preferredVoiceURI,
  onChangePreferredVoice,
  isOnline,
  offlineMode,
}) => {
  const [scenario, setScenario] = useState<TutorScenario>("lesson");
  const [messages, setMessages] = useState<TutorMessage[]>([]);
  const [inputText, setInputText] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [isReplying, setIsReplying] = useState(false);
  const [autoSpeak, setAutoSpeak] = useState(true);
  const [showVoiceSettings, setShowVoiceSettings] = useState(false);
  const [micError, setMicError] = useState<string | null>(null);
  const [fallbackNotice, setFallbackNotice] = useState<string | null>(null);
  const [followUps, setFollowUps] = useState<
    { target: string; phoneticBn: string; meaningBn: string }[]
  >([]);

  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const silenceTimerRef = useRef<number | null>(null);
  const maxRecordTimerRef = useRef<number | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const msgSeqRef = useRef(0);
  const messagesRef = useRef<TutorMessage[]>([]);
  messagesRef.current = messages;
  const lessonRef = useRef<DailyLesson | null>(currentLesson);
  lessonRef.current = currentLesson;
  const requestAbortRef = useRef<AbortController | null>(null);
  const staticBackendUnavailableRef = useRef(false);

  const speechSupported = Boolean(getSpeechRecognitionConstructor());
  const recorderSupported =
    typeof window !== "undefined" &&
    typeof MediaRecorder !== "undefined" &&
    Boolean(navigator.mediaDevices?.getUserMedia);

  const cleanupRecordingResources = useCallback(() => {
    if (silenceTimerRef.current !== null) {
      window.clearInterval(silenceTimerRef.current);
      silenceTimerRef.current = null;
    }
    if (maxRecordTimerRef.current !== null) {
      window.clearTimeout(maxRecordTimerRef.current);
      maxRecordTimerRef.current = null;
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((t) => {
        try {
          t.stop();
        } catch {
          // Ignore
        }
      });
      mediaStreamRef.current = null;
    }
    if (audioContextRef.current) {
      audioContextRef.current.close().catch(() => {});
      audioContextRef.current = null;
    }
    mediaRecorderRef.current = null;
  }, []);

  const initConversation = useCallback(() => {
    if (requestAbortRef.current) {
      try {
        requestAbortRef.current.abort();
      } catch {
        // Ignore
      }
      requestAbortRef.current = null;
    }

    const lessonSnap = lessonRef.current;
    const starterPhrase = lessonSnap?.phrases?.[0];
    const introTarget =
      starterPhrase?.targetScript ||
      (language.speechLang.startsWith("ja")
        ? "こんにちは！"
        : language.speechLang.startsWith("es")
          ? "¡Hola! ¿Cómo estás?"
          : language.speechLang.startsWith("ko")
            ? "안녕하세요!"
            : "Hello!");

    const introPhonetic =
      starterPhrase?.bengaliPhonetic || "হ্যালো / স্বাগতম";
    const introMeaning =
      starterPhrase?.bengaliMeaning ||
      `${language.nameBn} অনুশীলনে স্বাগতম!`;

    setMessages([
      {
        id: `tutor-init-${language.id}-${scenario}`,
        role: "tutor",
        targetText: introTarget,
        transliteration: starterPhrase?.transliteration,
        bengaliPhonetic: introPhonetic,
        bengaliMeaning: introMeaning,
        tipBn:
          scenario === "lesson"
            ? `দিন ${dayNumber} (${dayTitleBn}) প্র্যাকটিস চলছে। মাইক চেপে যেকোনো ভাষায় বা বাংলায় কথা বলুন—হুবহু আপনার কথা শুনে মানুষের কণ্ঠে উত্তর পাবেন!`
            : scenario === "cafe_travel"
              ? `${language.countryBn}-এর একটি স্থানীয় ক্যাফে/বাজার কল্পনা করে ${language.nameBn} বা বাংলায় কথা শুরু করুন!`
              : `যেকোনো কথা ${language.nameBn} বা বাংলায় বলুন—আমি সরাসরি উত্তর দেব।`,
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      },
    ]);

    if (lessonSnap?.phrases?.length) {
      setFollowUps(
        lessonSnap.phrases.slice(0, 3).map((p) => ({
          target: p.targetScript,
          phoneticBn: p.bengaliPhonetic,
          meaningBn: p.bengaliMeaning,
        }))
      );
    } else {
      setFollowUps([]);
    }

    setMicError(null);
    setFallbackNotice(null);
    setIsReplying(false);
    setIsTranscribing(false);

    prefetchSpeech(
      introTarget,
      language.speechLang,
      voiceEmotion,
      preferredVoiceURI
    );
  }, [
    language.id,
    language.nameBn,
    language.countryBn,
    language.speechLang,
    scenario,
    dayNumber,
    dayTitleBn,
    voiceEmotion,
    preferredVoiceURI,
  ]);

  useEffect(() => {
    initConversation();
  }, [initConversation]);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const raf = window.requestAnimationFrame(() => {
      el.scrollTop = el.scrollHeight;
    });
    return () => window.cancelAnimationFrame(raf);
  }, [messages.length, isReplying, isTranscribing]);

  useEffect(() => {
    return () => {
      if (requestAbortRef.current) {
        try {
          requestAbortRef.current.abort();
        } catch {
          // Ignore
        }
      }
      try {
        recognitionRef.current?.stop();
      } catch {
        // Ignore
      }
      if (mediaRecorderRef.current?.state === "recording") {
        try {
          mediaRecorderRef.current.stop();
        } catch {
          // Ignore
        }
      }
      cleanupRecordingResources();
      stopSpeaking();
    };
  }, [cleanupRecordingResources]);

  const appendTutorReply = useCallback(
    (data: TutorReplyPayload) => {
      msgSeqRef.current += 1;
      const tutorMsg: TutorMessage = {
        id: `tutor-${Date.now()}-${msgSeqRef.current}`,
        role: "tutor",
        targetText: data.replyTarget,
        transliteration: data.replyRoman,
        bengaliPhonetic: data.replyBengaliPhonetic,
        bengaliMeaning: data.replyBengaliMeaning,
        tipBn: data.feedbackTipBn,
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };
      setMessages((prev) => [...prev.slice(-24), tutorMsg]);
      if (Array.isArray(data.suggestedFollowUps)) {
        setFollowUps(data.suggestedFollowUps);
      }

      if (autoSpeak && data.replyTarget) {
        if (data.audioBase64) {
          playInlineAudio(
            data.audioBase64,
            data.audioMimeType || "audio/mpeg",
            data.replyTarget,
            language.speechLang,
            voiceEmotion,
            preferredVoiceURI
          );
        } else {
          speakText(
            data.replyTarget,
            language.speechLang,
            voiceEmotion,
            preferredVoiceURI
          );
        }
      }
    },
    [autoSpeak, language.speechLang, voiceEmotion, preferredVoiceURI]
  );

  const sendToTutor = useCallback(
    async (textToSend: string) => {
      const trimmed = textToSend.trim();
      if (!trimmed || isReplying) return;

      if (autoSpeak) {
        unlockAudioPlayback();
      }

      msgSeqRef.current += 1;
      const userMsg: TutorMessage = {
        id: `user-${Date.now()}-${msgSeqRef.current}`,
        role: "user",
        targetText: trimmed,
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };

      const historySnapshot = [...messagesRef.current.slice(-8), userMsg];
      setMessages((prev) => [...prev.slice(-24), userMsg]);
      setInputText("");
      setFallbackNotice(null);

      if (!isOnline || offlineMode) {
        const offlineReply = buildInstantTutorReply(
          language,
          scenario,
          trimmed,
          lessonRef.current,
          historySnapshot
        );
        appendTutorReply(offlineReply);
        return;
      }

      setIsReplying(true);
      const controller = new AbortController();
      requestAbortRef.current = controller;
      const timeoutId = window.setTimeout(() => controller.abort(), 8500);

      try {
        const res = await fetch("/api/tutor", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({
            language,
            scenario,
            dayNumber,
            dayTopicBn: dayTitleBn,
            history: historySnapshot.map((m) => ({
              role: m.role,
              targetText: m.targetText,
            })),
            userMessage: trimmed,
            includeAudio: autoSpeak,
            emotion: voiceEmotion,
            persona: preferredVoiceURI,
          }),
        });
        window.clearTimeout(timeoutId);

        if (!res.ok) {
          throw new Error(res.status === 429 ? "quota" : "server");
        }

        const data = (await res.json()) as TutorReplyPayload;
        if (!data?.replyTarget) {
          throw new Error("invalid");
        }
        appendTutorReply(data);
      } catch {
        window.clearTimeout(timeoutId);
        const fallbackReply = buildInstantTutorReply(
          language,
          scenario,
          trimmed,
          lessonRef.current,
          historySnapshot
        );
        setFallbackNotice(
          "সাময়িকভাবে লোকাল স্মার্ট কনভার্সেশন মোড চলছে — কথা বলা চালিয়ে যান।"
        );
        appendTutorReply(fallbackReply);
      } finally {
        requestAbortRef.current = null;
        setIsReplying(false);
      }
    },
    [
      isReplying,
      autoSpeak,
      isOnline,
      offlineMode,
      language,
      scenario,
      dayNumber,
      dayTitleBn,
      voiceEmotion,
      preferredVoiceURI,
      appendTutorReply,
    ]
  );

  function startBrowserSpeechFallback() {
    const SpeechRecognition = getSpeechRecognitionConstructor();
    if (!SpeechRecognition) {
      setMicError(
        "আপনার ব্রাউজারে সরাসরি ভয়েস ইনপুট সাপোর্ট নেই। নিচের স্যাম্পল বাক্য বা টেক্সট বক্স ব্যবহার করুন।"
      );
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      // Map unsupported regional/Sanskrit tags cleanly in fallback browser mode
      recognition.lang =
        language.speechLang === "sa-IN" ? "hi-IN" : language.speechLang;
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onresult = (event) => {
        const transcript = event.results?.[0]?.[0]?.transcript;
        setIsListening(false);
        if (transcript) {
          void sendToTutor(transcript);
        }
      };

      recognition.onerror = (event) => {
        setIsListening(false);
        if (event.error === "not-allowed") {
          setMicError(
            "মাইক্রোফোনের অনুমতি পাওয়া যায়নি। ব্রাউজার সেটিংস থেকে মাইক চালু করুন।"
          );
        } else if (event.error === "no-speech") {
          setMicError("কোনো কথা শোনা যায়নি। আবার চেষ্টা করুন।");
        } else {
          setMicError("স্পিচ রিকগনিশন চালু করা যায়নি; টেক্সট ইনপুট ব্যবহার করুন।");
        }
      };

      recognition.onend = () => setIsListening(false);
      recognitionRef.current = recognition;
      setIsListening(true);
      recognition.start();
    } catch {
      setIsListening(false);
      setMicError("মাইক চালু করতে সমস্যা হয়েছে।");
    }
  }

  async function toggleListening() {
    unlockAudioPlayback();

    // Stop active recording immediately if user taps while listening
    if (isListening) {
      if (mediaRecorderRef.current?.state === "recording") {
        try {
          mediaRecorderRef.current.stop();
        } catch {
          cleanupRecordingResources();
          setIsListening(false);
        }
        return;
      }
      try {
        recognitionRef.current?.stop();
      } catch {
        // Ignore
      }
      setIsListening(false);
      return;
    }

    // Stop tutor speech so mic never records its own speaker output
    stopSpeaking();
    setMicError(null);

    // Offline, static host (GitHub Pages), or unsupported MediaRecorder -> fallback to browser SpeechRecognition
    if (
      !isOnline ||
      offlineMode ||
      !recorderSupported ||
      staticBackendUnavailableRef.current
    ) {
      startBrowserSpeechFallback();
      return;
    }

    // Primary High-Accuracy Pipeline: Real Audio Recording + Gemini 3.5 Transcribe
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      });
      mediaStreamRef.current = stream;

      const mimeType = pickSupportedRecorderMime();
      const recorder = mimeType
        ? new MediaRecorder(stream, { mimeType })
        : new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;

      const chunks: BlobPart[] = [];
      recorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) {
          chunks.push(e.data);
        }
      };

      recorder.onstop = async () => {
        const finalMime = recorder.mimeType || mimeType || "audio/webm";
        cleanupRecordingResources();
        setIsListening(false);

        const blob = new Blob(chunks, { type: finalMime });
        if (blob.size < 600) {
          setMicError("খুব সংক্ষিপ্ত শব্দ হয়েছে—আবার স্পষ্টভাবে বলুন।");
          return;
        }

        setIsTranscribing(true);
        try {
          const audioBase64 = await blobToBase64(blob);
          const res = await fetch("/api/transcribe", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              audioBase64,
              mimeType: finalMime,
              language: {
                nameEn: language.nameEn,
                nativeName: language.nativeName,
                region: language.region,
              },
            }),
          });

          if (res.status === 404 || res.status === 405) {
            staticBackendUnavailableRef.current = true;
            setIsTranscribing(false);
            if (speechSupported) {
              setMicError(
                "স্ট্যাটিক হোস্টিংয়ে ব্রাউজার ভয়েস মোড চালু হয়েছে — আবার মাইক চেপে কথা বলুন।"
              );
            } else {
              setMicError(
                "এই সাইটে সার্ভার ভয়েস ট্রান্সক্রিপশন নেই; নিচে টাইপ করে কথা বলুন।"
              );
            }
            return;
          }

          if (!res.ok) {
            throw new Error("transcribe_failed");
          }
          const data = (await res.json()) as { text?: string };
          const recognized = (data.text || "").trim();
          setIsTranscribing(false);

          if (!recognized) {
            setMicError("স্পষ্ট কথা শোনা যায়নি, একটু কাছ থেকে আবার বলুন।");
            return;
          }

          void sendToTutor(recognized);
        } catch {
          setIsTranscribing(false);
          setMicError(
            "ভয়েস শনাক্ত করা যায়নি; নিচে টাইপ করে বা আবার মাইকে চেষ্টা করুন।"
          );
        }
      };

      recorder.onerror = () => {
        cleanupRecordingResources();
        setIsListening(false);
        startBrowserSpeechFallback();
      };

      // Auto-stop after 1.5s of silence once user finishes speaking
      try {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext })
            .webkitAudioContext;
        if (AudioCtx) {
          const audioCtx = new AudioCtx();
          audioContextRef.current = audioCtx;
          const source = audioCtx.createMediaStreamSource(stream);
          const analyser = audioCtx.createAnalyser();
          analyser.fftSize = 512;
          source.connect(analyser);

          const dataArr = new Uint8Array(analyser.fftSize);
          const startedAt = Date.now();
          let speechDetected = false;
          let silentMs = 0;

          silenceTimerRef.current = window.setInterval(() => {
            if (recorder.state !== "recording") return;
            analyser.getByteTimeDomainData(dataArr);
            let sumSq = 0;
            for (let i = 0; i < dataArr.length; i++) {
              const norm = (dataArr[i] - 128) / 128;
              sumSq += norm * norm;
            }
            const rms = Math.sqrt(sumSq / dataArr.length);
            if (rms > 0.024) {
              speechDetected = true;
              silentMs = 0;
            } else if (speechDetected) {
              silentMs += 150;
              if (silentMs >= 1450 && Date.now() - startedAt >= 800) {
                try {
                  recorder.stop();
                } catch {
                  // Ignore
                }
              }
            }
          }, 150);
        }
      } catch {
        // Proceed smoothly with manual stop if AudioContext is restricted
      }

      // Safety cap at 14 seconds per turn
      maxRecordTimerRef.current = window.setTimeout(() => {
        if (recorder.state === "recording") {
          try {
            recorder.stop();
          } catch {
            // Ignore
          }
        }
      }, 14000);

      setIsListening(true);
      recorder.start(200);
    } catch (err) {
      cleanupRecordingResources();
      setIsListening(false);
      const name = (err as Error)?.name;
      if (name === "NotAllowedError" || name === "PermissionDeniedError") {
        setMicError(
          "মাইক্রোফোনের অনুমতি পাওয়া যায়নি। ব্রাউজার সেটিংস থেকে মাইক চালু করুন।"
        );
      } else {
        startBrowserSpeechFallback();
      }
    }
  }

  return (
    <div className="space-y-2.5">
      {/* Sleek Compact Tutor Toolbar */}
      <div className="bg-gradient-to-r from-rose-700 via-rose-600 to-amber-600 text-white rounded-2xl p-2.5 sm:p-3.5 space-y-2 shadow-sm">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-1 p-1 bg-white/15 rounded-xl overflow-x-auto max-w-full">
            {SCENARIOS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setScenario(s.id)}
                className={`px-2.5 sm:px-3 py-1 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 font-bengali ${
                  scenario === s.id
                    ? "bg-white text-rose-900 font-semibold shadow-xs"
                    : "text-white/90 hover:bg-white/15"
                }`}
              >
                {s.labelBn}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setShowVoiceSettings((v) => !v)}
              className={`min-h-[32px] px-2.5 py-1 rounded-xl border text-xs font-medium flex items-center gap-1 transition-colors font-bengali ${
                showVoiceSettings
                  ? "bg-amber-300 text-slate-950 border-amber-300 font-semibold"
                  : "bg-white/15 border-white/25 text-white hover:bg-white/25"
              }`}
              aria-label="কণ্ঠ ও আবেগ সেটিংস"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>কণ্ঠ ও আবেগ</span>
            </button>

            <button
              type="button"
              onClick={() => {
                if (autoSpeak) stopSpeaking();
                setAutoSpeak((prev) => !prev);
              }}
              className={`min-h-[32px] px-2 py-1 rounded-xl border text-xs font-medium flex items-center gap-1 transition-colors font-bengali ${
                autoSpeak
                  ? "bg-white text-rose-900 border-white"
                  : "bg-white/10 border-white/25 text-white"
              }`}
              title="অটো-ভয়েস চালু/বন্ধ"
            >
              {autoSpeak ? (
                <Volume2 className="w-3.5 h-3.5" />
              ) : (
                <VolumeX className="w-3.5 h-3.5" />
              )}
              <span className="hidden sm:inline">অটো-ভয়েস</span>
            </button>

            <button
              type="button"
              onClick={initConversation}
              className="min-h-[32px] min-w-[32px] px-2 py-1 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-medium flex items-center justify-center font-bengali"
              title="রিসেট করুন"
              aria-label="কথোপকথন রিসেট করুন"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Collapsible Voice Emotion & Speaker Controls */}
        {showVoiceSettings && (
          <div className="pt-2 border-t border-white/20 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-[11px] text-rose-100 font-bengali mr-0.5">
                আবেগ:
              </span>
              {VOICE_EMOTIONS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => onChangeEmotion(preset.id)}
                  className={`px-2 py-1 text-[11px] sm:text-xs rounded-lg transition-colors font-bengali whitespace-nowrap ${
                    voiceEmotion === preset.id
                      ? "bg-amber-300 text-slate-950 font-semibold"
                      : "bg-white/15 text-white hover:bg-white/25"
                  }`}
                >
                  {preset.labelBn}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <label
                htmlFor="voice-persona-select"
                className="text-[11px] text-rose-100 font-bengali whitespace-nowrap"
              >
                কণ্ঠস্বর:
              </label>
              <select
                id="voice-persona-select"
                value={
                  VOICE_PERSONAS.some((p) => p.id === preferredVoiceURI)
                    ? preferredVoiceURI
                    : "neural_female"
                }
                onChange={(e) => onChangePreferredVoice(e.target.value)}
                className="text-xs bg-white/95 text-slate-900 rounded-lg px-2 py-1 max-w-[205px] truncate focus:outline-none font-bengali"
              >
                {VOICE_PERSONAS.map((persona) => (
                  <option key={persona.id} value={persona.id}>
                    {persona.labelBn}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}
      </div>

      {/* Single-Viewport Mobile & Desktop Chat Workspace */}
      <div className="bg-white border border-slate-200 rounded-2xl flex flex-col overflow-hidden shadow-2xs h-[calc(100dvh-214px)] min-h-[340px] max-h-[560px] sm:h-[500px]">
        <div
          ref={scrollContainerRef}
          className="flex-1 p-3 sm:p-4 space-y-2.5 overflow-y-auto bg-[#FBFBFD]"
        >
          {messages.map((msg) => {
            const isBookmarked =
              msg.role === "tutor" &&
              bookmarks.some(
                (b) =>
                  b.targetScript === msg.targetText && b.languageId === language.id
              );

            return (
              <MessageBubble
                key={msg.id}
                msg={msg}
                language={language}
                isBookmarked={isBookmarked}
                onToggleBookmark={onToggleBookmark}
                voiceEmotion={voiceEmotion}
                preferredVoiceURI={preferredVoiceURI}
              />
            );
          })}

          {isTranscribing && (
            <div className="flex justify-end">
              <div className="bg-teal-50 border border-teal-200 text-teal-900 rounded-2xl rounded-br-xs px-3 py-2 flex items-center gap-2 text-xs font-bengali">
                <Loader2 className="w-3.5 h-3.5 animate-spin text-teal-700" />
                <span>আপনার কথা নির্ভুলভাবে লেখা হচ্ছে...</span>
              </div>
            </div>
          )}

          {isReplying && (
            <div className="flex justify-start">
              <div className="bg-white border border-slate-200 rounded-2xl rounded-bl-xs px-3 py-2 flex items-center gap-2 text-xs text-slate-600 font-bengali shadow-2xs">
                <Loader2 className="w-3.5 h-3.5 animate-spin text-rose-600" />
                <span>টিউটর উত্তর বলছে...</span>
              </div>
            </div>
          )}
        </div>

        {/* Single-Row Scrollable Sample Prompts */}
        {followUps.length > 0 && (
          <div className="px-3 py-1.5 bg-white border-t border-slate-100 flex items-center gap-2 overflow-x-auto">
            {followUps.map((f, i) => (
              <button
                key={`${f.target}-${i}`}
                type="button"
                disabled={isReplying || isTranscribing}
                onClick={() => void sendToTutor(f.target)}
                className="text-left px-2.5 py-1 rounded-xl border border-indigo-200/80 bg-indigo-50/50 hover:bg-indigo-50 hover:border-indigo-400 active:scale-[0.98] disabled:opacity-50 transition-all shrink-0 max-w-[220px]"
              >
                <div className="text-xs font-semibold text-slate-900 truncate">
                  {f.target}
                </div>
                <div className="text-[10px] text-indigo-800 font-bengali truncate">
                  {f.phoneticBn} · {f.meaningBn}
                </div>
              </button>
            ))}
          </div>
        )}

        {(isListening || micError || fallbackNotice || (!recorderSupported && !speechSupported)) && (
          <div
            className={`px-3 py-1.5 border-t text-[11px] font-bengali ${
              isListening
                ? "bg-rose-50 border-rose-200 text-rose-800 font-medium"
                : "bg-amber-50/80 border-amber-200/70 text-amber-900"
            }`}
          >
            {isListening
              ? "শুনছি... স্পষ্টভাবে বলুন (বলা শেষ হলে থামুন বা লাল বোতামে ট্যাপ করুন)"
              : micError ||
                fallbackNotice ||
                "সরাসরি ভয়েস ইনপুট সাপোর্ট না থাকলে টাইপ করে বা স্যাম্পল বাক্যে ট্যাপ করে অনুশীলন করুন।"}
          </div>
        )}

        {/* Sticky Bottom Input & Mic Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void sendToTutor(inputText);
          }}
          className="p-2 sm:p-2.5 bg-white border-t border-slate-200 flex items-center gap-2"
        >
          <button
            type="button"
            onClick={() => void toggleListening()}
            disabled={isReplying || isTranscribing}
            className={`min-h-[42px] min-w-[42px] px-3 rounded-xl flex items-center justify-center gap-1.5 text-xs font-semibold active:scale-95 disabled:opacity-50 transition-all shrink-0 font-bengali ${
              isListening
                ? "bg-rose-600 text-white hover:bg-rose-700 ring-4 ring-rose-200"
                : "bg-teal-700 text-white hover:bg-teal-800"
            }`}
            aria-label={isListening ? "রেকর্ডিং থামিয়ে পাঠান" : "মাইকে কথা বলুন"}
          >
            {isListening ? (
              <>
                <Square className="w-3.5 h-3.5 fill-current" />
                <span className="hidden sm:inline">পাঠান</span>
              </>
            ) : (
              <>
                <Mic className="w-4 h-4" />
                <span className="hidden sm:inline">মুখে বলুন</span>
              </>
            )}
          </button>

          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={`${language.nameBn} বা বাংলায় বলুন/লিখুন...`}
            className="flex-1 min-h-[42px] px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-600/20 focus:border-teal-600 font-bengali"
          />

          <button
            type="submit"
            disabled={!inputText.trim() || isReplying || isTranscribing}
            className="min-h-[42px] min-w-[42px] px-3 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white flex items-center justify-center disabled:opacity-40 active:scale-95 transition-all shrink-0"
            aria-label="পাঠান"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
