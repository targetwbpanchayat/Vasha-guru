import React, { useEffect, useState } from "react";
import {
  Bookmark,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Loader2,
  Mic,
  RefreshCw,
  Volume2,
} from "lucide-react";
import { BookmarkedPhrase, DailyLesson, LanguageOption, PhraseItem } from "../types";
import {
  prefetchSpeech,
  speakText,
  unlockAudioPlayback,
  VoiceEmotion,
} from "../utils/speech";

interface LessonViewProps {
  language: LanguageOption;
  lesson: DailyLesson | null;
  isLoading: boolean;
  error: string | null;
  onRetryLoad: () => void;
  dayNumber: number;
  onChangeDay: (day: number) => void;
  checkedTaskIds: string[];
  onToggleTask: (taskId: string) => void;
  isDayCompleted: boolean;
  onCompleteDay: () => void;
  bookmarks: BookmarkedPhrase[];
  onToggleBookmark: (phrase: PhraseItem) => void;
  onOpenTutorPractice: () => void;
  voiceEmotion: VoiceEmotion;
  preferredVoiceURI: string;
}

const WEEK_COLORS: Record<1 | 2 | 3 | 4, string> = {
  1: "from-teal-700 to-emerald-600",
  2: "from-sky-700 to-indigo-600",
  3: "from-amber-600 to-orange-600",
  4: "from-rose-600 to-amber-600",
};

export const LessonView: React.FC<LessonViewProps> = ({
  language,
  lesson,
  isLoading,
  error,
  onRetryLoad,
  dayNumber,
  onChangeDay,
  checkedTaskIds,
  onToggleTask,
  isDayCompleted,
  onCompleteDay,
  bookmarks,
  onToggleBookmark,
  onOpenTutorPractice,
  voiceEmotion,
  preferredVoiceURI,
}) => {
  const [selectedOptionIdx, setSelectedOptionIdx] = useState<number | null>(null);
  const [exerciseChecked, setExerciseChecked] = useState(false);
  const [speakingPhraseId, setSpeakingPhraseId] = useState<string | null>(null);
  const [mobileSection, setMobileSection] = useState<"phrases" | "tasks">("phrases");

  useEffect(() => {
    setSelectedOptionIdx(null);
    setExerciseChecked(false);
    setMobileSection("phrases");
  }, [lesson?.day, lesson?.languageId]);

  // Background-warm first 2 lesson phrases so tapping Play starts with 0ms delay
  useEffect(() => {
    if (!lesson?.phrases?.length) return;
    const timer = window.setTimeout(() => {
      lesson.phrases.slice(0, 2).forEach((p) => {
        prefetchSpeech(
          p.targetScript,
          language.speechLang,
          voiceEmotion,
          preferredVoiceURI
        );
      });
    }, 350);
    return () => window.clearTimeout(timer);
  }, [lesson, language.speechLang, voiceEmotion, preferredVoiceURI]);

  function handleSpeak(text: string, id: string) {
    unlockAudioPlayback();
    setSpeakingPhraseId(id);
    speakText(
      text,
      language.speechLang,
      voiceEmotion,
      preferredVoiceURI,
      undefined,
      () => {
        setSpeakingPhraseId((curr) => (curr === id ? null : curr));
      }
    );
  }

  if (isLoading) {
    return (
      <div className="bg-white border border-slate-200 rounded-2xl p-8 flex flex-col items-center justify-center text-center space-y-3">
        <Loader2 className="w-7 h-7 text-teal-700 animate-spin" />
        <p className="text-sm font-semibold text-slate-800 font-bengali">
          {language.nameBn} ({language.regionBn})-এর দিন {dayNumber}-এর পাঠ তৈরি হচ্ছে...
        </p>
      </div>
    );
  }

  if (error || !lesson) {
    return (
      <div className="bg-white border border-red-200 rounded-2xl p-8 text-center space-y-3">
        <p className="text-sm font-medium text-red-800 font-bengali">
          {error || "পাঠ লোড করা সম্ভব হয়নি।"}
        </p>
        <button
          type="button"
          onClick={onRetryLoad}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-teal-700 rounded-xl hover:bg-teal-800 transition-colors font-bengali"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          আবার চেষ্টা করুন
        </button>
      </div>
    );
  }

  const totalTasks = lesson.speakingDrills.length + 2;
  const completedTasksCount = [
    ...lesson.speakingDrills.map((d) => d.id),
    `exercise-${lesson.day}`,
    `challenge-${lesson.day}`,
  ].filter((id) => checkedTaskIds.includes(id)).length;

  const taskProgressPct = Math.round((completedTasksCount / totalTasks) * 100);
  const headerGradient = WEEK_COLORS[lesson.phaseWeek];

  function handleCheckExercise() {
    if (selectedOptionIdx === null || !lesson) return;
    setExerciseChecked(true);
    const exerciseTaskId = `exercise-${lesson.day}`;
    if (
      selectedOptionIdx === lesson.exercise.correctIndex &&
      !checkedTaskIds.includes(exerciseTaskId)
    ) {
      onToggleTask(exerciseTaskId);
    }
  }

  return (
    <div className="space-y-3.5 sm:space-y-5">
      {/* Compact Vibrant Day Header Card */}
      <div
        className={`bg-gradient-to-r ${headerGradient} text-white rounded-2xl px-4 py-3.5 sm:p-5 flex items-center justify-between gap-3 shadow-sm`}
      >
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 text-[11px] sm:text-xs text-white/85 font-bengali">
            <span className="font-mono-num font-semibold text-amber-200">
              দিন {lesson.day}/৩০
            </span>
            <span aria-hidden="true">·</span>
            <span>সপ্তাহ {lesson.phaseWeek}</span>
          </div>
          <h2 className="text-base sm:text-xl font-bold font-bengali mt-0.5 truncate">
            {lesson.titleBn}
          </h2>
          <p className="text-xs sm:text-sm text-white/90 font-bengali line-clamp-1">
            {lesson.subtitleBn}
          </p>
        </div>

        <div className="flex items-center gap-1 shrink-0 bg-white/15 p-1 rounded-xl">
          <button
            type="button"
            onClick={() => onChangeDay(Math.max(1, dayNumber - 1))}
            disabled={dayNumber <= 1}
            className="min-h-[34px] min-w-[34px] flex items-center justify-center rounded-lg text-white hover:bg-white/20 active:scale-95 disabled:opacity-40 transition-all"
            aria-label="আগের দিন"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="font-mono-num text-xs font-semibold px-1.5">
            {String(dayNumber).padStart(2, "0")}/30
          </span>
          <button
            type="button"
            onClick={() => onChangeDay(Math.min(30, dayNumber + 1))}
            disabled={dayNumber >= 30}
            className="min-h-[34px] min-w-[34px] flex items-center justify-center rounded-lg text-white hover:bg-white/20 active:scale-95 disabled:opacity-40 transition-all"
            aria-label="পরের দিন"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Mobile Sub-View Switcher (Eliminates 2000px vertical scroll on phones!) */}
      <div className="lg:hidden grid grid-cols-2 gap-1.5 p-1 bg-white border border-slate-200 rounded-xl shadow-2xs">
        <button
          type="button"
          onClick={() => setMobileSection("phrases")}
          className={`min-h-[38px] rounded-lg text-xs font-semibold font-bengali transition-all ${
            mobileSection === "phrases"
              ? "bg-teal-700 text-white shadow-xs"
              : "text-slate-600 hover:bg-slate-50"
          }`}
        >
          বাক্য ও উচ্চারণ ({lesson.phrases.length})
        </button>
        <button
          type="button"
          onClick={() => setMobileSection("tasks")}
          className={`min-h-[38px] rounded-lg text-xs font-semibold font-bengali transition-all ${
            mobileSection === "tasks"
              ? "bg-indigo-700 text-white shadow-xs"
              : "text-slate-600 hover:bg-slate-50"
          }`}
        >
          আজকের টাস্ক ({completedTasksCount}/{totalTasks})
        </button>
      </div>

      {/* Main Two-Column Lesson & Tasks Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left: Bengali Bridge Phrases & Grammar Spotlight (7 cols) */}
        <div
          className={`lg:col-span-7 space-y-3 ${
            mobileSection === "phrases" ? "block" : "hidden lg:block"
          }`}
        >
          <div className="bg-amber-50/90 border border-amber-200/80 rounded-xl px-3.5 py-2.5">
            <div className="text-[11px] font-semibold text-amber-900 font-bengali">
              বাংলা ব্রিজ — ব্যাকরণ ও ব্যবহার নোট
            </div>
            <p className="text-xs text-slate-800 font-bengali mt-0.5 leading-snug">
              {lesson.grammarSpotlightBn}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {lesson.phrases.map((phrase) => {
              const isSaved = bookmarks.some(
                (b) => b.id === phrase.id && b.languageId === language.id
              );
              const isSpeaking = speakingPhraseId === phrase.id;

              return (
                <article
                  key={phrase.id}
                  className="bg-white border border-slate-200 hover:border-teal-300 rounded-2xl p-3 transition-all duration-150 shadow-2xs flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="text-base font-bold text-slate-900 break-words leading-snug">
                          {phrase.targetScript}
                        </div>
                        {phrase.transliteration && (
                          <div className="text-[11px] text-slate-500 mt-0.5 truncate">
                            {phrase.transliteration}
                          </div>
                        )}
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleSpeak(phrase.targetScript, phrase.id)}
                          className={`min-h-[34px] min-w-[34px] flex items-center justify-center rounded-xl active:scale-95 transition-all ${
                            isSpeaking
                              ? "bg-teal-700 text-white"
                              : "bg-teal-50 text-teal-800 hover:bg-teal-100"
                          }`}
                          aria-label="উচ্চারণ শুনুন"
                          title="উচ্চারণ শুনুন"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onToggleBookmark(phrase)}
                          className={`min-h-[34px] min-w-[34px] flex items-center justify-center rounded-xl border active:scale-95 transition-all ${
                            isSaved
                              ? "bg-amber-50 border-amber-300 text-amber-600"
                              : "bg-white border-slate-200 text-slate-400 hover:text-amber-600 hover:border-amber-200"
                          }`}
                          aria-label={isSaved ? "বুকমার্ক সরান" : "বুকমার্ক করুন"}
                          title="বুকমার্ক করুন"
                        >
                          <Bookmark
                            className="w-3.5 h-3.5"
                            fill={isSaved ? "currentColor" : "none"}
                          />
                        </button>
                      </div>
                    </div>

                    {/* Bengali Phonetic Pronunciation & Meaning Strip */}
                    <div className="mt-2 px-2.5 py-1.5 rounded-xl bg-gradient-to-r from-teal-50/90 via-emerald-50/60 to-sky-50/50 border border-teal-100 space-y-0.5">
                      <div className="text-xs font-bold text-teal-900 font-bengali">
                        {phrase.bengaliPhonetic}
                      </div>
                      <div className="text-xs font-medium text-slate-800 font-bengali">
                        {phrase.bengaliMeaning}
                      </div>
                    </div>
                  </div>

                  <p className="text-[11px] text-slate-600 font-bengali mt-1.5 leading-snug line-clamp-2">
                    {phrase.usageNoteBn}
                  </p>
                </article>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setMobileSection("tasks")}
            className="lg:hidden w-full min-h-[42px] px-4 py-2 rounded-xl bg-indigo-700 text-white text-xs font-semibold font-bengali flex items-center justify-center gap-1.5"
          >
            <span>আজকের টাস্ক ও কুইজ করুন ({completedTasksCount}/{totalTasks}) →</span>
          </button>
        </div>

        {/* Right: Daily Tasks (আজকের টাস্ক) (5 cols) */}
        <div
          className={`lg:col-span-5 space-y-4 ${
            mobileSection === "tasks" ? "block" : "hidden lg:block"
          }`}
        >
          <section className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-4 shadow-2xs">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="text-sm sm:text-base font-bold text-slate-900 font-bengali">
                  আজকের টাস্ক (Daily Tasks)
                </h3>
                <p className="text-xs text-slate-500 font-bengali">
                  ৩টি বলা অনুশীলন · ১টি কুইজ · ১টি বাস্তব চ্যালেঞ্জ
                </p>
              </div>
              <span className="font-mono-num text-sm font-bold text-teal-700">
                {taskProgressPct}%
              </span>
            </div>

            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-teal-600 via-emerald-500 to-amber-500 transition-all duration-300"
                style={{ width: `${taskProgressPct}%` }}
              />
            </div>

            {/* 1. Three Listening / Speaking Drills */}
            <div className="space-y-2">
              <div className="text-xs font-semibold text-indigo-800 font-bengali">
                ১. শ্রবণ ও বলার অনুশীলন (৩টি)
              </div>
              {lesson.speakingDrills.map((drill) => {
                const checked = checkedTaskIds.includes(drill.id);
                return (
                  <div
                    key={drill.id}
                    className={`p-2.5 rounded-xl border transition-colors ${
                      checked
                        ? "bg-emerald-50/70 border-emerald-300"
                        : "bg-slate-50/70 border-slate-200 hover:border-teal-300"
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <button
                        type="button"
                        onClick={() => onToggleTask(drill.id)}
                        className="mt-0.5 min-w-[26px] min-h-[26px] flex items-center justify-center shrink-0 active:scale-90 transition-transform"
                        aria-label="টাস্ক সম্পন্ন চিহ্নিত করুন"
                      >
                        {checked ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                        ) : (
                          <Circle className="w-5 h-5 text-slate-400" />
                        )}
                      </button>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs text-slate-700 font-bengali leading-snug">
                          {drill.instructionBn}
                        </p>
                        <div className="mt-1 flex items-center justify-between gap-2">
                          <div className="text-xs font-semibold text-slate-900">
                            {drill.targetPhrase}{" "}
                            <span className="text-teal-800 font-bengali font-medium">
                              ({drill.phoneticBn})
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              handleSpeak(drill.targetPhrase, drill.id)
                            }
                            className="p-1.5 text-teal-700 bg-teal-50 hover:bg-teal-100 rounded-lg shrink-0 active:scale-90 transition-transform"
                            aria-label="শুনুন"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* 2. Mini Translation / Fill-in-the-blank Exercise */}
            <div className="pt-3 border-t border-slate-100 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-indigo-800 font-bengali">
                  ২. অনুবাদ / শূন্যস্থান অনুশীলন
                </span>
                {checkedTaskIds.includes(`exercise-${lesson.day}`) && (
                  <span className="text-xs text-emerald-700 font-bengali font-semibold flex items-center gap-1">
                    <Check className="w-3.5 h-3.5" /> সঠিক
                  </span>
                )}
              </div>

              <p className="text-xs text-slate-600 font-bengali">
                {lesson.exercise.promptBn}
              </p>
              <div className="p-3 bg-indigo-50/50 border border-indigo-200/70 rounded-xl">
                <div className="text-sm font-bold text-slate-900">
                  {lesson.exercise.questionTarget}
                </div>
                <div className="text-xs text-indigo-800 font-bengali mt-0.5 font-medium">
                  {lesson.exercise.questionPhoneticBn}
                </div>
              </div>

              <div className="space-y-1.5">
                {lesson.exercise.options.map((opt, idx) => {
                  const isSelected = selectedOptionIdx === idx;
                  const isCorrect = idx === lesson.exercise.correctIndex;
                  let borderClass =
                    "border-slate-200 bg-white hover:bg-slate-50 hover:border-indigo-300";
                  if (exerciseChecked) {
                    if (isCorrect) {
                      borderClass = "border-emerald-500 bg-emerald-50";
                    } else if (isSelected && !isCorrect) {
                      borderClass = "border-rose-400 bg-rose-50";
                    }
                  } else if (isSelected) {
                    borderClass = "border-indigo-600 bg-indigo-50/70";
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setSelectedOptionIdx(idx);
                        setExerciseChecked(false);
                      }}
                      className={`w-full min-h-[40px] px-3 py-1.5 text-left rounded-xl border text-xs active:scale-[0.99] transition-all flex items-center justify-between gap-2 ${borderClass}`}
                    >
                      <div>
                        <span className="font-semibold text-slate-900">
                          {opt.target}
                        </span>
                        <span className="text-teal-800 font-bengali ml-1.5">
                          ({opt.phoneticBn})
                        </span>
                      </div>
                      <span className="text-slate-500 font-bengali shrink-0">
                        {opt.meaningBn}
                      </span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleCheckExercise}
                disabled={selectedOptionIdx === null}
                className="w-full min-h-[40px] py-2 px-3 bg-indigo-700 hover:bg-indigo-800 active:scale-[0.98] text-white text-xs font-semibold rounded-xl transition-all disabled:opacity-40 font-bengali"
              >
                উত্তর যাচাই করুন
              </button>

              {exerciseChecked && (
                <p
                  className={`text-xs font-bengali p-2.5 rounded-xl border ${
                    selectedOptionIdx === lesson.exercise.correctIndex
                      ? "bg-emerald-50 border-emerald-200 text-emerald-900"
                      : "bg-amber-50 border-amber-200 text-amber-900"
                  }`}
                >
                  {selectedOptionIdx === lesson.exercise.correctIndex
                    ? "চমৎকার! "
                    : "আবার চেষ্টা করুন: "}
                  {lesson.exercise.explanationBn}
                </p>
              )}
            </div>

            {/* 3. Real-life Mini Challenge */}
            <div className="pt-3 border-t border-slate-100 space-y-2">
              <div className="text-xs font-semibold text-amber-800 font-bengali">
                ৩. বাস্তব জীবনের মিনি চ্যালেঞ্জ
              </div>
              <button
                type="button"
                onClick={() => onToggleTask(`challenge-${lesson.day}`)}
                className={`w-full text-left p-3 rounded-xl border active:scale-[0.99] transition-all flex items-start gap-2.5 ${
                  checkedTaskIds.includes(`challenge-${lesson.day}`)
                    ? "bg-emerald-50/70 border-emerald-300"
                    : "bg-amber-50/70 border-amber-200 hover:border-amber-300"
                }`}
              >
                {checkedTaskIds.includes(`challenge-${lesson.day}`) ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <Circle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                )}
                <span className="text-xs text-slate-800 font-bengali leading-relaxed">
                  {lesson.realLifeChallengeBn}
                </span>
              </button>
            </div>

            {/* Complete Day & Jump to Voice Practice */}
            <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
              <button
                type="button"
                onClick={onCompleteDay}
                className={`w-full min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold active:scale-[0.98] transition-all flex items-center justify-center gap-2 font-bengali shadow-xs ${
                  isDayCompleted
                    ? "bg-emerald-600 text-white hover:bg-emerald-700"
                    : "bg-gradient-to-r from-teal-700 to-emerald-600 text-white hover:from-teal-800 hover:to-emerald-700"
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                {isDayCompleted
                  ? `দিন ${lesson.day} সম্পন্ন (+৫০ XP অর্জিত)`
                  : `দিন ${lesson.day} সম্পন্ন চিহ্নিত করুন (+৫০ XP)`}
              </button>

              <button
                type="button"
                onClick={onOpenTutorPractice}
                className="w-full min-h-[40px] px-4 py-2 rounded-xl text-xs font-semibold text-indigo-800 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200/70 active:scale-[0.98] transition-all flex items-center justify-center gap-1.5 font-bengali"
              >
                <Mic className="w-3.5 h-3.5" />
                ভয়েস টিউটরের সাথে অনুশীলন করুন →
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
