import React, { useMemo, useState } from "react";
import { Bookmark, Search, Trash2, Volume2 } from "lucide-react";
import { BookmarkedPhrase } from "../types";
import { speakText, unlockAudioPlayback } from "../utils/speech";

interface PhrasebookViewProps {
  bookmarks: BookmarkedPhrase[];
  currentLanguageId: string;
  onRemoveBookmark: (id: string, languageId: string) => void;
  voiceEmotion: import("../utils/speech").VoiceEmotion;
  preferredVoiceURI: string;
}

export const PhrasebookView: React.FC<PhrasebookViewProps> = ({
  bookmarks,
  currentLanguageId,
  onRemoveBookmark,
  voiceEmotion,
  preferredVoiceURI,
}) => {
  const [query, setQuery] = useState("");
  const [filterCurrentOnly, setFilterCurrentOnly] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return bookmarks.filter((item) => {
      if (filterCurrentOnly && item.languageId !== currentLanguageId) {
        return false;
      }
      if (!q) return true;
      return (
        item.targetScript.toLowerCase().includes(q) ||
        item.bengaliPhonetic.toLowerCase().includes(q) ||
        item.bengaliMeaning.toLowerCase().includes(q) ||
        item.languageNameBn.toLowerCase().includes(q)
      );
    });
  }, [bookmarks, query, filterCurrentOnly, currentLanguageId]);

  return (
    <div className="space-y-3">
      <div className="bg-gradient-to-r from-amber-600 via-amber-500 to-orange-500 text-white rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-2.5 shadow-sm">
        <div>
          <div className="text-[11px] text-amber-100 font-bengali">
            সংরক্ষিত বাক্য ·{" "}
            <span className="font-mono-num font-semibold">{bookmarks.length}</span>টি
          </div>
          <h2 className="text-base sm:text-lg font-bold font-bengali">
            বুকমার্ক ও দ্রুত ফ্রেজবুক
          </h2>
        </div>

        <div className="flex items-center gap-1 p-1 bg-white/20 rounded-xl">
          <button
            type="button"
            onClick={() => setFilterCurrentOnly(false)}
            className={`px-2.5 py-1 text-xs font-medium rounded-lg transition-colors whitespace-nowrap font-bengali ${
              !filterCurrentOnly
                ? "bg-white text-amber-900 font-semibold shadow-xs"
                : "text-white hover:bg-white/15"
            }`}
          >
            সব ভাষা
          </button>
          <button
            type="button"
            onClick={() => setFilterCurrentOnly(true)}
            className={`px-2.5 py-1 text-xs font-medium rounded-lg transition-colors whitespace-nowrap font-bengali ${
              filterCurrentOnly
                ? "bg-white text-amber-900 font-semibold shadow-xs"
                : "text-white hover:bg-white/15"
            }`}
          >
            বর্তমান ভাষা
          </button>
        </div>
      </div>

      <div className="relative">
        <Search className="w-4 h-4 text-amber-700 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="বুকমার্ক খুঁজুন (বাংলা অর্থ বা উচ্চারণ)..."
          className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-amber-500 font-bengali"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-1.5">
          <Bookmark className="w-6 h-6 text-amber-300 mx-auto" />
          <p className="text-sm font-semibold text-slate-700 font-bengali">
            এখনো কোনো বাক্য বুকমার্ক করা হয়নি
          </p>
          <p className="text-xs text-slate-500 font-bengali">
            আজকের পাঠ বা ভয়েস টিউটর থেকে দরকারি বাক্যে বুকমার্ক চাপুন।
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {filtered.map((item) => (
            <div
              key={`${item.languageId}-${item.id}`}
              className="bg-white border border-slate-200 hover:border-amber-300 rounded-2xl p-3 flex flex-col justify-between gap-2 shadow-2xs transition-all duration-150"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-[11px] font-medium text-amber-800 font-bengali truncate">
                    {item.languageNameBn}
                  </div>
                  <div className="text-sm sm:text-base font-bold text-slate-900 mt-0.5 break-words">
                    {item.targetScript}
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      unlockAudioPlayback();
                      speakText(
                        item.targetScript,
                        item.speechLang,
                        voiceEmotion,
                        preferredVoiceURI
                      );
                    }}
                    className="min-h-[34px] min-w-[34px] flex items-center justify-center rounded-xl bg-teal-50 text-teal-800 hover:bg-teal-100 active:scale-95 transition-all"
                    aria-label="উচ্চারণ শুনুন"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onRemoveBookmark(item.id, item.languageId)
                    }
                    className="min-h-[34px] min-w-[34px] flex items-center justify-center rounded-xl border border-slate-200 text-slate-400 hover:text-rose-700 hover:border-rose-200 active:scale-95 transition-all"
                    aria-label="মুছে ফেলুন"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="px-2.5 py-1.5 rounded-xl bg-amber-50/60 border border-amber-100 space-y-0.5">
                <div className="text-xs sm:text-sm font-bold text-teal-800 font-bengali">
                  {item.bengaliPhonetic}
                </div>
                <div className="text-xs text-slate-800 font-bengali font-medium">
                  {item.bengaliMeaning}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
