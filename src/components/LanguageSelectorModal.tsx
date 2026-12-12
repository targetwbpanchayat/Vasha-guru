import React, { useDeferredValue, useMemo, useState } from "react";
import { Check, ChevronRight, Globe2, Loader2, Plus, Search, X } from "lucide-react";
import { LanguageOption } from "../types";

interface LanguageSelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  languages: LanguageOption[];
  selectedLanguageId: string;
  onSelectLanguage: (lang: LanguageOption) => void;
  onAddCustomLanguage: (lang: LanguageOption) => void;
}

type CategoryFilter = "all" | "wb_dialect" | "indian" | "world";

export const LanguageSelectorModal: React.FC<LanguageSelectorModalProps> = ({
  isOpen,
  onClose,
  languages,
  selectedLanguageId,
  onSelectLanguage,
  onAddCustomLanguage,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const deferredQuery = useDeferredValue(searchQuery);
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("all");
  const [selectedCountry, setSelectedCountry] = useState<string>("");
  const [selectedRegion, setSelectedRegion] = useState<string>("");
  const [showCustomForm, setShowCustomForm] = useState(false);

  const [customName, setCustomName] = useState("");
  const [customCountry, setCustomCountry] = useState("");
  const [customRegion, setCustomRegion] = useState("");
  const [isCreating, setIsCreating] = useState(false);
  const [createError, setCreateError] = useState("");

  const countries = useMemo(
    () => Array.from(new Set(languages.map((l) => l.country))),
    [languages]
  );

  const regionsForCountry = useMemo(() => {
    if (!selectedCountry) return [];
    return Array.from(
      new Set(
        languages
          .filter((l) => l.country === selectedCountry)
          .map((l) => l.region)
      )
    );
  }, [languages, selectedCountry]);

  const popularLanguages = useMemo(
    () => languages.filter((l) => l.isPopular),
    [languages]
  );

  const filteredLanguages = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    return languages.filter((lang) => {
      const matchesCat =
        categoryFilter === "all"
          ? true
          : categoryFilter === "wb_dialect"
            ? lang.category === "wb_dialect"
            : categoryFilter === "indian"
              ? lang.category === "indian_constitutional" ||
                lang.category === "indian_english"
              : lang.category === "world" || !lang.category;
      const matchesCountry = selectedCountry
        ? lang.country === selectedCountry
        : true;
      const matchesRegion = selectedRegion
        ? lang.region === selectedRegion
        : true;
      if (!matchesCat || !matchesCountry || !matchesRegion) return false;
      if (!q) return true;
      return (
        lang.nameEn.toLowerCase().includes(q) ||
        lang.nameBn.toLowerCase().includes(q) ||
        lang.nativeName.toLowerCase().includes(q) ||
        lang.country.toLowerCase().includes(q) ||
        lang.countryBn.toLowerCase().includes(q) ||
        lang.region.toLowerCase().includes(q) ||
        lang.regionBn.toLowerCase().includes(q)
      );
    });
  }, [
    languages,
    deferredQuery,
    categoryFilter,
    selectedCountry,
    selectedRegion,
  ]);

  if (!isOpen) return null;

  function handleCreateCustom(e: React.FormEvent) {
    e.preventDefault();
    const trimmedName = customName.trim();
    if (!trimmedName) return;

    setIsCreating(true);
    setCreateError("");

    const countryText = customCountry.trim() || "Global";
    const regionText = customRegion.trim() || "Standard / Regional";

    const newLang: LanguageOption = {
      id: `custom-${trimmedName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now()}`,
      nameEn: trimmedName,
      nameBn: trimmedName,
      nativeName: trimmedName,
      country: countryText,
      countryBn: countryText,
      region: regionText,
      regionBn: regionText,
      speechLang: "en-IN",
      scriptFamily: "Regional / Custom",
      category: "world",
      isDialect: Boolean(customRegion.trim()),
      contextBn: {
        scriptInfo: `${trimmedName} (${regionText}, ${countryText}) শেখার জন্য ৩০ দিনের বাংলা উচ্চারণভিত্তিক পাঠ ও অনুশীলন প্রস্তুত করা হয়েছে।`,
        formality:
          "অপরিচিত ও গুরুজনদের সাথে বিনয়ী সম্বোধন এবং বন্ধুদের সাথে ঘরোয়া ভঙ্গিতে কথা বলুন।",
        tipsForBengaliSpeakers: [
          "প্রতিটি নতুন শব্দের বাংলা উচ্চারণ পড়ে নিয়ে ধীরে ধীরে স্পষ্ট স্বরে অনুশীলন করুন।",
          "ভয়েস টিউটরে 'আন্তরিক ও স্বাভাবিক' বা 'ধীর ও স্পষ্ট উচ্চারণ' মোড দিয়ে শুনে নিন।",
          "প্রতিদিন অন্তত ৪টি বাক্য মুখে বলার অভ্যাস করলে ৩০ দিনে দারুণ সাবলীলতা আসবে।"
        ],
      },
    };

    onAddCustomLanguage(newLang);
    onSelectLanguage(newLang);
    setShowCustomForm(false);
    setCustomName("");
    setCustomCountry("");
    setCustomRegion("");
    setIsCreating(false);
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/55 p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lang-modal-title"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl bg-white rounded-t-3xl sm:rounded-2xl border border-slate-200 shadow-2xl max-h-[90vh] flex flex-col overflow-hidden"
      >
        <div className="flex items-center justify-between px-5 py-4 bg-gradient-to-r from-teal-700 via-teal-600 to-emerald-600 text-white">
          <div>
            <h2
              id="lang-modal-title"
              className="text-lg font-semibold font-bengali"
            >
              ভাষা ও আঞ্চলিক উপভাষা নির্বাচন করুন
            </h2>
            <p className="text-xs text-teal-50 font-bengali mt-0.5">
              সংস্কৃত, ভারতীয় ইংরেজি, ভারতের সাংবিধানিক ভাষা ও পশ্চিমবঙ্গের সব উপভাষা
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-white/90 hover:text-white hover:bg-white/15 transition-colors"
            aria-label="বন্ধ করুন"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 overflow-y-auto space-y-5">
          <div className="relative">
            <Search className="w-4 h-4 text-teal-700 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ভাষা, দেশ বা অঞ্চল খুঁজুন (যেমন: Sanskrit, Rajbanshi, Purulia, Tamil...)"
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-600/20 focus:border-teal-600 font-bengali"
            />
          </div>

          <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl overflow-x-auto">
            {[
              { id: "all" as const, label: "সব ভাষা" },
              { id: "wb_dialect" as const, label: "পশ্চিমবঙ্গের উপভাষা" },
              { id: "indian" as const, label: "ভারতীয় ভাষা ও সংস্কৃত" },
              { id: "world" as const, label: "বিশ্ব ও অন্যান্য" },
            ].map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategoryFilter(cat.id)}
                className={`px-3 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 font-bengali ${
                  categoryFilter === cat.id
                    ? "bg-white text-teal-800 shadow-xs font-semibold"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div>
            <div className="text-xs font-medium text-slate-500 font-bengali mb-2">
              দ্রুত বাছাই
            </div>
            <div className="flex flex-wrap gap-2">
              {popularLanguages.map((lang) => {
                const isSelected = lang.id === selectedLanguageId;
                return (
                  <button
                    key={lang.id}
                    type="button"
                    onClick={() => {
                      onSelectLanguage(lang);
                      onClose();
                    }}
                    className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-medium active:scale-95 transition-all whitespace-nowrap shrink-0 border font-bengali ${
                      isSelected
                        ? "bg-teal-700 text-white border-teal-700 shadow-xs"
                        : "bg-amber-50/60 text-slate-800 border-amber-200/80 hover:border-teal-600 hover:bg-teal-50"
                    }`}
                  >
                    {lang.nameBn} · {lang.nativeName}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100">
            <div className="text-xs font-medium text-slate-500 font-bengali mb-2.5">
              অঞ্চলভিত্তিক ফিল্টার: দেশ → রাজ্য/অঞ্চল → ভাষা/উপভাষা
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-slate-500 font-bengali mb-1">
                  ১. দেশ নির্বাচন
                </label>
                <select
                  value={selectedCountry}
                  onChange={(e) => {
                    setSelectedCountry(e.target.value);
                    setSelectedRegion("");
                  }}
                  className="w-full min-h-[42px] px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-teal-600"
                >
                  <option value="">সব দেশ (All Countries)</option>
                  {countries.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs text-slate-500 font-bengali mb-1">
                  ২. রাজ্য / প্রদেশ / অঞ্চল
                </label>
                <select
                  value={selectedRegion}
                  onChange={(e) => setSelectedRegion(e.target.value)}
                  disabled={!selectedCountry}
                  className="w-full min-h-[42px] px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-teal-600 disabled:bg-slate-50 disabled:text-slate-400"
                >
                  <option value="">সব অঞ্চল (All Regions)</option>
                  {regionsForCountry.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden">
            {filteredLanguages.length > 0 ? (
              filteredLanguages.map((lang) => {
                const active = lang.id === selectedLanguageId;
                return (
                  <button
                    key={lang.id}
                    type="button"
                    onClick={() => {
                      onSelectLanguage(lang);
                      onClose();
                    }}
                    className={`w-full flex items-center justify-between px-4 py-3 text-left transition-colors min-h-[58px] ${
                      active ? "bg-teal-50/80" : "bg-white hover:bg-slate-50"
                    }`}
                  >
                    <div className="min-w-0 pr-3">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm font-semibold text-slate-900 font-bengali">
                          {lang.nameBn}
                        </span>
                        <span className="text-sm text-teal-800 font-medium">
                          {lang.nativeName}
                        </span>
                      </div>
                      <div className="text-xs text-slate-500 font-bengali mt-0.5 flex items-center gap-1.5 flex-wrap">
                        <span>{lang.countryBn}</span>
                        <span aria-hidden="true">·</span>
                        <span>{lang.regionBn}</span>
                        {lang.category === "wb_dialect" && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-amber-700 font-medium">
                              পশ্চিমবঙ্গের উপভাষা
                            </span>
                          </>
                        )}
                        {lang.category === "indian_constitutional" && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-indigo-700 font-medium">
                              ভারতীয় সাংবিধানিক ভাষা
                            </span>
                          </>
                        )}
                        {lang.category === "indian_english" && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-sky-700 font-medium">
                              ভারতীয় ইংরেজি
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                    {active ? (
                      <Check className="w-5 h-5 text-teal-700 shrink-0" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                    )}
                  </button>
                );
              })
            ) : (
              <div className="p-6 text-center space-y-2">
                <p className="text-sm text-slate-600 font-bengali">
                  তালিকায় "{searchQuery}" পাওয়া যায়নি।
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setCustomName(searchQuery);
                    setShowCustomForm(true);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-teal-700 rounded-lg hover:bg-teal-800 transition-colors font-bengali"
                >
                  <Plus className="w-4 h-4" />
                  "{searchQuery}" নতুন ভাষা হিসেবে যোগ করুন
                </button>
              </div>
            )}
          </div>

          <div className="pt-2 border-t border-slate-100">
            {!showCustomForm ? (
              <button
                type="button"
                onClick={() => setShowCustomForm(true)}
                className="w-full min-h-[44px] flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-indigo-800 bg-indigo-50/70 hover:bg-indigo-50 border border-indigo-200/80 rounded-xl transition-colors font-bengali"
              >
                <Globe2 className="w-4 h-4" />
                তালিকার বাইরে অন্য যেকোনো ভাষা বা আঞ্চলিক উপভাষা যোগ করুন
              </button>
            ) : (
              <form
                onSubmit={handleCreateCustom}
                className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-slate-900 font-bengali">
                    কাস্টম ভাষা / উপভাষা তৈরি করুন
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowCustomForm(false)}
                    className="text-xs text-slate-500 hover:text-slate-800 font-bengali"
                  >
                    বাতিল
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <input
                    type="text"
                    required
                    value={customName}
                    onChange={(e) => setCustomName(e.target.value)}
                    placeholder="ভাষার নাম (যেমন: Cantonese, Swahili)"
                    className="px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-teal-600"
                  />
                  <input
                    type="text"
                    value={customCountry}
                    onChange={(e) => setCustomCountry(e.target.value)}
                    placeholder="দেশ (যেমন: China, Kenya)"
                    className="px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-teal-600"
                  />
                  <input
                    type="text"
                    value={customRegion}
                    onChange={(e) => setCustomRegion(e.target.value)}
                    placeholder="অঞ্চল/উপভাষা (যেমন: Hong Kong)"
                    className="px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-teal-600"
                  />
                </div>
                {createError && (
                  <p className="text-xs text-red-700 font-bengali">
                    {createError}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={isCreating}
                  className="w-full min-h-[44px] flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors disabled:opacity-60 font-bengali"
                >
                  {isCreating ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      বাংলায় ভাষার গাইড তৈরি হচ্ছে...
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4" />
                      ভাষাটি যোগ করুন এবং ৩০ দিনের কোর্স শুরু করুন
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
