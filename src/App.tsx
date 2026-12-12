import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  Award,
  Bookmark,
  BookOpen,
  CalendarDays,
  ChevronDown,
  Flame,
  Globe2,
  Mic,
  Wifi,
  WifiOff,
} from "lucide-react";
import { LANGUAGE_CATALOG } from "./data/languages";
import { PRESET_LESSONS } from "./data/presetLessons";
import { THIRTY_DAY_SYLLABUS } from "./data/roadmap";
import {
  BookmarkedPhrase,
  LanguageOption,
  PhraseItem,
} from "./types";
import { LanguageSelectorModal } from "./components/LanguageSelectorModal";
import { LanguageContextCard } from "./components/LanguageContextCard";
import { LessonView } from "./components/LessonView";
import { RoadmapView } from "./components/RoadmapView";
import { VoiceTutorView } from "./components/VoiceTutorView";
import { PhrasebookView } from "./components/PhrasebookView";
import { PWAInstallButton } from "./components/PWAInstallButton";
import { useOnlineStatus } from "./hooks/useOnlineStatus";
import { buildOfflineLesson } from "./utils/offlineLessons";
import { safeLoadJson, safeSaveJson, safeSetItem } from "./utils/storage";
import { VoiceEmotion } from "./utils/speech";

type ActiveTab = "lesson" | "roadmap" | "tutor" | "phrasebook";

const STORAGE_KEYS = {
  selectedLangId: "polyglot_bn_selected_lang",
  customLanguages: "polyglot_bn_custom_langs",
  currentDayByLang: "polyglot_bn_day_by_lang",
  completedDaysByLang: "polyglot_bn_completed_by_lang",
  checkedTasks: "polyglot_bn_checked_tasks",
  bookmarks: "polyglot_bn_bookmarks",
  xp: "polyglot_bn_xp",
  streak: "polyglot_bn_streak",
  lastActiveDate: "polyglot_bn_last_active",
  offlineMode: "polyglot_bn_offline_mode",
  voiceEmotion: "polyglot_bn_voice_emotion",
  preferredVoiceURI: "polyglot_bn_voice_uri",
};

export default function App() {
  const isOnline = useOnlineStatus();
  const [offlineMode, setOfflineMode] = useState<boolean>(
    () => localStorage.getItem(STORAGE_KEYS.offlineMode) === "true"
  );

  const [activeTab, setActiveTab] = useState<ActiveTab>("lesson");
  const [isLangModalOpen, setIsLangModalOpen] = useState(false);

  const [customLanguages, setCustomLanguages] = useState<LanguageOption[]>(() =>
    safeLoadJson(STORAGE_KEYS.customLanguages, [])
  );

  const allLanguages = useMemo(
    () => [...LANGUAGE_CATALOG, ...customLanguages],
    [customLanguages]
  );

  const [selectedLangId, setSelectedLangId] = useState<string>(
    () => localStorage.getItem(STORAGE_KEYS.selectedLangId) || "ja-standard"
  );

  const currentLanguage = useMemo(
    () =>
      allLanguages.find((l) => l.id === selectedLangId) || LANGUAGE_CATALOG[0],
    [allLanguages, selectedLangId]
  );

  const [dayByLang, setDayByLang] = useState<Record<string, number>>(() =>
    safeLoadJson(STORAGE_KEYS.currentDayByLang, {})
  );
  const currentDay = dayByLang[currentLanguage.id] || 1;

  const [completedDaysByLang, setCompletedDaysByLang] = useState<
    Record<string, number[]>
  >(() => safeLoadJson(STORAGE_KEYS.completedDaysByLang, {}));

  const completedDays = useMemo(
    () => completedDaysByLang[currentLanguage.id] || [],
    [completedDaysByLang, currentLanguage.id]
  );

  const todayDay = useMemo(() => {
    for (let d = 1; d <= 30; d++) {
      if (!completedDays.includes(d)) return d;
    }
    return 30;
  }, [completedDays]);

  const [checkedTasksMap, setCheckedTasksMap] = useState<
    Record<string, string[]>
  >(() => safeLoadJson(STORAGE_KEYS.checkedTasks, {}));

  const [bookmarks, setBookmarks] = useState<BookmarkedPhrase[]>(() =>
    safeLoadJson(STORAGE_KEYS.bookmarks, [])
  );

  const [xp, setXp] = useState<number>(() =>
    Number(localStorage.getItem(STORAGE_KEYS.xp) || "0") || 0
  );

  const [streak, setStreak] = useState<number>(() =>
    Number(localStorage.getItem(STORAGE_KEYS.streak) || "1") || 1
  );

  const [voiceEmotion, setVoiceEmotion] = useState<VoiceEmotion>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.voiceEmotion);
    if (
      saved === "warm" ||
      saved === "cheerful" ||
      saved === "calm" ||
      saved === "clear"
    ) {
      return saved;
    }
    return "warm";
  });

  const [preferredVoiceURI, setPreferredVoiceURI] = useState<string>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.preferredVoiceURI) || "";
    if (
      saved === "neural_female" ||
      saved === "neural_male" ||
      saved === "gemini_expressive"
    ) {
      return saved;
    }
    return "neural_female";
  });

  // Persist safely without throwing QuotaExceededError
  useEffect(() => {
    safeSetItem(STORAGE_KEYS.selectedLangId, selectedLangId);
  }, [selectedLangId]);

  useEffect(() => {
    safeSetItem(STORAGE_KEYS.offlineMode, String(offlineMode));
  }, [offlineMode]);

  useEffect(() => {
    safeSetItem(STORAGE_KEYS.voiceEmotion, voiceEmotion);
  }, [voiceEmotion]);

  useEffect(() => {
    safeSetItem(STORAGE_KEYS.preferredVoiceURI, preferredVoiceURI);
  }, [preferredVoiceURI]);

  useEffect(() => {
    safeSaveJson(STORAGE_KEYS.customLanguages, customLanguages);
  }, [customLanguages]);

  useEffect(() => {
    safeSaveJson(STORAGE_KEYS.currentDayByLang, dayByLang);
  }, [dayByLang]);

  useEffect(() => {
    safeSaveJson(STORAGE_KEYS.completedDaysByLang, completedDaysByLang);
  }, [completedDaysByLang]);

  useEffect(() => {
    safeSaveJson(STORAGE_KEYS.checkedTasks, checkedTasksMap);
  }, [checkedTasksMap]);

  useEffect(() => {
    safeSaveJson(STORAGE_KEYS.bookmarks, bookmarks);
  }, [bookmarks]);

  useEffect(() => {
    safeSetItem(STORAGE_KEYS.xp, String(xp));
  }, [xp]);

  useEffect(() => {
    safeSetItem(STORAGE_KEYS.streak, String(streak));
  }, [streak]);

  useEffect(() => {
    try {
      const todayStr = new Date().toISOString().slice(0, 10);
      const lastActive = localStorage.getItem(STORAGE_KEYS.lastActiveDate);
      if (!lastActive) {
        safeSetItem(STORAGE_KEYS.lastActiveDate, todayStr);
        setStreak(1);
      } else if (lastActive !== todayStr) {
        const prev = new Date(lastActive);
        const curr = new Date(todayStr);
        const diffDays = Math.round(
          (curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24)
        );
        if (diffDays === 1) {
          setStreak((s) => s + 1);
        } else if (diffDays > 1) {
          setStreak(1);
        }
        safeSetItem(STORAGE_KEYS.lastActiveDate, todayStr);
      }
    } catch {
      // Ignore date/storage issues
    }
  }, []);

  const lessonKey = `${currentLanguage.id}_${currentDay}`;

  // 100% Free, Zero-Quota, 0ms Instant Lesson Engine (Preset + Deterministic Offline Builder)
  const activeLesson = useMemo(() => {
    if (PRESET_LESSONS[lessonKey]) return PRESET_LESSONS[lessonKey];
    return buildOfflineLesson(currentLanguage, currentDay);
  }, [lessonKey, currentLanguage, currentDay]);

  const syllabusForDay = useMemo(
    () =>
      THIRTY_DAY_SYLLABUS.find((s) => s.day === currentDay) ||
      THIRTY_DAY_SYLLABUS[0],
    [currentDay]
  );

  function handleSetDay(day: number) {
    setDayByLang((prev) => ({ ...prev, [currentLanguage.id]: day }));
  }

  const handleToggleTask = useCallback(
    (taskId: string) => {
      setCheckedTasksMap((prev) => {
        const existing = prev[lessonKey] || [];
        const exists = existing.includes(taskId);
        const updated = exists
          ? existing.filter((id) => id !== taskId)
          : [...existing, taskId];
        if (!exists) {
          setXp((x) => x + 10);
        }
        return { ...prev, [lessonKey]: updated };
      });
    },
    [lessonKey]
  );

  const handleCompleteDay = useCallback(() => {
    setCompletedDaysByLang((prev) => {
      const existing = prev[currentLanguage.id] || [];
      if (existing.includes(currentDay)) return prev;
      setXp((x) => x + 50);
      return {
        ...prev,
        [currentLanguage.id]: [...existing, currentDay],
      };
    });
  }, [currentLanguage.id, currentDay]);

  const handleToggleBookmark = useCallback(
    (phrase: PhraseItem) => {
      setBookmarks((prev) => {
        const exists = prev.some(
          (b) => b.id === phrase.id && b.languageId === currentLanguage.id
        );
        if (exists) {
          return prev.filter(
            (b) => !(b.id === phrase.id && b.languageId === currentLanguage.id)
          );
        }
        const next: BookmarkedPhrase = {
          ...phrase,
          languageId: currentLanguage.id,
          languageNameBn: currentLanguage.nameBn,
          speechLang: currentLanguage.speechLang,
          savedAt: new Date().toISOString(),
        };
        return [next, ...prev];
      });
    },
    [currentLanguage.id, currentLanguage.nameBn, currentLanguage.speechLang]
  );

  const completionPct = Math.round((completedDays.length / 30) * 100);
  const ringRadius = 22;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset =
    ringCircumference - (completionPct / 100) * ringCircumference;

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F7FB] text-[#0F172A]">
      {/* Top Bar Contract: 3 zones on desktop, compact bar on mobile (zero backdrop-blur lag) */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200/90">
        <div className="max-w-6xl mx-auto px-3 sm:px-6 h-12 flex items-center justify-between gap-4 sm:gap-8">
          <button
            type="button"
            onClick={() => setActiveTab("lesson")}
            className="text-sm sm:text-base font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            30-Day Polyglot Bangla
          </button>

          <nav
            aria-label="প্রাথমিক নেভিগেশন"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 font-bengali"
          >
            {[
              { id: "lesson" as const, label: "আজকের পাঠ" },
              { id: "roadmap" as const, label: "৩০ দিনের রোডম্যাপ" },
              { id: "tutor" as const, label: "ভয়েস টিউটর" },
              {
                id: "phrasebook" as const,
                label: `ফ্রেজবুক (${bookmarks.length})`,
              },
            ].map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? "text-teal-800 font-semibold border-b-2 border-teal-700"
                      : "hover:text-slate-900 border-b-2 border-transparent"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => setIsLangModalOpen(true)}
            className="min-h-[34px] px-2.5 sm:px-3.5 py-1 bg-gradient-to-r from-teal-700 to-emerald-600 hover:from-teal-800 hover:to-emerald-700 active:scale-95 text-white text-xs font-semibold rounded-xl transition-all flex items-center gap-1.5 whitespace-nowrap shrink-0 font-bengali shadow-2xs"
          >
            <Globe2 className="w-3.5 h-3.5 shrink-0" />
            <span className="max-w-[110px] sm:max-w-none truncate">
              {currentLanguage.nameBn}
            </span>
            <ChevronDown className="w-3.5 h-3.5 opacity-85 shrink-0" />
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-3 sm:px-6 pt-2.5 pb-16 md:pb-6 space-y-2.5">
        {/* Ultra-Compact Language & Progress Ribbon */}
        <section className="bg-white border border-slate-200/90 rounded-2xl px-3 py-2 sm:px-4 sm:py-2.5 flex flex-wrap items-center justify-between gap-2 shadow-2xs">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="relative w-9 h-9 flex items-center justify-center shrink-0">
              <svg className="w-9 h-9 -rotate-90" viewBox="0 0 56 56">
                <circle
                  cx="28"
                  cy="28"
                  r={ringRadius}
                  fill="none"
                  stroke="#E2E8F0"
                  strokeWidth="6"
                />
                <circle
                  cx="28"
                  cy="28"
                  r={ringRadius}
                  fill="none"
                  stroke="#0F766E"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringOffset}
                  className="transition-all duration-500"
                />
              </svg>
              <span className="absolute font-mono-num text-[10px] font-bold text-teal-800">
                {completionPct}%
              </span>
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                <h1 className="text-sm sm:text-base font-bold text-slate-900 font-bengali truncate">
                  {currentLanguage.nameBn}
                </h1>
                <span className="text-xs sm:text-sm font-medium text-teal-700 truncate">
                  {currentLanguage.nativeName}
                </span>
              </div>
              <div className="text-[11px] text-slate-500 font-bengali flex items-center gap-1 truncate">
                <span>{currentLanguage.regionBn}</span>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={() => setIsLangModalOpen(true)}
                  className="text-indigo-700 hover:text-indigo-900 font-semibold underline-offset-2 hover:underline"
                >
                  বদলান
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3.5 text-xs font-bengali">
            <div className="flex items-center gap-1 text-amber-700 font-semibold">
              <Flame className="w-3.5 h-3.5 text-amber-500" />
              <span className="font-mono-num">{streak}</span>
              <span className="hidden sm:inline">দিন</span>
            </div>
            <div className="flex items-center gap-1 text-indigo-800 font-semibold">
              <Award className="w-3.5 h-3.5 text-indigo-600" />
              <span className="font-mono-num">{xp}</span>
              <span className="hidden sm:inline">XP</span>
            </div>
            <button
              type="button"
              onClick={() => setOfflineMode((prev) => !prev)}
              className={`min-h-[30px] px-2 py-1 rounded-lg border text-[11px] font-semibold flex items-center gap-1 transition-colors ${
                !isOnline || offlineMode
                  ? "bg-amber-50 border-amber-300 text-amber-800"
                  : "bg-emerald-50 border-emerald-200 text-emerald-800"
              }`}
              title="অফলাইন প্র্যাকটিস মোড চালু/বন্ধ করুন"
            >
              {!isOnline || offlineMode ? (
                <>
                  <WifiOff className="w-3 h-3" />
                  <span>অফলাইন</span>
                </>
              ) : (
                <>
                  <Wifi className="w-3 h-3" />
                  <span className="hidden sm:inline">অনলাইন ও ফ্রি</span>
                </>
              )}
            </button>
            <PWAInstallButton />
          </div>
        </section>

        {/* Instant 0ms Tab Switching */}
        {activeTab === "lesson" && (
          <div className="space-y-3">
            <LanguageContextCard language={currentLanguage} />
            <LessonView
              language={currentLanguage}
              lesson={activeLesson}
              isLoading={false}
              error={null}
              onRetryLoad={() => {}}
              dayNumber={currentDay}
              onChangeDay={handleSetDay}
              checkedTaskIds={checkedTasksMap[lessonKey] || []}
              onToggleTask={handleToggleTask}
              isDayCompleted={completedDays.includes(currentDay)}
              onCompleteDay={handleCompleteDay}
              bookmarks={bookmarks}
              onToggleBookmark={handleToggleBookmark}
              onOpenTutorPractice={() => setActiveTab("tutor")}
              voiceEmotion={voiceEmotion}
              preferredVoiceURI={preferredVoiceURI}
            />
          </div>
        )}

        {activeTab === "roadmap" && (
          <RoadmapView
            currentDay={currentDay}
            todayDay={todayDay}
            completedDays={completedDays}
            onSelectDay={(day) => {
              handleSetDay(day);
              setActiveTab("lesson");
            }}
            onJumpToToday={() => {
              handleSetDay(todayDay);
              setActiveTab("lesson");
            }}
          />
        )}

        {activeTab === "tutor" && (
          <VoiceTutorView
            language={currentLanguage}
            dayNumber={currentDay}
            dayTitleBn={syllabusForDay.titleBn}
            currentLesson={activeLesson}
            bookmarks={bookmarks}
            onToggleBookmark={handleToggleBookmark}
            voiceEmotion={voiceEmotion}
            onChangeEmotion={setVoiceEmotion}
            preferredVoiceURI={preferredVoiceURI}
            onChangePreferredVoice={setPreferredVoiceURI}
            isOnline={isOnline}
            offlineMode={offlineMode}
          />
        )}

        {activeTab === "phrasebook" && (
          <PhrasebookView
            bookmarks={bookmarks}
            currentLanguageId={currentLanguage.id}
            onRemoveBookmark={(id, langId) =>
              setBookmarks((prev) =>
                prev.filter(
                  (b) => !(b.id === id && b.languageId === langId)
                )
              )
            }
            voiceEmotion={voiceEmotion}
            preferredVoiceURI={preferredVoiceURI}
          />
        )}
      </main>

      {/* Mobile Bottom Navigation Bar */}
      <nav
        aria-label="মোবাইল নেভিগেশন"
        className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-white border-t border-slate-200 grid grid-cols-4 h-14"
      >
        {[
          {
            id: "lesson" as const,
            label: "পাঠ",
            icon: BookOpen,
            activeColor: "text-teal-700",
          },
          {
            id: "roadmap" as const,
            label: "রোডম্যাপ",
            icon: CalendarDays,
            activeColor: "text-indigo-700",
          },
          {
            id: "tutor" as const,
            label: "ভয়েস টিউটর",
            icon: Mic,
            activeColor: "text-rose-700",
          },
          {
            id: "phrasebook" as const,
            label: "ফ্রেজবুক",
            icon: Bookmark,
            activeColor: "text-amber-700",
          },
        ].map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold font-bengali transition-colors ${
                active ? item.activeColor : "text-slate-500"
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <LanguageSelectorModal
        isOpen={isLangModalOpen}
        onClose={() => setIsLangModalOpen(false)}
        languages={allLanguages}
        selectedLanguageId={currentLanguage.id}
        onSelectLanguage={(lang) => {
          setSelectedLangId(lang.id);
        }}
        onAddCustomLanguage={(newLang) => {
          setCustomLanguages((prev) => [...prev, newLang]);
        }}
      />
    </div>
  );
}
