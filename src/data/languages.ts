import { LanguageOption } from "../types";

export const LANGUAGE_CATALOG: LanguageOption[] = [
  // ================= INTERNATIONAL LANGUAGES & DIALECTS =================
  {
    id: "ja-standard",
    nameEn: "Japanese",
    nameBn: "জাপানি",
    nativeName: "日本語",
    country: "Japan",
    countryBn: "জাপান",
    region: "Tokyo (Standard)",
    regionBn: "টোকিও (প্রমিত)",
    speechLang: "ja-JP",
    scriptFamily: "Kana & Kanji",
    category: "world",
    isPopular: true,
    contextBn: {
      scriptInfo:
        "জাপানি ভাষায় হিরাগানা, কাতাকানা ও কাঞ্জি—এই তিনটি লিপি ব্যবহার হয়। তবে প্রথম ৩০ দিনে বাংলা উচ্চারণ ও রোমাজি দিয়েই কথা বলা শুরু করা যায়।",
      formality:
        "জাপানিতে ভদ্র ও সাধারণ (Teineigo বনাম Casual) রূপ আলাদা; অপরিচিত বা বড়দের সাথে ক্রিয়ার শেষে '-মাস্' (-masu) ও '-দেস্' (-desu) যোগ হয়।",
      tipsForBengaliSpeakers: [
        "বাংলা ও জাপানির বাক্যের গঠন প্রায় এক—দুটোতেই ক্রিয়া (Verb) বাক্যের শেষে বসে।",
        "জাপানিতে প্রতিটি স্বরধ্বনি স্পষ্ট ও সংক্ষিপ্ত; বাংলার মতো অ-কার লুপ্ত হয় না (যেমন 'সুশি', 'সুশ' নয়)।",
        "'র' ধ্বনি বাংলা 'র' ও 'ল'-এর মাঝামাঝি হালকা জিভের টোকায় উচ্চারিত হয়।"
      ]
    }
  },
  {
    id: "es-es",
    nameEn: "Spanish",
    nameBn: "স্প্যানিশ",
    nativeName: "Español",
    country: "Spain",
    countryBn: "স্পেন",
    region: "Castile / Madrid",
    regionBn: "মাদ্রিদ (কাস্তিলিয়ান)",
    speechLang: "es-ES",
    scriptFamily: "Latin",
    category: "world",
    isPopular: true,
    contextBn: {
      scriptInfo:
        "স্প্যানিশ রোমান (ল্যাটিন) হরফে লেখা হয় এবং বানান ও উচ্চারণের মধ্যে চমৎকার মিল আছে—যা লেখা থাকে ঠিক তাই পড়া হয়।",
      formality:
        "'তু' (Tú) ব্যবহৃত হয় বন্ধু বা সমবয়সীদের সাথে, আর 'উস্তেদ' (Usted) ব্যবহৃত হয় সম্মানজনক বা আনুষ্ঠানিক ক্ষেত্রে।",
      tipsForBengaliSpeakers: [
        "বাক্যের শুরুতে ও শেষে প্রশ্নবোধক চিহ্ন থাকে (¿...?)—এতে আগেই বোঝা যায় বাক্যটি প্রশ্ন।",
        "H বর্ণটি স্প্যানিশে সম্পূর্ণ নীরব (যেমন 'Hola' উচ্চারিত হয় 'ওলা')।",
        "স্প্যানিশের 'ñ' ধ্বনিটি বাংলার 'ঞ' বা 'নিয়'-এর মতো (যেমন Español -> এসপানিওল)।"
      ]
    }
  },
  {
    id: "es-mx",
    nameEn: "Spanish (Mexican)",
    nameBn: "স্প্যানিশ (মেক্সিকান)",
    nativeName: "Español mexicano",
    country: "Mexico",
    countryBn: "মেক্সিকো",
    region: "Mexico City / Central",
    regionBn: "মেক্সিকো সিটি",
    speechLang: "es-MX",
    scriptFamily: "Latin",
    category: "world",
    isDialect: true,
    contextBn: {
      scriptInfo:
        "রোমান হরফে লেখা হয়; স্পেনের স্প্যানিশের তুলনায় এর উচ্চারণ অনেক বেশি সুরেলা ও কোমল।",
      formality:
        "প্রবীণ ও অপরিচিতদের সাথে 'উস্তেদ' (Usted) ব্যবহার খুব প্রচলিত; স্থানীয় কথ্য রীতিতে আন্তরিক ভঙ্গি দেখা যায়।",
      tipsForBengaliSpeakers: [
        "মেক্সিকান স্প্যানিশে 'z' এবং 'c' (e/i-এর আগে) 'স' উচ্চারিত হয়, স্পেনের মতো 'থ' নয়।",
        "বাংলার মতোই মেক্সিকোতে কথাবার্তায় আদরার্থক '-ইতো' (-ito) প্রত্যয় বেশি শোনা যায়।"
      ]
    }
  },
  {
    id: "ko-kr",
    nameEn: "Korean",
    nameBn: "কোরিয়ান",
    nativeName: "한국어",
    country: "South Korea",
    countryBn: "দক্ষিণ কোরিয়া",
    region: "Seoul (Standard)",
    regionBn: "সিউল (প্রমিত)",
    speechLang: "ko-KR",
    scriptFamily: "Hangul (হানগুল)",
    category: "world",
    isPopular: true,
    contextBn: {
      scriptInfo:
        "কোরিয়ান লেখা হয় 'হানগুল' লিপিতে, যা মাত্র ২৪টি বর্ণ দিয়ে তৈরি অত্যন্ত বিজ্ঞানসম্মত একটি বর্ণমালা।",
      formality:
        "কোরিয়ান ভাষায় বয়স ও সম্পর্কভেদে ৩টি প্রধান স্তর আছে—অতি ভদ্র (-নিদা), সাধারণ ভদ্র (-ইয়ো) ও ঘরোয়া (বানমাল)।",
      tipsForBengaliSpeakers: [
        "বাংলা ও কোরিয়ানের বাক্য গঠন একই: কর্তা + কর্ম + ক্রিয়া (আমি + ভাত + খাই)।",
        "বাংলা 'অ', 'আ', 'ই', 'উ'-এর মতো কোরিয়ান স্বরধ্বনিগুলো বাঙালিদের জন্য খুবই সহজ।"
      ]
    }
  },
  {
    id: "ar-sa",
    nameEn: "Arabic (Gulf / Modern Standard)",
    nameBn: "আরবি (গালফ / প্রমিত)",
    nativeName: "العربية",
    country: "Saudi Arabia",
    countryBn: "সৌদি আরব",
    region: "Riyadh / Gulf",
    regionBn: "রিয়াদ (উপসাগরীয়)",
    speechLang: "ar-SA",
    scriptFamily: "Arabic (ডান থেকে বামে)",
    category: "world",
    isPopular: true,
    contextBn: {
      scriptInfo:
        "আরবি ডান দিক থেকে বাম দিকে লেখা হয়। দৈনন্দিন কথোপকথনে গালফ বা স্থানীয় উপভাষা আরবি খুব কার্যকর।",
      formality:
        "সালাম ও দোয়া সূচক অভিবাদন আরবি সংস্কৃতির প্রাণ; পুরুষ ও নারীর ক্ষেত্রে সর্বনাম ও ক্রিয়ার সামান্য পরিবর্তন হয়।",
      tipsForBengaliSpeakers: [
        "অনেক বাংলা শব্দ (যেমন: দোয়া, খবর, সময়, কলম, দোকান, সালাম) সরাসরি আরবি থেকে এসেছে—তাই শব্দ মনে রাখা সহজ!",
        "'খ' (خ), 'গ্ব' (غ), এবং কণ্ঠনালীয় 'হা' (ح) উচ্চারণে সামান্য অনুশীলন করলে উচ্চারণ খুব স্বাভাবিক শোনাবে।"
      ]
    }
  },
  {
    id: "fr-fr",
    nameEn: "French",
    nameBn: "ফরাসি",
    nativeName: "Français",
    country: "France",
    countryBn: "ফ্রান্স",
    region: "Paris / Île-de-France",
    regionBn: "প্যারিস (প্রমিত)",
    speechLang: "fr-FR",
    scriptFamily: "Latin",
    category: "world",
    isPopular: true,
    contextBn: {
      scriptInfo:
        "ফরাসি রোমান হরফে লেখা হয় এবং অ্যাকসেন্ট চিহ্ন (é, è, ç) উচ্চারণ বদলে দেয়।",
      formality:
        "'Vous' (আপনি) ও 'Tu' (তুমি)—দোকান, অফিস বা নতুন পরিচয়ে সর্বদা 'Bonjour' ও 'Vous' দিয়ে শুরু করা জরুরি।",
      tipsForBengaliSpeakers: [
        "বাংলার চন্দ্রবিন্দুর মতো ফরাসিতেও প্রচুর অনুনাসিক স্বরধ্বনি (nasal vowels) আছে—তাই বাঙালিদের উচ্চারণ দ্রুত নিখুঁত হয়।",
        "বেশিরভাগ শব্দের শেষের ব্যঞ্জনবর্ণ (s, t, d, x) উচ্চারিত হয় না (যেমন 'Paris' -> 'পারি')।"
      ]
    }
  },
  {
    id: "en-scot",
    nameEn: "Scottish English / Scots",
    nameBn: "স্কটিশ ইংরেজি",
    nativeName: "Scottish English",
    country: "United Kingdom",
    countryBn: "যুক্তরাজ্য",
    region: "Scotland (Edinburgh / Glasgow)",
    regionBn: "স্কটল্যান্ড",
    speechLang: "en-GB",
    scriptFamily: "Latin",
    category: "world",
    isDialect: true,
    contextBn: {
      scriptInfo:
        "ইংরেজি বর্ণমালাতেই লেখা হয়, তবে প্রচুর আঞ্চলিক স্কট শব্দ (যেমন 'Aye', 'Wee', 'Bairn') ও স্বতন্ত্র উচ্চারণ রয়েছে।",
      formality:
        "স্কটিশরা কথাবার্তায় বেশ অকপট ও আন্তরিক; 'Cheers' বা 'Ta' ধন্যবাদ জানাতে প্রচলিত।",
      tipsForBengaliSpeakers: [
        "স্কটিশ ইংরেজিতে 'R' ধ্বনি খুব স্পষ্টভাবে গড়িয়ে উচ্চারিত হয় (Rhotic), যা বাঙালিদের সাধারণ 'র' উচ্চারণের সাথে বেশ মানানসই।",
        "'Wee' মানে 'ছোট', 'Aye' মানে 'হ্যাঁ', আর 'Ken' মানে 'জানা'—এই তিনটি শব্দ জানলেই অর্ধেক স্থানীয় আড্ডা বোঝা যায়!"
      ]
    }
  },
  {
    id: "de-ch",
    nameEn: "Swiss German",
    nameBn: "সুইস জার্মান",
    nativeName: "Schwiizerdütsch",
    country: "Switzerland",
    countryBn: "সুইজারল্যান্ড",
    region: "Zurich / German-speaking Cantons",
    regionBn: "জুরিখ ও কেন্দ্রীয় ক্যান্টন",
    speechLang: "de-CH",
    scriptFamily: "Latin",
    category: "world",
    isDialect: true,
    contextBn: {
      scriptInfo:
        "আনুষ্ঠানিক লেখায় প্রমিত জার্মান ব্যবহার হলেও দৈনন্দিন কথা, মেসেজ ও আড্ডায় সুইস জার্মান ব্যবহৃত হয়।",
      formality:
        "'Sie' (আপনি) ও 'Du' (তুমি)—অচেনা বা কর্মক্ষেত্রে প্রথমে 'Sie' এবং 'Grüezi' (গ্রুয়েতসি) বলে সম্ভাষণ শুরু করা নিয়ম।",
      tipsForBengaliSpeakers: [
        "শব্দের শেষে আদর বা ছোট বোঝাতে '-লি' (-li) যোগ হয় (যেমন: Kaffee -> Kaffeli)।",
        "'Ch' ধ্বনিটি আরবি 'খ'-এর মতো গলার ভেতর থেকে উচ্চারিত হয়।"
      ]
    }
  },
  {
    id: "bn-syl",
    nameEn: "Sylheti",
    nameBn: "সিলেটি",
    nativeName: "ছিলটি / ꠍꠤꠟꠐꠤ",
    country: "Bangladesh",
    countryBn: "বাংলাদেশ",
    region: "Sylhet Division",
    regionBn: "সিলেট অঞ্চল",
    speechLang: "bn-BD",
    scriptFamily: "Sylheti Nagari / Bengali",
    category: "world",
    isDialect: true,
    isPopular: true,
    contextBn: {
      scriptInfo:
        "সিলেটি ঐতিহাসিকভাবে 'সিলেটি নাগরী' লিপিতে লেখা হতো, তবে আধুনিক সময়ে বাংলা হরফেও ব্যাপকভাবে লেখা ও পড়া হয়।",
      formality:
        "'আপনে' (সম্মান), 'তুমি' (সমান) ও 'তুই' (ঘনিষ্ঠ)—বয়স অনুযায়ী সম্বোধন খুব স্পষ্ট।",
      tipsForBengaliSpeakers: [
        "প্রমিত বাংলার 'স/শ' সিলেটিতে অনেক সময় 'হ' হয় (যেমন: সকাল -> হকাল, সব -> হব)।",
        "প্রমিত বাংলার 'প' ও 'ফ' সিলেটিতে প্রায়ই ইংরেজি 'F' (ফ)-এর মতো উচ্চারিত হয় (পানি -> ফানি)।",
        "ক্রিয়ার শেষে 'রাম', 'রায়', 'ইন' (যাইরাম = যাচ্ছি, খাইরা = খাচ্ছে) সিলেটির প্রধান বৈশিষ্ট্য।"
      ]
    }
  },
  {
    id: "bn-ctg",
    nameEn: "Chittagonian",
    nameBn: "চাটগাঁইয়া (চট্টগ্রামের ভাষা)",
    nativeName: "চাঁটগাইয়া",
    country: "Bangladesh",
    countryBn: "বাংলাদেশ",
    region: "Chattogram Division",
    regionBn: "চট্টগ্রাম অঞ্চল",
    speechLang: "bn-BD",
    scriptFamily: "Bengali",
    category: "world",
    isDialect: true,
    contextBn: {
      scriptInfo:
        "চাটগাঁইয়া বাংলা লিপিতেই লেখা হয়, তবে এর নিজস্ব শব্দভান্ডার, টান ও ধ্বনিতত্ত্ব প্রমিত বাংলার চেয়ে বেশ স্বতন্ত্র।",
      formality:
        "বড়দের ক্ষেত্রে 'অনে' (আপনি) এবং সমবয়সীদের ক্ষেত্রে 'তুই/তুঁই' ব্যবহার খুব স্বাভাবিক।",
      tipsForBengaliSpeakers: [
        "প্রমিত 'চ' ও 'ছ' চাটগাঁইয়ায় প্রায়ই 'স'-এর মতো শোনায়, আর 'ক' কখনো হালকা 'হ'-তে রূপ নেয়।",
        "না-বোধক 'ন' ক্রিয়ার আগে বসে (যেমন: প্রমিত 'যাব না' -> চাটগাঁইয়া 'ন যাইয়্যুম')।",
        "'অঁনে' (আপনি) এবং 'আঁই' (আমি) সবচেয়ে বেশি ব্যবহৃত সর্বনাম।"
      ]
    }
  },

  // ================= INDIAN ENGLISH =================
  {
    id: "en-in",
    nameEn: "Indian English",
    nameBn: "ভারতীয় ইংরেজি",
    nativeName: "Indian English",
    country: "India",
    countryBn: "ভারত",
    region: "Pan-India (Kolkata / Delhi / Mumbai / Bengaluru)",
    regionBn: "সর্বভারতীয় (অফিস ও দৈনন্দিন)",
    speechLang: "en-IN",
    scriptFamily: "Latin",
    category: "indian_english",
    isPopular: true,
    contextBn: {
      scriptInfo:
        "ব্রিটিশ ইংরেজির ভিত্তির ওপর গড়ে ওঠা ভারতের নিজস্ব প্রমিত ও কথ্য ইংরেজি রীতি, যা ভারতের অফিস, শিক্ষাপ্রতিষ্ঠান ও দৈনন্দিন কথোপকথনে ব্যাপকভাবে ব্যবহৃত হয়।",
      formality:
        "ভদ্রতা বোঝাতে 'Sir/Madam', 'Kindly', 'Please do the needful' এবং সম্মানসূচক ভঙ্গি ভারতীয় ইংরেজির অন্যতম বৈশিষ্ট্য।",
      tipsForBengaliSpeakers: [
        "ভারতীয় ইংরেজিতে 'T' এবং 'D' কিছুটা মূর্ধন্য ('ট', 'ড') ধ্বনিতে স্পষ্ট উচ্চারিত হয় এবং 'R' স্পষ্ট শোনা যায়—যা বাঙালিদের জন্য খুবই সহজ ও স্বাভাবিক।",
        "'Prepone' (এগিয়ে আনা), 'Out of station' (শহরের বাইরে), 'Revert back' এবং 'Pass out' (স্নাতক হওয়া)—এই ভারতীয় ইংরেজি বাগধারাগুলো দৈনন্দিন কাজে খুব আসে।",
        "বাংলা ও ভারতীয় ইংরেজির ছন্দ মিলিয়ে কথা বললে ব্রিটিশ বা আমেরিকান অ্যাকসেন্ট নকল না করেও আত্মবিশ্বাসী শোনায়।"
      ]
    }
  },

  // ================= WEST BENGAL REGIONAL DIALECTS =================
  {
    id: "bn-rarhi",
    nameEn: "Rarhi Bengali",
    nameBn: "রাঢ়ী উপভাষা (নদিয়া-কলকাতা-বর্ধমান)",
    nativeName: "রাঢ়ী বুলি",
    country: "India",
    countryBn: "ভারত",
    region: "West Bengal (Nadia, Kolkata, Hooghly, Bardhaman, Birbhum)",
    regionBn: "পশ্চিমবঙ্গ (নদিয়া, কলকাতা, বর্ধমান, বীরভূম)",
    speechLang: "bn-IN",
    scriptFamily: "Bengali",
    category: "wb_dialect",
    isDialect: true,
    isPopular: true,
    contextBn: {
      scriptInfo:
        "পশ্চিমবঙ্গের মধ্য ও দক্ষিণ অংশে প্রচলিত উপভাষা; আধুনিক প্রমিত চলিত বাংলা এই রাঢ়ী (নদিয়া-শান্তিপুরী) উপভাষার ওপর ভিত্তি করেই গড়ে উঠেছে।",
      formality:
        "'আপনি/আজ্ঞে', 'তুমি' ও 'তুই' স্পষ্টভাবে ব্যবহৃত হয়; বীরভূম-বর্ধমান অঞ্চলে কথা বলার ভঙ্গিতে বিশেষ সুরেলা টান থাকে।",
      tipsForBengaliSpeakers: [
        "রাঢ়ীতে অভিশ্রুতি ও স্বরসঙ্গতি খুব প্রবল (যেমন: করিয়া -> কইর‍্যা -> করে, বলিয়া -> বলে)।",
        "বর্ধমান-বীরভূম অঞ্চলে 'করছি' হয়ে যায় 'করচি/কচ্ছি', আর 'খাইতেছি' হয় 'খাচ্ছি/খাইতিছি'।"
      ]
    }
  },
  {
    id: "bn-birbhum",
    nameEn: "Birbhum-Bardhaman Bengali",
    nameBn: "বীরভূম-বর্ধমান (পশ্চিম রাঢ়ী) উপভাষা",
    nativeName: "রাঢ়-বীরভূমী বুলি",
    country: "India",
    countryBn: "ভারত",
    region: "West Bengal (Birbhum, Bardhaman, Asansol, Katwa)",
    regionBn: "পশ্চিমবঙ্গ (বীরভূম, বর্ধমান ও আসানসোল)",
    speechLang: "bn-IN",
    scriptFamily: "Bengali",
    category: "wb_dialect",
    isDialect: true,
    contextBn: {
      scriptInfo:
        "বীরভূম ও বর্ধমান জেলার লালমাটির ঐতিহ্যবাহী কথ্য বাংলা—বাউল ও কীর্তনের সুরেলা উচ্চারণভঙ্গি এই উপভাষায় জীবন্ত।",
      formality:
        "'আপনে/আজ্ঞে' ও 'তুই/তুমি'; কথার শেষে ভদ্র ও আন্তরিক 'বটে' বা 'গো' ব্যবহার খুব মিষ্টি শোনায়।",
      tipsForBengaliSpeakers: [
        "ক্রিয়াপদে 'করচি/কচ্ছি' (করছি), 'যাচ্চি' (যাচ্ছি), 'হবেখ' (হবে) এবং 'লয়/নয়' (নয়) খুব শোনা যায়।",
        "অনেক শব্দে 'ন' ও 'ল' অদলবদল হয় (যেমন: 'লতুন' = নতুন, 'নুচি' = লুচি) এবং 'হ্যাঁ বটে' মানে 'ঠিকই তো'।"
      ]
    }
  },
  {
    id: "bn-manbhumi",
    nameEn: "Manbhumi / Jharkhandi Bengali",
    nameBn: "মানভূমী / ঝাড়খণ্ডী উপভাষা (পুরুলিয়া-বাঁকুড়া)",
    nativeName: "মানভূমী / কুড়মালি টান",
    country: "India",
    countryBn: "ভারত",
    region: "West Bengal (Purulia, Bankura, Jhargram, Paschim Medinipur)",
    regionBn: "পশ্চিমবঙ্গ (পুরুলিয়া, বাঁকুড়া, ঝাড়গ্রাম)",
    speechLang: "bn-IN",
    scriptFamily: "Bengali",
    category: "wb_dialect",
    isDialect: true,
    isPopular: true,
    contextBn: {
      scriptInfo:
        "বাঁকুড়া, পুরুলিয়া, ঝাড়গ্রাম ও পশ্চিম মেদিনীপুরে প্রচলিত ঐতিহ্যবাহী রাঢ়-পশ্চিম অঞ্চলের জীবন্ত উপভাষা—ঝুমুর ও টুসু গানেও এর প্রাণবন্ত রূপ মেলে।",
      formality:
        "'তুই/তুঁই' ঘনিষ্ঠতা ও আন্তরিকতার প্রতীক, আর বড়দের 'আপনে/আজ্ঞে' বা 'রা' সম্মানসূচক ভঙ্গিতে ব্যবহৃত হয়।",
      tipsForBengaliSpeakers: [
        "ক্রিয়ার শেষে '-ইছি', '-ইলি', '-হক' এবং '-ক' প্রত্যয় খুব প্রচলিত (যেমন: 'কইছি' = বলেছি, 'যাবেক নাই' = যাবে না, 'হবেক' = হবে)।",
        "অনেক শব্দে অনুনাসিক 'অঁ/এঁ' ও '-কে' বিভক্তির বদলে '-কে/-রে' বসে (যেমন: 'হামার' = আমার, 'তোরার' = তোমাদের, 'হামরা' = আমরা)।"
      ]
    }
  },
  {
    id: "bn-medinipuri",
    nameEn: "Medinipuri / Kontai Bengali",
    nameBn: "মেদিনীপুরী / কাঁথি-তমলুক উপভাষা",
    nativeName: "মেদিনীপুরী বুলি",
    country: "India",
    countryBn: "ভারত",
    region: "West Bengal (Purba & Paschim Medinipur, Contai, Tamluk)",
    regionBn: "পশ্চিমবঙ্গ (পূর্ব ও পশ্চিম মেদিনীপুর, কাঁথি)",
    speechLang: "bn-IN",
    scriptFamily: "Bengali",
    category: "wb_dialect",
    isDialect: true,
    contextBn: {
      scriptInfo:
        "দক্ষিণ-পশ্চিম বাংলার কাঁথি, এগরা, তমলুক ও মেদিনীপুর অঞ্চলের এই উপভাষায় ওড়িয়া ও প্রাচীন বঙ্গীয় ধ্বনির চমৎকার মেলবন্ধন রয়েছে।",
      formality:
        "'আজ্ঞে', 'তুমি/তুমে' ও 'তুই' সাধারণভাবে ব্যবহৃত হয়; কথার শেষের দিকে কিছুটা চড়া ও মিষ্টি সুর থাকে।",
      tipsForBengaliSpeakers: [
        "শব্দের শুরুতে বা মাঝে 'অ' অনেক সময় স্পষ্ট 'অ/ও' এবং 'আ' কিছুটা দীর্ঘ হয় (যেমন: 'আমি' -> 'মুই/হামি', 'খাব' -> 'খাবু')।",
        "'যাইতেছি' -> 'যাচ্ছুন/যাইতেছি', 'কেন' -> 'কেনে/কিসেক', 'নাই' -> 'নাই/নহে'—এই শব্দগুলো খুব প্রচলিত।"
      ]
    }
  },
  {
    id: "bn-rajbanshi",
    nameEn: "Rajbanshi / Kamtapuri",
    nameBn: "রাজবংশী / কামতাপুরী (উত্তরবঙ্গ)",
    nativeName: "রাজবংশী / কামতাপুরী",
    country: "India",
    countryBn: "ভারত",
    region: "West Bengal (Cooch Behar, Jalpaiguri, Alipurduar, Siliguri)",
    regionBn: "পশ্চিমবঙ্গ (কোচবিহার, জলপাইগুড়ি, আলিপুরদুয়ার)",
    speechLang: "bn-IN",
    scriptFamily: "Bengali",
    category: "wb_dialect",
    isDialect: true,
    isPopular: true,
    contextBn: {
      scriptInfo:
        "উত্তরবঙ্গের কোচবিহার, জলপাইগুড়ি, আলিপুরদুয়ার ও শিলিগুড়ি অঞ্চলের সমৃদ্ধ লোকভাষা—ভাওয়াইয়া গানের প্রাণ এই রাজবংশী বা কামতাপুরী ভাষা।",
      formality:
        "'আপনে' (আপনি) ও 'তুই/তোমরা' ব্যবহারে স্নেহ ও বিনয় প্রকাশ পায়; অপরিচিতদের 'দাদা/দিদি' বা 'বাউদিয়া' বলে ডাকা হয়।",
      tipsForBengaliSpeakers: [
        "আমি -> 'মুই' বা 'হামি', আমরা -> 'হামরা', তুমি -> 'তুই/তুমরা', তোমরা -> 'তোমরা' ব্যবহৃত হয়।",
        "ক্রিয়াপদে 'করং/করি', 'যাইম/যাম' (যাব), 'খাইচোং' (খেয়েছি), এবং 'কেমন আছেন' -> 'ক্যামন আছেন বাহে?' ('বাহে' অত্যন্ত মিষ্টি আঞ্চলিক সম্বোধন)!"
      ]
    }
  },
  {
    id: "bn-barendri",
    nameEn: "Barendri Bengali (Malda-Dinajpur)",
    nameBn: "বরেন্দ্রী উপভাষা (মালদহ ও দিনাজপুর)",
    nativeName: "বরেন্দ্রী বুলি",
    country: "India",
    countryBn: "ভারত",
    region: "West Bengal (Malda, Uttar & Dakshin Dinajpur)",
    regionBn: "পশ্চিমবঙ্গ (মালদহ, উত্তর ও দক্ষিণ দিনাজপুর)",
    speechLang: "bn-IN",
    scriptFamily: "Bengali",
    category: "wb_dialect",
    isDialect: true,
    contextBn: {
      scriptInfo:
        "প্রাচীন বরেন্দ্রভূমি অর্থাৎ পশ্চিমবঙ্গের মালদহ ও দুই দিনাজপুর জেলার প্রচলিত উপভাষা—গম্ভীরা গানে এই ভাষার ঐতিহ্য জীবন্ত।",
      formality:
        "গুরুজনদের 'আপনে/হুজুর' এবং সমবয়সীদের 'তুই/তোরা' ব্যবহার হয়।",
      tipsForBengaliSpeakers: [
        "মালদহ অঞ্চলে 'আমি' -> 'হামি/মুই', 'আমার' -> 'হামার/মোর', 'কেন' -> 'ক্যানে', 'কোথায়' -> 'কুণ্ঠে/কোঠে' বলা হয়।",
        "শব্দের শেষে 'র' ধ্বনিতে হালকা ঝোঁক থাকে এবং 'হ্যাঁ' বোঝাতে 'হুঁ/অয়' শোনা যায়।"
      ]
    }
  },
  {
    id: "bn-sundarbani",
    nameEn: "Sundarbani Bengali",
    nameBn: "সুন্দরবনী / দক্ষিণ ২৪ পরগনা উপভাষা",
    nativeName: "সুন্দরবনী বুলি",
    country: "India",
    countryBn: "ভারত",
    region: "West Bengal (Sundarbans, South 24 Parganas, Basirhat)",
    regionBn: "পশ্চিমবঙ্গ (সুন্দরবন, দক্ষিণ ২৪ পরগনা)",
    speechLang: "bn-IN",
    scriptFamily: "Bengali",
    category: "wb_dialect",
    isDialect: true,
    contextBn: {
      scriptInfo:
        "সুন্দরবন ও দক্ষিণ ২৪ পরগনার বাদা অঞ্চলের উপভাষা—এতে রাঢ়ী ও বঙ্গালী উভয় উপভাষার দারুণ মিশ্রণ দেখা যায়।",
      formality:
        "মাটি ও নদীর মানুষের এই বুলিতে 'আপনি/তুমি/তুই' সবই আছে, সাথে শ্রদ্ধাশীল 'দাদা/ঠাকুর/মা' সম্বোধন খুব প্রচলিত।",
      tipsForBengaliSpeakers: [
        "বাদা-জঙ্গল, জোয়ার-ভাটা, গাঙ (নদী) ও খেয়া সংক্রান্ত প্রচুর অনন্য স্থানীয় শব্দ এতে রয়েছে।",
        "'যাব না' -> 'যাব নি/যাব নাকো', 'করছিস কেন' -> 'কইরছিস ক্যানে' ধরনের সুর শোনা যায়।"
      ]
    }
  },
  {
    id: "bn-murshidabadi",
    nameEn: "Murshidabadi / Jangipuri Bengali",
    nameBn: "মুর্শিদাবাদী / জঙ্গীপুরী উপভাষা",
    nativeName: "মুর্শিদাবাদী বুলি",
    country: "India",
    countryBn: "ভারত",
    region: "West Bengal (Murshidabad, Lalbagh, Jangipur)",
    regionBn: "পশ্চিমবঙ্গ (মুর্শিদাবাদ)",
    speechLang: "bn-IN",
    scriptFamily: "Bengali",
    category: "wb_dialect",
    isDialect: true,
    contextBn: {
      scriptInfo:
        "রাঢ়ী ও বরেন্দ্রী উপভাষার সংযোগস্থলে গড়ে ওঠা মুর্শিদাবাদ জেলার মিষ্টি ও মার্জিত আঞ্চলিক বুলি।",
      formality:
        "নবাবী ঐতিহ্যের কারণে কথায় 'আদাব/সালাম', 'জ্বি' ও সম্মানসূচক 'আপনি'র ব্যবহার খুব সুন্দর।",
      tipsForBengaliSpeakers: [
        "শব্দের শেষে 'এ' ও 'ও' ধ্বনির টান স্পষ্ট (যেমন: 'করতেছি' -> 'কত্তিছি', 'খাইতেছি' -> 'খাত্তিছি')।",
        "'হামার/আমার', 'লিয়া' (নিয়ে), 'দিয়া' (দিয়ে) শব্দগুলো গ্রামীণ কথাবার্তায় বেশ শোনা যায়।"
      ]
    }
  },
  {
    id: "bn-sadri",
    nameEn: "Sadri / Dooars Tea-Garden Dialect",
    nameBn: "সাদরি (ডুয়ার্স ও তরাই অঞ্চল)",
    nativeName: "सादरी / সাদরি",
    country: "India",
    countryBn: "ভারত",
    region: "West Bengal (Dooars, Terai, Alipurduar, Jalpaiguri)",
    regionBn: "পশ্চিমবঙ্গ (ডুয়ার্স ও তরাই চা-বাগান অঞ্চল)",
    speechLang: "hi-IN",
    scriptFamily: "Bengali / Devanagari",
    category: "wb_dialect",
    isDialect: true,
    contextBn: {
      scriptInfo:
        "উত্তরবঙ্গের ডুয়ার্স ও তরাই অঞ্চলের চা-বাগান ও আদিবাসী সমাজের মধ্যে যোগাযোগের প্রধান সাধারণ ভাষা হলো সাদরি।",
      formality:
        "'রউরে' (আপনি) ও 'তুই/তঁয়' (তুমি); স্থানীয়ভাবে 'দাদা/দিদি/ভইয়া' বলে খুব আন্তরিক সম্ভাষণ করা হয়।",
      tipsForBengaliSpeakers: [
        "বাংলা ও হিন্দির মাঝামাঝি শব্দভাণ্ডার হওয়ায় বাঙালিরা খুব সহজে সাদরি বুঝতে পারেন (যেমন: 'হাম/মই' = আমি, 'কা করত হি?' = কী করছ?)।",
        "ক্রিয়ার শেষে '-অত হি', '-লা' বা '-গেলা' যোগ করে অতীত-বর্তমান বোঝানো হয়।"
      ]
    }
  },

  // ================= CONSTITUTIONAL LANGUAGES OF INDIA (8TH SCHEDULE + SANSKRIT) =================
  {
    id: "sa-in",
    nameEn: "Sanskrit",
    nameBn: "সংস্কৃত",
    nativeName: "संस्कृतम्",
    country: "India",
    countryBn: "ভারত",
    region: "Pan-India (Classical & Spoken)",
    regionBn: "সর্বভারতীয় (ধ্রুপদী ও কথ্য)",
    speechLang: "hi-IN",
    scriptFamily: "Devanagari / Bengali",
    category: "indian_constitutional",
    isPopular: true,
    contextBn: {
      scriptInfo:
        "ভারতের প্রাচীনতম ধ্রুপদী ও সাংবিধানিক ভাষা। ঐতিহ্যগতভাবে দেবনাগরী লিপিতে লেখা হলেও বাংলা লিপিতেও সংস্কৃত পড়া ও চর্চা করা যায়।",
      formality:
        "'ভবান্' (আপনি - পুং) ও 'ভবতী' (আপনি - স্ত্রী) অত্যন্ত মর্যাদাপূর্ণ সম্বোধন; 'ত্বম্' হলো তুমি।",
      tipsForBengaliSpeakers: [
        "বাংলার প্রায় ৬০%-এর বেশি শব্দ (তৎসম ও তদ্ভব শব্দ—যেমন: সূর্য, জল, গৃহ, মিত্র, নমস্কার, ধন্যবাদ) সরাসরি সংস্কৃত থেকে এসেছে!",
        "সংস্কৃতে বাংলা 'অ'-এর উচ্চারণ 'ও' নয়, বরং স্পষ্ট 'অ' (যেমন: 'রামঃ' -> 'রামহ্', 'মম নাম' -> 'মম নাম')।",
        "বাক্যের শব্দক্রম বেশ নমনীয়—বিভক্তি (যেমন: -ম্, -স্য, -এ) দেখে অর্থ বোঝা যায়।"
      ]
    }
  },
  {
    id: "hi-in",
    nameEn: "Hindi",
    nameBn: "হিন্দি",
    nativeName: "हिन्दी",
    country: "India",
    countryBn: "ভারত",
    region: "North & Central India (Delhi / UP)",
    regionBn: "উত্তর ও মধ্য ভারত",
    speechLang: "hi-IN",
    scriptFamily: "Devanagari (দেবনাগরী)",
    category: "indian_constitutional",
    isPopular: true,
    contextBn: {
      scriptInfo:
        "দেবনাগরী লিপিতে লেখা ভারতের অন্যতম সরকারি ভাষা। মাত্রাযুক্ত বর্ণমালা এবং বাংলা লিপির উচ্চারণরীতি প্রায় একই।",
      formality:
        "'আপ' (আপনি), 'তুম' (তুমি) এবং 'তু' (তুই)—একেবারে বাংলার মতোই তিন স্তরের সম্বোধন আছে।",
      tipsForBengaliSpeakers: [
        "বাংলার মতোই ক্রিয়া বাক্যের শেষে বসে, তবে হিন্দিতে কর্তা বা কর্ম অনুযায়ী ক্রিয়ার লিঙ্গভেদ (পুংলিঙ্গ/স্ত্রীলিঙ্গ: 'যাতা হুঁ' বনাম 'যাতি হুঁ') হয়—এটি খেয়াল রাখা জরুরি।",
        "হিন্দির 'ব/ভ' ও 'স/শ' স্পষ্টভাবে আলাদা উচ্চারিত হয়।"
      ]
    }
  },
  {
    id: "as-in",
    nameEn: "Assamese",
    nameBn: "অসমীয়া",
    nativeName: "অসমীয়া",
    country: "India",
    countryBn: "ভারত",
    region: "Assam (Brahmaputra Valley)",
    regionBn: "আসাম",
    speechLang: "as-IN",
    scriptFamily: "Eastern Nagari (অসমীয়া লিপি)",
    category: "indian_constitutional",
    isPopular: true,
    contextBn: {
      scriptInfo:
        "অসমীয়া বর্ণমালা বাংলা বর্ণমালার প্রায় হুবহু সমগোত্রীয়—শুধু 'র' (ৰ) এবং 'ওয়' (ৱ) এই দুটি বর্ণের রূপ আলাদা।",
      formality:
        "অসমীয়ায় 'আপুনি' (সম্মানজনক), 'তুমি' (বন্ধুত্বপূর্ণ) এবং 'তই' (অতি ঘনিষ্ঠ)—ব্যবহারের নিয়ম বাংলার সাথে দারুণ মেলে।",
      tipsForBengaliSpeakers: [
        "অসমীয়ায় 'স, শ, ষ' বর্ণগুলোর উচ্চারণ বাংলার মতো 'শ' নয়, বরং কোমল কণ্ঠ্য 'হ/খ'-এর মতো (যেমন 'অসম' -> 'অহম')।",
        "প্রায় ৬০–৭০% মূল শব্দ বাংলা শব্দের সাথে মিল থাকায় বাঙালিরা খুব দ্রুত অসমীয়া বলতে পারেন।"
      ]
    }
  },
  {
    id: "or-in",
    nameEn: "Odia",
    nameBn: "ওড়িয়া",
    nativeName: "ଓଡ଼ିଆ",
    country: "India",
    countryBn: "ভারত",
    region: "Odisha (Bhubaneswar / Cuttack / Puri)",
    regionBn: "ওড়িশা",
    speechLang: "or-IN",
    scriptFamily: "Odia (ওড়িয়া লিপি)",
    category: "indian_constitutional",
    contextBn: {
      scriptInfo:
        "ওড়িয়া লিপির বর্ণগুলো গোলাকৃতি ছাঁদের; তবে ধ্বনিতত্ত্ব ও ব্যাকরণে বাংলার সাথে অত্যন্ত ঘনিষ্ঠ মিল রয়েছে।",
      formality:
        "'আপণ' (আপনি), 'তুমে' (তুমি) এবং 'তু' (তুই)—ঠিক বাংলার মতোই সম্মান ও ঘনিষ্ঠতার স্তর আছে।",
      tipsForBengaliSpeakers: [
        "শব্দের শেষে ওড়িয়ায় 'অ'-কার স্পষ্ট উচ্চারিত হয় (যেমন: 'ভালো' -> 'ভল', 'কথা' -> 'কথা')।",
        "'মু' (আমি), 'তমে' (তুমি), 'কণ' (কী)—এই কয়েকটি মূল শব্দ শিখলেই বাংলা-ওড়িয়া সেতু তৈরি হয়ে যায়!"
      ]
    }
  },
  {
    id: "ta-in",
    nameEn: "Tamil",
    nameBn: "তামিল",
    nativeName: "தமிழ்",
    country: "India",
    countryBn: "ভারত",
    region: "Tamil Nadu (Chennai / Madurai)",
    regionBn: "তামিলনাড়ু",
    speechLang: "ta-IN",
    scriptFamily: "Tamil (তামিল লিপি)",
    category: "indian_constitutional",
    isPopular: true,
    contextBn: {
      scriptInfo:
        "বিশ্বের অন্যতম প্রাচীন জীবন্ত ধ্রুপদী ভাষা তামিল, যার নিজস্ব সুরেলা বর্ণমালা রয়েছে।",
      formality:
        "'নীঙ্গল্' (আপনি) এবং 'নী' (তুমি); সম্মান জানাতে শব্দের বা নামের শেষে '-ঙ্গা' (-nga) যোগ করা খুব স্বাভাবিক (যেমন: বণক্কম্, নন্দ্রি-ঙ্গা)।",
      tipsForBengaliSpeakers: [
        "বাংলার মতোই তামিলেও ক্রিয়া বাক্যের একদম শেষে বসে।",
        "অনেক সংস্কৃত ও প্রাত্যহিক ধারণা থাকলেও তামিলের নিজস্ব ধ্বনি 'ঝ/ড়' (ழ - যেমন তামিল শব্দের শেষে 'ঝ'-র মতো জিভ উল্টে উচ্চারণ) চর্চা করলে দারুণ শোনায়।"
      ]
    }
  },
  {
    id: "te-in",
    nameEn: "Telugu",
    nameBn: "তেলুগু",
    nativeName: "తెలుగు",
    country: "India",
    countryBn: "ভারত",
    region: "Andhra Pradesh & Telangana (Hyderabad)",
    regionBn: "অন্ধ্রপ্রদেশ ও তেলেঙ্গানা",
    speechLang: "te-IN",
    scriptFamily: "Telugu (তেলুগু লিপি)",
    category: "indian_constitutional",
    contextBn: {
      scriptInfo:
        "স্বরান্ত শব্দের প্রাচুর্যের কারণে তেলুগুকে 'প্রাচ্যের ইতালিয়ান' বলা হয়; এর প্রায় সব শব্দই স্বরধ্বনি দিয়ে শেষ হয়।",
      formality:
        "'মীরু' (আপনি) এবং 'নুভ্বু' (তুমি); যেকোনো কথায় '-অন্ডি' (-andi) বা '-গারু' (-garu) যোগ করলে খুব সুন্দর সম্মান প্রকাশ পায়।",
      tipsForBengaliSpeakers: [
        "তেলুগুতে প্রচুর সংস্কৃত শব্দ ব্যবহৃত হয়, তাই বাংলাভাষীদের কাছে অনেক শব্দ পরিচিত লাগবে।",
        "শব্দের শেষে 'উ' বা 'ই' ধ্বনি বজায় রেখে বললে তেলুগু উচ্চারণ খুব মধুর ও নির্ভুল হয়।"
      ]
    }
  },
  {
    id: "kn-in",
    nameEn: "Kannada",
    nameBn: "কন্নড়",
    nativeName: "ಕನ್ನಡ",
    country: "India",
    countryBn: "ভারত",
    region: "Karnataka (Bengaluru / Mysuru)",
    regionBn: "কর্ণাটক (বেঙ্গালুরু)",
    speechLang: "kn-IN",
    scriptFamily: "Kannada (কন্নড় লিপি)",
    category: "indian_constitutional",
    contextBn: {
      scriptInfo:
        "কর্ণাটকের সরকারি ভাষা এবং প্রাচীন সাহিত্যসমৃদ্ধ ভাষা কন্নড়। বেঙ্গালুরুতে বসবাস বা কাজের জন্য এটি অত্যন্ত উপযোগী।",
      formality:
        "'নীভু' (আপনি) এবং 'নীনু' (তুমি); দৈনন্দিন কথায় 'নমস্কারা' ও 'ধন্যবাদগলু' খুবই প্রচলিত।",
      tipsForBengaliSpeakers: [
        "'স্লোলি বলুন' বা 'একটু' বোঝাতে 'স্বল্পা' (Swalpa)—এই একটি শব্দ বেঙ্গালুরুতে প্রতিদিন কাজে লাগে!",
        "'গত্তিলা' (জানি না) এবং 'হৌদু' (হ্যাঁ)—কথাবার্তায় দ্রুত আত্মবিশ্বাস আনে।"
      ]
    }
  },
  {
    id: "ml-in",
    nameEn: "Malayalam",
    nameBn: "মালয়ালম",
    nativeName: "മലയാളം",
    country: "India",
    countryBn: "ভারত",
    region: "Kerala (Kochi / Thiruvananthapuram)",
    regionBn: "কেরালা",
    speechLang: "ml-IN",
    scriptFamily: "Malayalam (মালয়ালম লিপি)",
    category: "indian_constitutional",
    contextBn: {
      scriptInfo:
        "কেরালার প্রধান ভাষা মালয়ালম; এর লিপি ও ছন্দ বেশ কোমল এবং শব্দভাণ্ডারে দ্রাবিড় ও সংস্কৃতের সুন্দর মিশেল আছে।",
      formality:
        "'নিঙ্গল্' (আপনি) এবং 'নী' (তুমি); 'চেতন' (দাদা) ও 'চেচি' (দিদি) বলে সম্বোধন করা কেরালার খুব মিষ্টি রীতি।",
      tipsForBengaliSpeakers: [
        "মালয়ালমে বহু সংস্কৃত শব্দ হুবহু বা সামান্য বদলে ব্যবহৃত হয় (যেমন: 'নমস্কারম্', 'সুখমাণো?')।",
        "'এনদে পেরু...' (আমার নাম...) দিয়ে সহজেই কথা শুরু করা যায়।"
      ]
    }
  },
  {
    id: "mr-in",
    nameEn: "Marathi",
    nameBn: "মারাঠি",
    nativeName: "मराठी",
    country: "India",
    countryBn: "ভারত",
    region: "Maharashtra (Mumbai / Pune)",
    regionBn: "মহারাষ্ট্র (মুম্বাই ও পুনে)",
    speechLang: "mr-IN",
    scriptFamily: "Devanagari (দেবনাগরী)",
    category: "indian_constitutional",
    contextBn: {
      scriptInfo:
        "মারাঠি দেবনাগরী লিপিতে লেখা হয়, তবে এর কিছু নিজস্ব ধ্বনি যেমন মূর্ধন্য 'ল' (ळ) রয়েছে।",
      formality:
        "'তুম্‌হি' (আপনি/তোমরা) এবং 'তু' (তুমি); বড়দের 'কাকা/মাওশি/তাই/দাদা' বলে সম্বোধন করা হয়।",
      tipsForBengaliSpeakers: [
        "মারাঠিতে 'হ্যাঁ' মানে 'হো', 'না' মানে 'নাহি', এবং 'কীভাবে' মানে 'কসে'।",
        "বাংলার মতোই মারাঠির 'আহে' (আছে) এবং 'হোতে' (ছিল) ক্রিয়ারূপ খুব চেনা লাগবে।"
      ]
    }
  },
  {
    id: "gu-in",
    nameEn: "Gujarati",
    nameBn: "গুজরাটি",
    nativeName: "ગુજરાતી",
    country: "India",
    countryBn: "ভারত",
    region: "Gujarat (Ahmedabad / Surat)",
    regionBn: "গুজরাট",
    speechLang: "gu-IN",
    scriptFamily: "Gujarati (মাত্রাবিহীন লিপি)",
    category: "indian_constitutional",
    contextBn: {
      scriptInfo:
        "গুজরাটি লিপি দেখতে দেবনাগরীর মতোই, তবে বর্ণের ওপরে মাত্রা (শিরোরেখা) থাকে না।",
      formality:
        "'তমে' (আপনি/তোমরা) ও 'তু' (তুমি); কথায় সম্মান জানাতে 'ভাই', 'বেন' এবং 'জি' যোগ হয় (যেমন: 'কেম ছো? — মজামা!')।",
      tipsForBengaliSpeakers: [
        "'ছো' বা 'ছে' (আছে/হয়) ক্রিয়ার ব্যবহার বাংলার 'আছো/আছে'-এর খুব কাছাকাছি।",
        "ব্যবসায়িক ও আন্তরিক সংলাপে গুজরাটি অত্যন্ত সহজবোধ্য ও প্রাণবন্ত।"
      ]
    }
  },
  {
    id: "pa-in",
    nameEn: "Punjabi",
    nameBn: "পাঞ্জাবি",
    nativeName: "ਪੰਜਾਬੀ",
    country: "India",
    countryBn: "ভারত",
    region: "Punjab (Amritsar / Chandigarh)",
    regionBn: "পাঞ্জাব",
    speechLang: "pa-IN",
    scriptFamily: "Gurmukhi (গুরুমুখী)",
    category: "indian_constitutional",
    contextBn: {
      scriptInfo:
        "ভারতে পাঞ্জাবি 'গুরুমুখী' লিপিতে লেখা হয়, যা ধ্বনিভিত্তিক ও অত্যন্ত সুশৃঙ্খল একটি বর্ণমালা।",
      formality:
        "'তুসিঁ' (আপনি) ও 'তু' (তুমি); ভদ্র সম্ভাষণে 'সত শ্রী অকাল জি' এবং শেষে 'জি' যোগ করা হয়।",
      tipsForBengaliSpeakers: [
        "পাঞ্জাবি একটি টোনাল (স্বর-সুরযুক্ত) ভাষা—গলার ওঠানামা অর্থকে প্রাণবন্ত করে (যেমন: 'কী হাল হে?' / 'বধিয়া জি')।",
        "'হাঁ জি' (হ্যাঁ), 'নহীঁ জি' (না), 'শুক্রিয়া/ধন্যবাদ' দিয়ে সহজেই কথাবার্তা শুরু করা যায়।"
      ]
    }
  },
  {
    id: "ur-in",
    nameEn: "Urdu",
    nameBn: "উর্দু",
    nativeName: "اردو",
    country: "India",
    countryBn: "ভারত",
    region: "Delhi / Lucknow / Hyderabad",
    regionBn: "দিল্লি, লখনউ ও হায়দরাবাদ",
    speechLang: "ur-IN",
    scriptFamily: "Perso-Arabic (নাস্তালিক)",
    category: "indian_constitutional",
    contextBn: {
      scriptInfo:
        "উর্দু ডান থেকে বামে নাস্তালিক শৈলীতে লেখা হয়, তবে কথ্য উর্দু এবং হিন্দির মৌলিক ব্যাকরণ প্রায় অভিন্ন।",
      formality:
        "'আদাব', 'আপ', 'তশরিফ রাখিয়ে', 'মেহেরবানি'—অত্যন্ত মিষ্টি ও মার্জিত শিষ্টাচার উর্দুর প্রাণ।",
      tipsForBengaliSpeakers: [
        "বাংলায় প্রচলিত বহু ফার্সি-আরবি শব্দ (যেমন: দোস্ত, খোশ, ওয়াক্ত, জরুরি, মেহমান) উর্দুতে হুবহু ব্যবহৃত হয়!",
        "'ক', 'খ', 'গ', 'জ', 'ফ' ধ্বনির সুস্পষ্ট উচ্চারণ উর্দুকে ভীষণ শ্রুতিমধুর করে তোলে।"
      ]
    }
  },
  {
    id: "ne-in",
    nameEn: "Nepali",
    nameBn: "নেপালি",
    nativeName: "नेपाली",
    country: "India",
    countryBn: "ভারত",
    region: "Darjeeling, Kalimpong & Sikkim",
    regionBn: "দার্জিলিং, কালিম্পং ও সিকিম",
    speechLang: "ne-NP",
    scriptFamily: "Devanagari (দেবনাগরী)",
    category: "indian_constitutional",
    contextBn: {
      scriptInfo:
        "দেবনাগরী লিপিতে লেখা ভারতের সাংবিধানিক ভাষা—পশ্চিমবঙ্গের দার্জিলিং ও কালিম্পং এবং সিকিমে বহুল ব্যবহৃত।",
      formality:
        "'তপাইঁ' (আপনি), 'তিমি' (তুমি) এবং 'তঁ' (তুই); পাহাড়ি সংস্কৃতিতে 'নমস্তে', 'দাজু' (দাদা) ও 'দিদি' খুব প্রচলিত।",
      tipsForBengaliSpeakers: [
        "বাংলা 'ছ' ও 'আছে'-এর মতোই নেপালিতে ক্রিয়ার শেষে 'ছ / ছু / ছন্' বসে (যেমন: 'ম ঠিক ছু' = আমি ভালো আছি)।",
        "'কতি' (কত), 'কহাঁ' (কোথায়), 'ধন্যবাদ'—দার্জিলিং ভ্রমণে এগুলো সাথে সাথে কাজে আসে।"
      ]
    }
  },
  {
    id: "mni-in",
    nameEn: "Manipuri (Meitei)",
    nameBn: "মণিপুরী (মৈতৈ)",
    nativeName: "ꯃꯩꯇꯩꯂꯣꯟ / মণিপুরী",
    country: "India",
    countryBn: "ভারত",
    region: "Manipur & Barak Valley",
    regionBn: "মণিপুর",
    speechLang: "bn-IN",
    scriptFamily: "Meitei Mayek / Bengali",
    category: "indian_constitutional",
    contextBn: {
      scriptInfo:
        "মণিপুরী ঐতিহ্যবাহী 'মৈতৈ মায়েক' লিপিতে এবং অনেক সময় বাংলা লিপিতেও লেখা হয়ে থাকে।",
      formality:
        "'অদোম' (আপনি) ও 'নং' (তুমি); বয়োজ্যেষ্ঠদের প্রতি কথাবার্তায় অত্যন্ত বিনয়ী সুর ব্যবহার করা হয়।",
      tipsForBengaliSpeakers: [
        "বাংলা লিপির সাথে পরিচিত থাকায় বাঙালিরা বাংলা হরফে মণিপুরী উচ্চারণ খুব দ্রুত রপ্ত করতে পারেন।",
        "'খুরুমজরি' (নমস্কার), 'নুংঙাইরিবা?' (কেমন আছেন?) দিয়ে মণিপুরী কথা শুরু করুন।"
      ]
    }
  },
  {
    id: "sat-in",
    nameEn: "Santali",
    nameBn: "সাঁওতালি",
    nativeName: "ᱥᱟᱱᱛᱟᱲᱤ",
    country: "India",
    countryBn: "ভারত",
    region: "Jharkhand, West Bengal (Jhargram/Birbhum) & Odisha",
    regionBn: "পশ্চিমবঙ্গ (জঙ্গলমহল) ও ঝাড়খণ্ড",
    speechLang: "hi-IN",
    scriptFamily: "Ol Chiki (অল চিকি)",
    category: "indian_constitutional",
    contextBn: {
      scriptInfo:
        "সাঁওতালি লেখা হয় পণ্ডিত রঘুনাথ মুর্মু উদ্ভাবিত অনন্য 'অল চিকি' (Ol Chiki) লিপিতে, এবং এটি ভারতের সাংবিধানিক অস্ট্রো-এশিয়াটিক ভাষা।",
      formality:
        "সাঁওতালি সমাজে পারস্পরিক শ্রদ্ধা খুব গভীর; 'জোহার' বলে উভয় হাত জোড় করে সম্মান জানানো হয়।",
      tipsForBengaliSpeakers: [
        "'জোহার' (নমস্কার), 'চেৎ লেকা মেনাঃমেয়া?' (কেমন আছেন?), 'নাপায় গিয়া' (ভালো আছি)—এই বাক্যগুলো দিয়ে শুরু করুন।",
        "পশ্চিমবঙ্গের বাঁকুড়া, পুরুলিয়া, বীরভূম ও ঝাড়গ্রামে এই ভাষা জানা থাকলে মানুষের সাথে গভীর আত্মীয়তা গড়ে ওঠে।"
      ]
    }
  },
  {
    id: "brx-in",
    nameEn: "Bodo",
    nameBn: "বড়ো",
    nativeName: "बर' / बड़ो",
    country: "India",
    countryBn: "ভারত",
    region: "Assam (Bodoland) & North Bengal",
    regionBn: "আসাম (বোড়োল্যান্ড) ও উত্তরবঙ্গ",
    speechLang: "hi-IN",
    scriptFamily: "Devanagari (দেবনাগরী)",
    category: "indian_constitutional",
    contextBn: {
      scriptInfo:
        "বড়ো ভারতের সংবিধান স্বীকৃত তিব্বতি-বর্মী ভাষা এবং বর্তমানে দেবনাগরী লিপিতে লেখা হয়।",
      formality:
        "'খুলুমবাই' (নমস্কার/সম্বোধন) ও 'নংথাং' (আপনি) দিয়ে সম্মান প্রদর্শন করা হয়।",
      tipsForBengaliSpeakers: [
        "বড়ো একটি টোনাল ভাষা, তবে প্রাথমিক দৈনন্দিন বাক্যগুলো খুব সংক্ষিপ্ত ও ছন্দময়।",
        "'আং' (আমি) এবং 'নং' (তুমি)—এই দুটি সর্বনাম মনে রাখলে দ্রুত বাক্য তৈরি করা যায়।"
      ]
    }
  },
  {
    id: "mai-in",
    nameEn: "Maithili",
    nameBn: "মৈথিলী",
    nativeName: "मैथिली",
    country: "India",
    countryBn: "ভারত",
    region: "Mithila (North Bihar)",
    regionBn: "মিথিলা (উত্তর বিহার)",
    speechLang: "hi-IN",
    scriptFamily: "Devanagari / Tirhuta",
    category: "indian_constitutional",
    contextBn: {
      scriptInfo:
        "মৈথিলীর আদি লিপি 'মিথিলাক্ষর' বা তিরহুতা বাংলার বর্ণমালার সাথে প্রায় ৮৫% মিল রাখে! বর্তমানে এটি দেবনাগরীতেও লেখা হয়।",
      formality:
        "'অহাঁ' (আপনি) এবং 'তুঁ' (তুমি)—মৈথিলী অত্যন্ত মিষ্টি ও মার্জিত ভাষা হিসেবে পরিচিত।",
      tipsForBengaliSpeakers: [
        "কবি বিদ্যাপতির ভাষার সাথে মৈথিলীর গভীর যোগ রয়েছে; বাংলার প্রাচীন পদাবলি ও শব্দভাণ্ডারের সাথে অনেক মিল পাবেন।",
        "'প্রণাম' বা 'গোর লাগই ছী' এবং 'কেহন ছী?'—ধ্বনির সুর বাংলার খুব কাছাকাছি।"
      ]
    }
  },
  {
    id: "kok-in",
    nameEn: "Konkani",
    nameBn: "কোঙ্কণী",
    nativeName: "कोंकणी",
    country: "India",
    countryBn: "ভারত",
    region: "Goa & Coastal Karnataka/Maharashtra",
    regionBn: "গোয়া ও কোঙ্কণ উপকূল",
    speechLang: "hi-IN",
    scriptFamily: "Devanagari / Latin",
    category: "indian_constitutional",
    contextBn: {
      scriptInfo:
        "গোয়ায় দেবনাগরী ও রোমান উভয় লিপিতেই কোঙ্কণী লেখা হয়; এটি মারাঠি ও পর্তুগিজ প্রভাবযুক্ত মিষ্টি ইন্দো-আর্য ভাষা।",
      formality:
        "'তুমি' (সম্মানার্থে) এবং 'তু' (তুমি); 'দেব বরেঁ করুঁ' (ঈশ্বর আপনার মঙ্গল করুন) জনপ্রিয় অভিবাদন।",
      tipsForBengaliSpeakers: [
        "'কশে আছা?' (কেমন আছেন?) ও 'বরে আছা' (ভালো আছি)—গোয়া ভ্রমণে স্থানীয়দের মন জয় করার সেরা চাবিকাঠি।",
        "অনেক শব্দে অনুনাসিক স্বর থাকায় বাঙালিরা সহজেই সঠিক উচ্চারণ ধরতে পারেন।"
      ]
    }
  },
  {
    id: "ks-in",
    nameEn: "Kashmiri",
    nameBn: "কাশ্মীরি (কৌসুর)",
    nativeName: "कॉशुर / کٲشُر",
    country: "India",
    countryBn: "ভারত",
    region: "Jammu & Kashmir (Srinagar / Valley)",
    regionBn: "কাশ্মীর উপত্যকা",
    speechLang: "ur-IN",
    scriptFamily: "Perso-Arabic / Devanagari",
    category: "indian_constitutional",
    contextBn: {
      scriptInfo:
        "কাশ্মীরের নিজস্ব দার্দিক ভাষা 'কৌসুর' বা কাশ্মীরি; এটি ফারসি-আরবি ও দেবনাগরী উভয় লিপিতেই লেখা হয়।",
      formality:
        "'আসসালামু আলাইকুম / নমস্কার', 'তোহ্' (আপনি) এবং 'ৎস' (তুমি) সম্মান ও আন্তরিকতায় ব্যবহৃত হয়।",
      tipsForBengaliSpeakers: [
        "কাশ্মীরিতে বাক্যের দ্বিতীয় স্থানে সর্বদা ক্রিয়া বসে (V2 order), তবে ছোট প্রশ্নোত্তর মুখস্থ করলে কথা বলা খুব সহজ।",
        "'ওয়ারাই ছ্যুখা?' (কেমন আছেন?) ও 'শুকরিয়া' দিয়ে সহজেই কাশ্মীরি বন্ধুদের সাথে কথা বলা যায়।"
      ]
    }
  },
  {
    id: "doi-in",
    nameEn: "Dogri",
    nameBn: "ডোগরি",
    nativeName: "डोगरी",
    country: "India",
    countryBn: "ভারত",
    region: "Jammu Region (J&K & Himachal)",
    regionBn: "জম্মু অঞ্চল",
    speechLang: "hi-IN",
    scriptFamily: "Devanagari / Takri",
    category: "indian_constitutional",
    contextBn: {
      scriptInfo:
        "জম্মু ও হিমাচলের পাহাড়ি অঞ্চলের সংবিধান স্বীকৃত ভাষা ডোগরি, যা বর্তমানে দেবনাগরী লিপিতে লেখা হয়।",
      formality:
        "'তুস' (আপনি) ও 'তু' (তুমি); 'জয় দেবা' বা 'নমস্তে জি' বলে সম্ভাষণ করা হয়।",
      tipsForBengaliSpeakers: [
        "ডোগরি ভাষার সুর ও শব্দভান্ডার পাঞ্জাবি ও হিন্দির কাছাকাছি হওয়ায় পূর্বের শেখা শব্দগুলো কাজে দেয়।",
        "'কে হ্যাল এ?' (কেমন আছেন?) ও 'মিঠা' মিষ্টতা প্রকাশে বেশ প্রচলিত।"
      ]
    }
  },
  {
    id: "sd-in",
    nameEn: "Sindhi",
    nameBn: "সিন্ধি",
    nativeName: "सिन्धी / سنڌي",
    country: "India",
    countryBn: "ভারত",
    region: "Gujarat, Maharashtra & Rajasthan",
    regionBn: "ভারত (গুজরাট ও মহারাষ্ট্র)",
    speechLang: "hi-IN",
    scriptFamily: "Devanagari / Arabic",
    category: "indian_constitutional",
    contextBn: {
      scriptInfo:
        "সিন্ধি ভারতের সাংবিধানিক ভাষা; ভারতে দেবনাগরী ও সিন্ধি-আরবি উভয় লিপিতেই এটি চর্চিত হয়।",
      formality:
        "'ঝুলেলাল' ও 'তঁহ' (আপনি); বাণিজ্যিক ও সামাজিক ক্ষেত্রে অত্যন্ত উষ্ণ আতিথেয়তার ভাষা।",
      tipsForBengaliSpeakers: [
        "সিন্ধিতে শব্দের শেষে স্বরধ্বনি (যেমন '-ও', '-উ') খুব স্পষ্ট থাকে।",
        "'কিঁয় আহিও?' (কেমন আছেন?) এবং 'মেহেরবানি' দিয়ে সহজেই সংলাপ শুরু করা যায়।"
      ]
    }
  },

  // ================= OTHER MAJOR INDIAN REGIONAL DIALECTS =================
  {
    id: "bho-in",
    nameEn: "Bhojpuri",
    nameBn: "ভোজপুরি",
    nativeName: "भोजपुरी",
    country: "India",
    countryBn: "ভারত",
    region: "Bihar & Eastern UP",
    regionBn: "বিহার ও পূর্ব উত্তরপ্রদেশ",
    speechLang: "hi-IN",
    scriptFamily: "Devanagari (দেবনাগরী)",
    category: "world",
    isDialect: true,
    contextBn: {
      scriptInfo:
        "আধুনিক ভোজপুরি দেবনাগরী (হিন্দি) লিপিতে লেখা হয়, যদিও ঐতিহাসিকভাবে কাইথি লিপি ব্যবহৃত হতো।",
      formality:
        "'রউয়া' (আপনি), 'তু' (তুমি)—ভোজপুরিতে সম্মান জানাতে 'রউয়া' বললে লোকজন খুব খুশি হয়।",
      tipsForBengaliSpeakers: [
        "বাংলার মতোই ভোজপুরিতেও ক্রিয়ার শেষে '-বা / -বানি' (আছি/হচ্ছে) বসে।",
        "শব্দের শেষে অনেক সময় 'আ' বা 'ওয়া' যোগ হয় আদর বা নির্দিষ্টতা বোঝাতে।"
      ]
    }
  },
  {
    id: "raj-in",
    nameEn: "Rajasthani (Marwari)",
    nameBn: "রাজস্থানী (মারওয়াড়ি)",
    nativeName: "राजस्थानी / मारवाड़ी",
    country: "India",
    countryBn: "ভারত",
    region: "Rajasthan",
    regionBn: "রাজস্থান",
    speechLang: "hi-IN",
    scriptFamily: "Devanagari",
    category: "world",
    isDialect: true,
    contextBn: {
      scriptInfo:
        "রাজস্থানী ও মারওয়াড়ি বর্তমানে দেবনাগরী লিপিতে লেখা হয়।",
      formality:
        "রাজস্থানী সংস্কৃতিতে অতিথি আপ্যায়নে 'খম্মা ঘণি' ও সম্মানসূচক 'থে' (আপনি) অত্যন্ত মর্যাদাপূর্ণ সম্বোধন।",
      tipsForBengaliSpeakers: [
        "প্রমিত হিন্দির 'হ্যায়' (আছে) এখানে 'ছৈ' বা 'হৈ' এবং 'আমি' মানে 'ম্হাঁ'।",
        "'শ/স' অনেক জায়গায় 'হ'-এর মতো উচ্চারিত হয় (যেমন: সড়ক -> হড়ক)।"
      ]
    }
  }
];
