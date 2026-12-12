import React, { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { THIRTY_DAY_SYLLABUS, WEEKLY_PHASES } from "../data/roadmap";

interface RoadmapViewProps {
  currentDay: number;
  todayDay: number;
  completedDays: number[];
  onSelectDay: (day: number) => void;
  onJumpToToday: () => void;
}

const WEEK_PALETTES: Record<
  1 | 2 | 3 | 4,
  {
    activeBg: string;
    activeBorder: string;
    accentText: string;
    barColor: string;
    cardHover: string;
    pillActive: string;
  }
> = {
  1: {
    activeBg: "bg-teal-50",
    activeBorder: "border-teal-600",
    accentText: "text-teal-800",
    barColor: "bg-teal-600",
    cardHover: "hover:border-teal-400",
    pillActive: "bg-teal-700 text-white border-teal-700",
  },
  2: {
    activeBg: "bg-sky-50",
    activeBorder: "border-sky-600",
    accentText: "text-sky-800",
    barColor: "bg-sky-600",
    cardHover: "hover:border-sky-400",
    pillActive: "bg-sky-700 text-white border-sky-700",
  },
  3: {
    activeBg: "bg-amber-50",
    activeBorder: "border-amber-600",
    accentText: "text-amber-800",
    barColor: "bg-amber-600",
    cardHover: "hover:border-amber-400",
    pillActive: "bg-amber-600 text-white border-amber-600",
  },
  4: {
    activeBg: "bg-rose-50",
    activeBorder: "border-rose-600",
    accentText: "text-rose-800",
    barColor: "bg-rose-600",
    cardHover: "hover:border-rose-400",
    pillActive: "bg-rose-600 text-white border-rose-600",
  },
};

export const RoadmapView: React.FC<RoadmapViewProps> = ({
  currentDay,
  todayDay,
  completedDays,
  onSelectDay,
  onJumpToToday,
}) => {
  const initialWeek =
    currentDay <= 7 ? 1 : currentDay <= 14 ? 2 : currentDay <= 21 ? 3 : 4;
  const [selectedWeek, setSelectedWeek] = useState<1 | 2 | 3 | 4 | "all">(
    initialWeek
  );

  const visibleDays =
    selectedWeek === "all"
      ? THIRTY_DAY_SYLLABUS
      : THIRTY_DAY_SYLLABUS.filter((d) => d.week === selectedWeek);

  const completionPct = Math.round((completedDays.length / 30) * 100);

  return (
    <div className="space-y-4">
      <div className="bg-gradient-to-r from-indigo-700 via-indigo-600 to-sky-600 text-white rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 shadow-sm">
        <div>
          <div className="text-xs text-indigo-100 font-bengali flex items-center gap-2">
            <span>৩০-দিনের রোডম্যাপ</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-num text-amber-200 font-semibold">
              {completedDays.length}/30 সম্পন্ন ({completionPct}%)
            </span>
          </div>
          <h2 className="text-lg sm:text-xl font-bold font-bengali mt-0.5">
            ধাপে ধাপে সাবলীলতা অর্জন
          </h2>
        </div>

        <button
          type="button"
          onClick={onJumpToToday}
          className="min-h-[40px] px-4 py-2 bg-amber-400 hover:bg-amber-300 active:scale-[0.98] text-slate-950 text-xs sm:text-sm font-semibold rounded-xl transition-all flex items-center justify-center gap-2 whitespace-nowrap shrink-0 font-bengali shadow-xs self-start sm:self-auto"
        >
          <span>আজকের পাঠ (দিন {todayDay})</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Compact Mobile Week Selector */}
      <div className="grid grid-cols-4 gap-1.5 sm:hidden">
        {WEEKLY_PHASES.map((phase) => {
          const active = selectedWeek === phase.week;
          const palette = WEEK_PALETTES[phase.week];
          const phaseDays = THIRTY_DAY_SYLLABUS.filter(
            (d) => d.week === phase.week
          );
          const doneInPhase = phaseDays.filter((d) =>
            completedDays.includes(d.day)
          ).length;

          return (
            <button
              key={phase.week}
              type="button"
              onClick={() => setSelectedWeek(active ? "all" : phase.week)}
              className={`py-2 px-1.5 rounded-xl border text-center transition-all font-bengali ${
                active
                  ? palette.pillActive
                  : "bg-white border-slate-200 text-slate-700"
              }`}
            >
              <div className="text-[11px] font-semibold">সপ্তাহ {phase.week}</div>
              <div className="font-mono-num text-[10px] opacity-85">
                {doneInPhase}/{phaseDays.length}
              </div>
            </button>
          );
        })}
      </div>

      {/* Desktop 4-Week Phase Cards */}
      <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {WEEKLY_PHASES.map((phase) => {
          const active = selectedWeek === phase.week;
          const palette = WEEK_PALETTES[phase.week];
          const phaseDays = THIRTY_DAY_SYLLABUS.filter(
            (d) => d.week === phase.week
          );
          const doneInPhase = phaseDays.filter((d) =>
            completedDays.includes(d.day)
          ).length;
          const phasePct = Math.round((doneInPhase / phaseDays.length) * 100);

          return (
            <button
              key={phase.week}
              type="button"
              onClick={() => setSelectedWeek(active ? "all" : phase.week)}
              className={`text-left p-3.5 rounded-2xl border transition-all duration-150 hover:-translate-y-0.5 active:scale-[0.98] ${
                active
                  ? `${palette.activeBg} ${palette.activeBorder} shadow-xs`
                  : "bg-white border-slate-200 hover:border-slate-300"
              }`}
            >
              <div className="flex items-center justify-between gap-2 text-xs text-slate-500 font-bengali">
                <span className={`font-semibold ${palette.accentText}`}>
                  সপ্তাহ {phase.week} ({phase.range})
                </span>
                <span className="font-mono-num font-semibold text-slate-700">
                  {doneInPhase}/{phaseDays.length}
                </span>
              </div>
              <div className="text-sm font-semibold text-slate-900 font-bengali mt-1">
                {phase.titleBn}
              </div>
              <p className="text-xs text-slate-600 font-bengali mt-0.5 line-clamp-2 leading-snug">
                {phase.descriptionBn}
              </p>
              <div className="mt-2.5 w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className={`h-full ${palette.barColor} transition-all duration-300`}
                  style={{ width: `${phasePct}%` }}
                />
              </div>
            </button>
          );
        })}
      </div>

      <div className="flex items-center justify-between gap-3">
        <h3 className="text-xs sm:text-sm font-semibold text-slate-800 font-bengali">
          {selectedWeek === "all"
            ? "সম্পূর্ণ ৩০ দিনের তালিকা"
            : `সপ্তাহ ${selectedWeek}-এর পাঠসমূহ`}
        </h3>
        {selectedWeek !== "all" && (
          <button
            type="button"
            onClick={() => setSelectedWeek("all")}
            className="text-xs font-semibold text-indigo-700 hover:text-indigo-900 font-bengali"
          >
            সব ৩০ দিন দেখুন
          </button>
        )}
      </div>

      {/* Compact Day Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-2.5">
        {visibleDays.map((item) => {
          const isCompleted = completedDays.includes(item.day);
          const isCurrent = item.day === currentDay;
          const isToday = item.day === todayDay;
          const palette = WEEK_PALETTES[item.week];

          return (
            <button
              key={item.day}
              type="button"
              onClick={() => onSelectDay(item.day)}
              className={`text-left p-2.5 sm:p-3 rounded-xl border transition-all duration-150 hover:-translate-y-0.5 active:scale-[0.98] flex flex-col justify-between min-h-[80px] ${
                isCurrent
                  ? `${palette.activeBg} ${palette.activeBorder} shadow-xs`
                  : `bg-white border-slate-200 ${palette.cardHover}`
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-1">
                  <span
                    className={`font-mono-num text-[11px] font-semibold ${palette.accentText}`}
                  >
                    DAY {String(item.day).padStart(2, "0")}
                    {isToday && (
                      <span className="text-amber-700 font-bengali font-semibold ml-1">
                        · আজ
                      </span>
                    )}
                  </span>
                  {isCompleted && (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  )}
                </div>
                <div className="text-xs sm:text-sm font-semibold text-slate-900 font-bengali mt-1 line-clamp-1">
                  {item.titleBn}
                </div>
                <p className="text-[11px] text-slate-600 font-bengali mt-0.5 line-clamp-2 leading-tight">
                  {item.focusBn}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
