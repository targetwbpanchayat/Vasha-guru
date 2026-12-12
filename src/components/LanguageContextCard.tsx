import React, { useState } from "react";
import { BookOpen, ChevronDown, ChevronUp } from "lucide-react";
import { LanguageOption } from "../types";

interface LanguageContextCardProps {
  language: LanguageOption;
}

export const LanguageContextCard: React.FC<LanguageContextCardProps> = ({
  language,
}) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <section
      aria-label="ভাষা ও সংস্কৃতি পরিচিতি"
      className="bg-white border border-slate-200/90 rounded-xl px-3 py-2 sm:px-4 sm:py-2.5 shadow-2xs"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0 flex-1 flex items-center gap-2">
          <BookOpen className="w-3.5 h-3.5 text-indigo-700 shrink-0" />
          <p className="text-xs text-slate-700 font-bengali truncate">
            <span className="font-semibold text-indigo-800">
              {language.scriptFamily}:
            </span>{" "}
            {language.contextBn.scriptInfo}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="min-h-[30px] px-2.5 py-1 text-[11px] font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 active:scale-95 rounded-lg transition-all whitespace-nowrap shrink-0 flex items-center gap-1 font-bengali"
        >
          <span>{expanded ? "বন্ধ করুন" : "গাইড ও টিপস"}</span>
          {expanded ? (
            <ChevronUp className="w-3 h-3" />
          ) : (
            <ChevronDown className="w-3 h-3" />
          )}
        </button>
      </div>

      {expanded && (
        <div className="mt-2.5 pt-2.5 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-2.5">
          <div className="p-2.5 rounded-xl bg-amber-50/70 border border-amber-200/60 space-y-1">
            <div className="text-[11px] font-semibold text-amber-900 font-bengali">
              লিপি ও ভদ্রতা স্তর
            </div>
            <p className="text-xs text-slate-700 font-bengali leading-relaxed">
              {language.contextBn.scriptInfo} {language.contextBn.formality}
            </p>
          </div>
          <div className="p-2.5 rounded-xl bg-teal-50/70 border border-teal-200/60">
            <div className="text-[11px] font-semibold text-teal-900 font-bengali mb-1">
              বাঙালি শিক্ষার্থীদের জন্য বিশেষ কৌশল
            </div>
            <ul className="space-y-1">
              {language.contextBn.tipsForBengaliSpeakers.map((tip, idx) => (
                <li
                  key={idx}
                  className="text-xs text-slate-700 font-bengali leading-snug flex items-start gap-1.5"
                >
                  <span className="font-mono-num text-[11px] font-semibold text-teal-700 shrink-0">
                    0{idx + 1}.
                  </span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </section>
  );
};
