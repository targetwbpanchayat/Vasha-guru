import { DailyLesson } from "../types";

export const PRESET_LESSONS: Record<string, DailyLesson> = {
  "ja-standard_1": {
    day: 1,
    languageId: "ja-standard",
    titleBn: "প্রথম সম্ভাষণ ও পরিচয়",
    subtitleBn: "হ্যালো, ধন্যবাদ, দুঃখিত এবং নিজের নাম বলা",
    phaseWeek: 1,
    grammarSpotlightBn:
      "জাপানিতে নিজের নাম বলতে 'ওয়াতাশি ওয়া [নাম] দেস্' (私は〜です) ব্যবহার হয়। 'ওয়া' হলো বিষয় চিহ্ন এবং বাক্যের শেষে 'দেস্' (desu) ভদ্রতা প্রকাশ করে।",
    phrases: [
      {
        id: "ja-1-1",
        targetScript: "おはようございます",
        transliteration: "Ohayō gozaimasu",
        bengaliPhonetic: "ওহাইয়ো গোজাইমাস্",
        bengaliMeaning: "সুপ্রভাত (ভদ্র সম্বোধন)",
        usageNoteBn: "সকাল ১০–১১টা পর্যন্ত বড় বা সহকর্মীদের বলবেন; বন্ধুদের শুধু 'ওহাইয়ো' বলা যায়।"
      },
      {
        id: "ja-1-2",
        targetScript: "こんにちは",
        transliteration: "Konnichiwa",
        bengaliPhonetic: "কোন্‌নিচিওয়া",
        bengaliMeaning: "হ্যালো / শুভ দুপুর",
        usageNoteBn: "দিনের বেলা যেকোনো সময় সাধারণ অভিবাদনের জন্য ব্যবহৃত হয়।"
      },
      {
        id: "ja-1-3",
        targetScript: "ありがとうございます",
        transliteration: "Arigatō gozaimasu",
        bengaliPhonetic: "আরিগাতো গোজাইমাস্",
        bengaliMeaning: "অনেক ধন্যবাদ",
        usageNoteBn: "দোকানে, অফিসে বা অচেনা মানুষের কাছে পুরোটা বলাই ভদ্রতা।"
      },
      {
        id: "ja-1-4",
        targetScript: "わたしは [নাম] です",
        transliteration: "Watashi wa [Name] desu",
        bengaliPhonetic: "ওয়াতাশি ওয়া [নাম] দেস্",
        bengaliMeaning: "আমি [নাম]",
        usageNoteBn: "'দেস্' শব্দটির শেষের 'উ' ধ্বনিটি প্রায় অনুচ্চারিত থাকে।"
      }
    ],
    speakingDrills: [
      {
        id: "ja-d1-1",
        instructionBn: "আয়নার সামনে দাঁড়িয়ে ভদ্রভাবে সকালের অভিবাদন বলুন (৩ বার)",
        targetPhrase: "おはようございます",
        phoneticBn: "ওহাইয়ো গোজাইমাস্"
      },
      {
        id: "ja-d1-2",
        instructionBn: "আপনার নিজের নাম বসিয়ে বাক্যটি স্পষ্টভাবে উচ্চারণ করুন",
        targetPhrase: "わたしは ラフィ です",
        phoneticBn: "ওয়াতাশি ওয়া রাফি দেস্"
      },
      {
        id: "ja-d1-3",
        instructionBn: "কৃতজ্ঞতা প্রকাশের বাক্যটি স্বাভাবিক গতিতে বলুন",
        targetPhrase: "ありがとうございます",
        phoneticBn: "আরিগাতো গোজাইমাস্"
      }
    ],
    exercise: {
      promptBn: "নিচের জাপানি বাক্যটির শূন্যস্থানে ভদ্রভাবে কথা শেষ করার সঠিক শব্দ কোনটি?",
      questionTarget: "わたしは アリフ ____。",
      questionPhoneticBn: "ওয়াতাশি ওয়া আরিফ ____।",
      options: [
        { target: "です", phoneticBn: "দেস্", meaningBn: "হই / ভদ্র সমাপ্তি" },
        { target: "こんにちは", phoneticBn: "কোন্‌নিচিওয়া", meaningBn: "হ্যালো" },
        { target: "おはよう", phoneticBn: "ওহাইয়ো", meaningBn: "সুপ্রভাত" }
      ],
      correctIndex: 0,
      explanationBn:
        "জাপানিতে পরিচয় বা বক্তব্য ভদ্রভাবে শেষ করতে বাক্যের শেষে 'です' (দেস্) বসে।"
    },
    realLifeChallengeBn:
      "আজ বাসায় বা বন্ধুদের সামনে কমপক্ষে ৩ বার পানি বা কিছু নেওয়ার সময় 'আরিগাতো গোজাইমাস্' বলুন!"
  },
  "bn-syl_1": {
    day: 1,
    languageId: "bn-syl",
    titleBn: "প্রথম সম্ভাষণ ও পরিচয়",
    subtitleBn: "হ্যালো, কেমন আছেন, ধন্যবাদ এবং নিজের পরিচয়",
    phaseWeek: 1,
    grammarSpotlightBn:
      "সিলেটি আঞ্চলিক ভাষায় প্রমিত বাংলার 'স/শ' প্রায়ই 'হ' হয় এবং 'প/ফ' উচ্চারিত হয় 'F'-এর মতো। আন্তরিকতা বোঝাতে সুরের ওঠানামা খুব গুরুত্বপূর্ণ।",
    phrases: [
      {
        id: "syl-1-1",
        targetScript: "আসসালামু আলাইকুম, ভালা আছইন নি?",
        transliteration: "Assalamu Alaikum, bhala asoin ni?",
        bengaliPhonetic: "আসসালামু আলাইকুম, ভালা আছইন নি?",
        bengaliMeaning: "কেমন আছেন? (সম্মানজনক)",
        usageNoteBn: "বাক্যের শেষে 'নি' যোগ করলে সিলেটিতে স্বতঃস্ফূর্ত প্রশ্ন তৈরি হয়।"
      },
      {
        id: "syl-1-2",
        targetScript: "জি অয়, আমি ভালা আছি। আফনে কিলান আছইন?",
        transliteration: "Ji oy, ami bhala asi. Afne kilan asoin?",
        bengaliPhonetic: "জি অয়, আমি ভালা আছি। আফনে কিলান আছইন?",
        bengaliMeaning: "জি হ্যাঁ, আমি ভালো আছি। আপনি কেমন আছেন?",
        usageNoteBn: "'অয়' মানে হ্যাঁ, আর 'কিলান' মানে কেমন।"
      },
      {
        id: "syl-1-3",
        targetScript: "আফনার বাড়ি কই?",
        transliteration: "Afnar bari koi?",
        bengaliPhonetic: "আফনার বাড়ি কই?",
        bengaliMeaning: "আপনার বাড়ি কোথায়?",
        usageNoteBn: "সিলেটি আড্ডায় পরিচয়ের শুরুতেই একে অপরের গ্রামের বাড়ি জিজ্ঞাসা করা রীতি।"
      },
      {
        id: "syl-1-4",
        targetScript: "অনেক ভালা লাগলো মাতাইয়া।",
        transliteration: "Onek bhala laglo mataiya.",
        bengaliPhonetic: "অনেক ভালা লাগলো মাতাইয়া।",
        bengaliMeaning: "কথা বলে খুব ভালো লাগল।",
        usageNoteBn: "সিলেটিতে কথা বলাকে 'মাত/মাতা' বলা হয় (যেমন: মাতাইয়া = কথা বলে)।"
      }
    ],
    speakingDrills: [
      {
        id: "syl-d1-1",
        instructionBn: "সিলেটি টানে আন্তরিকভাবে কুশল জিজ্ঞাসা করুন (৩ বার)",
        targetPhrase: "ভালা আছইন নি?",
        phoneticBn: "ভালা আছইন নি?"
      },
      {
        id: "syl-d1-2",
        instructionBn: "'আপনি কেমন আছেন' সিলেটি উচ্চারণে বলুন ('আফনে' তে ফ-টা F-এর মতো)",
        targetPhrase: "আফনে কিলান আছইন?",
        phoneticBn: "আফনে কিলান আছইন?"
      },
      {
        id: "syl-d1-3",
        instructionBn: "কথোপকথন শেষে বিদায়ী আন্তরিক বাক্যটি বলুন",
        targetPhrase: "অনেক ভালা লাগলো মাতাইয়া।",
        phoneticBn: "অনেক ভালা লাগলো মাতাইয়া।"
      }
    ],
    exercise: {
      promptBn: "সিলেটি ভাষায় 'আপনি কেমন আছেন?' বলার সঠিক উপায় কোনটি?",
      questionTarget: "আফনে ____ আছইন?",
      questionPhoneticBn: "আফনে ____ আছইন?",
      options: [
        { target: "কিলান", phoneticBn: "কিলান", meaningBn: "কেমন" },
        { target: "কই", phoneticBn: "কই", meaningBn: "কোথায়" },
        { target: "মাতাইয়া", phoneticBn: "মাতাইয়া", meaningBn: "কথা বলে" }
      ],
      correctIndex: 0,
      explanationBn:
        "সিলেটিতে 'কেমন' বোঝাতে 'কিলান' বা 'কিলা' শব্দটি ব্যবহৃত হয়।"
    },
    realLifeChallengeBn:
      "পরিচিত কোনো সিলেটি বন্ধু বা ভয়েস টিউটরের সাথে 'ভালা আছইন নি?' বলে কথাবার্তা শুরু করুন!"
  },
  "es-es_1": {
    day: 1,
    languageId: "es-es",
    titleBn: "প্রথম সম্ভাষণ ও পরিচয়",
    subtitleBn: "হ্যালো, ধন্যবাদ, দুঃখিত এবং নিজের নাম বলা",
    phaseWeek: 1,
    grammarSpotlightBn:
      "স্প্যানিশে 'Me llamo [নাম]' (আক্ষরিক অর্থ: আমি নিজেকে ডাকি...) দিয়ে নিজের নাম বলা সবচেয়ে স্বাভাবিক। 'H' বর্ণটি সর্বদা অনুচ্চারিত থাকে।",
    phrases: [
      {
        id: "es-1-1",
        targetScript: "¡Hola! ¿Cómo estás?",
        transliteration: "Hola, ¿cómo estás?",
        bengaliPhonetic: "ওলা! কোমো এসতাস্?",
        bengaliMeaning: "হ্যালো! কেমন আছ?",
        usageNoteBn: "'Hola'-তে H নীরব, তাই 'ওলা' উচ্চারণ করবেন।"
      },
      {
        id: "es-1-2",
        targetScript: "Buenos días",
        transliteration: "Buenos días",
        bengaliPhonetic: "বুয়েনোস দিয়াস্",
        bengaliMeaning: "সুপ্রভাত",
        usageNoteBn: "সকাল থেকে দুপুর পর্যন্ত সবাইকে বলা যায়।"
      },
      {
        id: "es-1-3",
        targetScript: "Muchas gracias",
        transliteration: "Muchas gracias",
        bengaliPhonetic: "মুচাস্ গ্রাসিয়াস্",
        bengaliMeaning: "অনেক ধন্যবাদ",
        usageNoteBn: "স্পেনে 'gracias'-এর 'c' অনেকটা হালকা 'থ'-এর মতো (গ্রাথিয়াস) শোনায়।"
      },
      {
        id: "es-1-4",
        targetScript: "Me llamo [নাম]",
        transliteration: "Me llamo [Name]",
        bengaliPhonetic: "মে ইয়ামো [নাম]",
        bengaliMeaning: "আমার নাম [নাম]",
        usageNoteBn: "দুটো 'L' একসাথে থাকলে (ll) তা বাংলা 'ইয়'-এর মতো উচ্চারিত হয়।"
      }
    ],
    speakingDrills: [
      {
        id: "es-d1-1",
        instructionBn: "নীরব H মনে রেখে প্রাণবন্তভাবে হ্যালো বলুন",
        targetPhrase: "¡Hola! ¿Cómo estás?",
        phoneticBn: "ওলা! কোমো এসতাস্?"
      },
      {
        id: "es-d1-2",
        instructionBn: "দুটো L-কে 'ইয়' উচ্চারণ করে নিজের নাম বলুন",
        targetPhrase: "Me llamo Tariq",
        phoneticBn: "মে ইয়ামো তারিক"
      },
      {
        id: "es-d1-3",
        instructionBn: "কৃতজ্ঞতা প্রকাশ করুন",
        targetPhrase: "Muchas gracias",
        phoneticBn: "মুচাস্ গ্রাসিয়াস্"
      }
    ],
    exercise: {
      promptBn: "স্প্যানিশে নিজের নাম বলতে কোন শব্দটি সঠিক?",
      questionTarget: "Me ____ Nadia.",
      questionPhoneticBn: "মে ____ নাদিয়া।",
      options: [
        { target: "llamo", phoneticBn: "ইয়ামো", meaningBn: "ডাকি / নাম" },
        { target: "hola", phoneticBn: "ওলা", meaningBn: "হ্যালো" },
        { target: "gracias", phoneticBn: "গ্রাসিয়াস্", meaningBn: "ধন্যবাদ" }
      ],
      correctIndex: 0,
      explanationBn:
        "'Me llamo [নাম]' অর্থ আমার নাম [নাম]।"
    },
    realLifeChallengeBn:
      "আজ কারো ছোট উপকারের পর মনে মনে বা মুখে 'মুচাস্ গ্রাসিয়াস্' বলার অভ্যাস করুন!"
  },
  "sa-in_1": {
    day: 1,
    languageId: "sa-in",
    titleBn: "প্রথম সম্ভাষণ ও পরিচয়",
    subtitleBn: "নমস্কার, নিজের নাম বলা এবং কুশল বিনিময়",
    phaseWeek: 1,
    grammarSpotlightBn:
      "সংস্কৃতে 'মম নাম [নাম]' (আমার নাম...) বলে নিজের পরিচয় দেওয়া হয়। ক্রিয়ার সাথে 'অহম্' (আমি) এবং 'ভবান্/ভবতী' (আপনি) বসে।",
    phrases: [
      {
        id: "sa-1-1",
        targetScript: "नमस्ते / नमो नमः",
        transliteration: "Namaste / Namo namaḥ",
        bengaliPhonetic: "নমস্তে / নমো নমহ্",
        bengaliMeaning: "নমস্কার / সশ্রদ্ধ অভিবাদন",
        usageNoteBn: "যে কোনো সময় বড় বা সমবয়সীদের নমস্কার জানাতে বলা হয়।"
      },
      {
        id: "sa-1-2",
        targetScript: "मम नाम [নাম] अस्ति",
        transliteration: "Mama nāma [Name] asti",
        bengaliPhonetic: "মম নাম [নাম] অস্তি",
        bengaliMeaning: "আমার নাম [নাম]",
        usageNoteBn: "এখানে 'অস্তি' মানে 'হয়/আছে'; কথ্য সংস্কৃতে কখনো শুধু 'মম নাম...' বললেও চলে।"
      },
      {
        id: "sa-1-3",
        targetScript: "भवान् कथम् अस्ति?",
        transliteration: "Bhavān katham asti?",
        bengaliPhonetic: "ভবান্ কথম্ অস্তি?",
        bengaliMeaning: "আপনি কেমন আছেন? (পুরুষকে)",
        usageNoteBn: "নারীকে জিজ্ঞাসা করলে 'ভবতী কথম্ অস্তি?' বলতে হয়।"
      },
      {
        id: "sa-1-4",
        targetScript: "अहं कुशली अस्मि, धन्यवादः",
        transliteration: "Ahaṃ kuśalī asmi, dhanyavādaḥ",
        bengaliPhonetic: "অহং কুশলী অস্মি, ধন্যবাদহ্",
        bengaliMeaning: "আমি ভালো আছি, ধন্যবাদ",
        usageNoteBn: "নারী হলে 'কুশলী'-র বদলে 'কুশলিনী' বলবেন; বিসর্গ (ঃ) হালকা 'হ্' উচ্চারিত হয়।"
      }
    ],
    speakingDrills: [
      {
        id: "sa-d1-1",
        instructionBn: "স্পষ্ট অ-কার উচ্চারণ করে সশ্রদ্ধ নমস্কার বলুন (৩ বার)",
        targetPhrase: "नमो नमः",
        phoneticBn: "নমো নমহ্"
      },
      {
        id: "sa-d1-2",
        instructionBn: "সংস্কৃতে নিজের নাম বলুন",
        targetPhrase: "मम नाम सुमनः अस्ति",
        phoneticBn: "মম নাম সুমনহ্ অস্তি"
      },
      {
        id: "sa-d1-3",
        instructionBn: "ভালো আছেন জানিয়ে ধন্যবাদ বলুন",
        targetPhrase: "अहं कुशली अस्मि, धन्यवादः",
        phoneticBn: "অহং কুশলী অস্মি, ধন্যবাদহ্"
      }
    ],
    exercise: {
      promptBn: "সংস্কৃতে 'আমার নাম...' বলার সঠিক শব্দ কোনটি?",
      questionTarget: "____ नाम अनन्या अस्ति।",
      questionPhoneticBn: "____ নাম অনন্যা অস্তি।",
      options: [
        { target: "मम", phoneticBn: "মম", meaningBn: "আমার" },
        { target: "भवान्", phoneticBn: "ভবান্", meaningBn: "আপনি" },
        { target: "कथम्", phoneticBn: "কথম্", meaningBn: "কেমন" }
      ],
      correctIndex: 0,
      explanationBn: "'मम' (মম) শব্দের অর্থ 'আমার'।"
    },
    realLifeChallengeBn:
      "আজ সকালে পরিবারের কারো সাথে 'নমো নমহ্' বলে অভিবাদন বিনিময় করুন!"
  },
  "en-in_1": {
    day: 1,
    languageId: "en-in",
    titleBn: "প্রথম সম্ভাষণ ও স্মার্ট পরিচয়",
    subtitleBn: "ভারতীয় ইংরেজিতে সাবলীল অভিবাদন ও অফিস/দৈনন্দিন কথা",
    phaseWeek: 1,
    grammarSpotlightBn:
      "ভারতীয় ইংরেজিতে ভদ্রতা ও স্পষ্টতা খুব গুরুত্বপূর্ণ। 'Myself [Name]'-এর বদলে 'I am [Name]' বা 'Hi, I'm [Name]' বলা সবচেয়ে সঠিক ও স্মার্ট রীতি।",
    phrases: [
      {
        id: "enin-1-1",
        targetScript: "Good morning! How are you doing today?",
        transliteration: "Good morning! How are you doing today?",
        bengaliPhonetic: "গুড মর্নিং! হাউ আর ইউ ডুয়িং টুডে?",
        bengaliMeaning: "সুপ্রভাত! আজ কেমন আছেন?",
        usageNoteBn: "অফিস, কলেজ বা ফোনে কথা শুরু করার অত্যন্ত ভদ্র ও প্রাণবন্ত উপায়।"
      },
      {
        id: "enin-1-2",
        targetScript: "I am doing well, thank you. Kindly let me know...",
        transliteration: "I am doing well, thank you. Kindly let me know...",
        bengaliPhonetic: "আই অ্যাম ডুয়িং ওয়েল, থ্যাংক ইউ। কাইন্ডলি লেট মি নো...",
        bengaliMeaning: "আমি ভালো আছি, ধন্যবাদ। দয়া করে আমাকে জানাবেন...",
        usageNoteBn: "ভারতীয় পেশাদার ইংরেজিতে অনুরোধ জানাতে 'Kindly' খুব প্রচলিত।"
      },
      {
        id: "enin-1-3",
        targetScript: "Could we prepone the meeting by half an hour?",
        transliteration: "Could we prepone the meeting by half an hour?",
        bengaliPhonetic: "কুড উই প্রিপোন দ্য মিটিং বাই হাফ অ্যান আওয়ার?",
        bengaliMeaning: "আমরা কি মিটিংটা আধ ঘণ্টা এগিয়ে আনতে পারি?",
        usageNoteBn: "'Postpone' (পিছানো)-এর বিপরীত হিসেবে 'Prepone' (এগিয়ে আনা) ভারতীয় ইংরেজির নিজস্ব জনপ্রিয় শব্দ।"
      },
      {
        id: "enin-1-4",
        targetScript: "I am currently out of station, I'll revert soon.",
        transliteration: "I am currently out of station, I'll revert soon.",
        bengaliPhonetic: "আই অ্যাম কারেন্টলি আউট অফ স্টেশন, আই'ল রিভার্ট সুন।",
        bengaliMeaning: "আমি এখন শহরের বাইরে আছি, শীঘ্রই উত্তর দেব।",
        usageNoteBn: "'Out of station' মানে শহরের বাইরে এবং 'Revert' মানে জবাব দেওয়া।"
      }
    ],
    speakingDrills: [
      {
        id: "enin-d1-1",
        instructionBn: "স্পষ্ট উচ্চারণে আত্মবিশ্বাসের সাথে অভিবাদন বলুন",
        targetPhrase: "Good morning! How are you doing today?",
        phoneticBn: "গুড মর্নিং! হাউ আর ইউ ডুয়িং টুডে?"
      },
      {
        id: "enin-d1-2",
        instructionBn: "'Myself' এড়িয়ে সঠিক পরিচয় দিন",
        targetPhrase: "Hi, I am Anirban from Kolkata.",
        phoneticBn: "হাই, আই অ্যাম অনির্বাণ ফ্রম কলকাতা।"
      },
      {
        id: "enin-d1-3",
        instructionBn: "ভদ্রভাবে সময় এগিয়ে আনার অনুরোধ বলুন",
        targetPhrase: "Could we prepone the meeting?",
        phoneticBn: "কুড উই প্রিপোন দ্য মিটিং?"
      }
    ],
    exercise: {
      promptBn: "নিজের নাম বলার ক্ষেত্রে ভারতীয় ও আন্তর্জাতিক প্রমিত ইংরেজিতে কোনটি সঠিক?",
      questionTarget: "Hello everyone, ____ Sourav.",
      questionPhoneticBn: "হ্যালো এভরিওয়ান, ____ সৌরভ।",
      options: [
        { target: "I am", phoneticBn: "আই অ্যাম", meaningBn: "আমি হই" },
        { target: "Myself", phoneticBn: "মাইসেলফ", meaningBn: "অশুদ্ধ প্রয়োগ" },
        { target: "Me is", phoneticBn: "মি ইজ", meaningBn: "ভুল ব্যাকরণ" }
      ],
      correctIndex: 0,
      explanationBn: "পরিচয় দেওয়ার সময় 'Myself [Name]' না বলে সবসময় 'I am [Name]' বলবেন।"
    },
    realLifeChallengeBn:
      "আজ কারো সাথে ফোনে বা মেসেজে কথা বলার সময় 'Good morning, how are you doing?' দিয়ে শুরু করুন!"
  },
  "bn-rajbanshi_1": {
    day: 1,
    languageId: "bn-rajbanshi",
    titleBn: "প্রথম সম্ভাষণ ও পরিচয়",
    subtitleBn: "উত্তরবঙ্গের রাজবংশী/কামতাপুরী ভাষায় আন্তরিক সম্ভাষণ",
    phaseWeek: 1,
    grammarSpotlightBn:
      "রাজবংশী ভাষায় 'আমি' বোঝাতে 'মুই' বা 'হামি' এবং আদর ও আন্তরিক সম্বোধনে 'বাহে' শব্দটি বাক্যের শেষে বা শুরুতে বসে।",
    phrases: [
      {
        id: "rajb-1-1",
        targetScript: "নমস্কার বাহে, ক্যামন আছেন?",
        transliteration: "Nomoskar bahe, kyamon achhen?",
        bengaliPhonetic: "নমস্কার বাহে, ক্যামন আছেন?",
        bengaliMeaning: "নমস্কার ভাই/বন্ধু, কেমন আছেন?",
        usageNoteBn: "'বাহে' উত্তরবঙ্গের সবচেয়ে আন্তরিক ও পরিচিত সম্বোধন।"
      },
      {
        id: "rajb-1-2",
        targetScript: "মুই ভালো আছোং। তোমার খবর কী?",
        transliteration: "Mui bhalo achhong. Tomar khobor ki?",
        bengaliPhonetic: "মুই ভালো আছোং। তোমার খবর কী?",
        bengaliMeaning: "আমি ভালো আছি। তোমার খবর কী?",
        usageNoteBn: "উত্তম পুরুষে ক্রিয়ার শেষে '-ওং' (আছোং, করোং) যুক্ত হয়।"
      },
      {
        id: "rajb-1-3",
        targetScript: "মোর নাম [নাম], মোর বাড়ি কোচবিহার।",
        transliteration: "Mor nam [Name], mor bari Cooch Behar.",
        bengaliPhonetic: "মোর নাম [নাম], মোর বাড়ি কোচবিহার।",
        bengaliMeaning: "আমার নাম [নাম], আমার বাড়ি কোচবিহার।",
        usageNoteBn: "'আমার' বোঝাতে 'মোর' বা 'হামার' ব্যবহৃত হয়।"
      },
      {
        id: "rajb-1-4",
        targetScript: "আইজ খুব ভালো নাগিল তোমাৰ লগত কতা কইয়া।",
        transliteration: "Aij khub bhalo nagil tomar logot kota koiya.",
        bengaliPhonetic: "আইজ খুব ভালো নাগিল তোমার লগত কতা কইয়া।",
        bengaliMeaning: "আজ খুব ভালো লাগল তোমার সাথে কথা বলে।",
        usageNoteBn: "'সাথে' বোঝাতে 'লগত' এবং অনেক জায়গায় 'ল' ধ্বনি 'ন' হয় (লাগিল -> নাগিল)।"
      }
    ],
    speakingDrills: [
      {
        id: "rajb-d1-1",
        instructionBn: "উত্তরবঙ্গের মিষ্টি টানে সম্ভাষণ করুন (৩ বার)",
        targetPhrase: "ক্যামন আছেন বাহে?",
        phoneticBn: "ক্যামন আছেন বাহে?"
      },
      {
        id: "rajb-d1-2",
        instructionBn: "'-ওং' ক্রিয়ারূপ ব্যবহার করে উত্তর দিন",
        targetPhrase: "মুই ভালো আছোং।",
        phoneticBn: "মুই ভালো আছোং।"
      },
      {
        id: "rajb-d1-3",
        instructionBn: "নিজের নাম ও বাড়ির কথা বলুন",
        targetPhrase: "মোর নাম প্রীতম।",
        phoneticBn: "মোর নাম প্রীতম।"
      }
    ],
    exercise: {
      promptBn: "রাজবংশী ভাষায় 'আমি ভালো আছি' বলার সঠিক রূপ কোনটি?",
      questionTarget: "মুই ভালো ____।",
      questionPhoneticBn: "মুই ভালো ____।",
      options: [
        { target: "আছোং", phoneticBn: "আছোং", meaningBn: "আছি" },
        { target: "আছইন", phoneticBn: "আছইন", meaningBn: "আছেন (সিলেটি)" },
        { target: "আহে", phoneticBn: "আহে", meaningBn: "আছে (মারাঠি)" }
      ],
      correctIndex: 0,
      explanationBn: "রাজবংশী উপভাষায় 'আমি আছি' বোঝাতে 'মুই আছোং' বলা হয়।"
    },
    realLifeChallengeBn:
      "ভয়েস টিউটরের সাথে 'ক্যামন আছেন বাহে?' বলে রাজবংশীতে কথা শুরু করুন!"
  },
  "bn-manbhumi_1": {
    day: 1,
    languageId: "bn-manbhumi",
    titleBn: "প্রথম সম্ভাষণ ও পরিচয়",
    subtitleBn: "পুরুলিয়া-বাঁকুড়ার মানভূমী উপভাষায় কথাবার্তা",
    phaseWeek: 1,
    grammarSpotlightBn:
      "মানভূমী বুলিতে ক্রিয়ার শেষে '-ইছি', '-ইলি', '-হক' এবং সর্বনামে 'হামি/হামরা', 'তোরার' খুব স্বাভাবিক। কথায় একরকম ছন্দ ও ঝংকার থাকে।",
    phrases: [
      {
        id: "manb-1-1",
        targetScript: "কেমন আছো গো? সব ভালো বটে তো?",
        transliteration: "Kemon achho go? Sob bhalo bote to?",
        bengaliPhonetic: "কেমন আছো গো? সব ভালো বটে তো?",
        bengaliMeaning: "কেমন আছ? সব ভালো তো?",
        usageNoteBn: "বাক্যে জোর বা আন্তরিকতা দিতে 'বটে' ও 'গো' ব্যবহৃত হয়।"
      },
      {
        id: "manb-1-2",
        targetScript: "হ্যাঁ গা, হামি বেশ আছি। তোর খবর বল্?",
        transliteration: "Hya ga, hami besh achhi. Tor khobor bol?",
        bengaliPhonetic: "হ্যাঁ গা, হামি বেশ আছি। তোর খবর বল্?",
        bengaliMeaning: "হ্যাঁ, আমি ভালো আছি। তোর খবর বল?",
        usageNoteBn: "বন্ধু বা ছোটদের সাথে 'গা' ও 'হামি' খুব আন্তরিক শোনায়।"
      },
      {
        id: "manb-1-3",
        targetScript: "হামার নাম [নাম], ঘর পুরুলিয়া বটে।",
        transliteration: "Hamar nam [Name], ghor Purulia bote.",
        bengaliPhonetic: "হামার নাম [নাম], ঘর পুরুলিয়া বটে।",
        bengaliMeaning: "আমার নাম [নাম], বাড়ি পুরুলিয়ায়।",
        usageNoteBn: "'আমার' -> 'হামার' এবং বাড়ি বোঝাতে 'ঘর' শব্দটি বেশি চলে।"
      },
      {
        id: "manb-1-4",
        targetScript: "চলি এখন, আবার দেখা হবেক।",
        transliteration: "Choli ekhon, abar dekha hobek.",
        bengaliPhonetic: "চলি এখন, আবার দেখা হবেক।",
        bengaliMeaning: "এখন আসি, আবার দেখা হবে।",
        usageNoteBn: "ভবিষ্যৎ ক্রিয়ায় 'হবে'-এর বদলে '-ক' যুক্ত হয়ে 'হবেক' ও 'যাবেক' হয়।"
      }
    ],
    speakingDrills: [
      {
        id: "manb-d1-1",
        instructionBn: "মানভূমী সুরে কুশল জিজ্ঞাসা করুন (৩ বার)",
        targetPhrase: "কেমন আছো গো? সব ভালো বটে তো?",
        phoneticBn: "কেমন আছো গো? সব ভালো বটে তো?"
      },
      {
        id: "manb-d1-2",
        instructionBn: "'হামার' ও 'বটে' ব্যবহার করে নিজের পরিচয় দিন",
        targetPhrase: "হামার নাম সোমা, ঘর বাঁকুড়া বটে।",
        phoneticBn: "হামার নাম সোমা, ঘর বাঁকুড়া বটে।"
      },
      {
        id: "manb-d1-3",
        instructionBn: "বিদায় নেওয়ার বাক্যটি বলুন",
        targetPhrase: "চলি এখন, আবার দেখা হবেক।",
        phoneticBn: "চলি এখন, আবার দেখা হবেক।"
      }
    ],
    exercise: {
      promptBn: "পুরুলিয়া-বাঁকুড়ার মানভূমী উপভাষায় 'আবার দেখা হবে' কীভাবে বলা হয়?",
      questionTarget: "আবার দেখা ____।",
      questionPhoneticBn: "আবার দেখা ____।",
      options: [
        { target: "হবেক", phoneticBn: "হবেক", meaningBn: "হবে" },
        { target: "অইবো", phoneticBn: "অইবো", meaningBn: "হবে (পূর্ববঙ্গ)" },
        { target: "হোং", phoneticBn: "হোং", meaningBn: "হই" }
      ],
      correctIndex: 0,
      explanationBn: "মানভূমী উপভাষায় ভবিষ্যৎ ক্রিয়ার শেষে '-ক' যোগ হয়ে 'হবেক', 'যাবেক' রূপ তৈরি হয়।"
    },
    realLifeChallengeBn:
      "ভয়েস টিউটরের সাথে মানভূমী বুলিতে 'সব ভালো বটে তো?' বলে কথা শুরু করুন!"
  },
  "hi-in_1": {
    day: 1,
    languageId: "hi-in",
    titleBn: "প্রথম সম্ভাষণ ও পরিচয়",
    subtitleBn: "হিন্দিতে নমস্তে, নিজের নাম ও কেমন আছেন বলা",
    phaseWeek: 1,
    grammarSpotlightBn:
      "হিন্দিতে 'মেরা নাম [নাম] হ্যায়' দিয়ে নাম বলা হয়। সম্মান জানাতে 'আপ' এবং নিজের বেলায় 'ম্যায়' ব্যবহৃত হয়।",
    phrases: [
      {
        id: "hi-1-1",
        targetScript: "नमस्ते, आप कैसे हैं?",
        transliteration: "Namaste, āp kaise hain?",
        bengaliPhonetic: "নমস্তে, আপ ক্যাসে হ্যায়ঁ?",
        bengaliMeaning: "নমস্কার, আপনি কেমন আছেন?",
        usageNoteBn: "পুরুষকে 'ক্যাসে' এবং নারীকে 'ক্যাসি' বলা হয়।"
      },
      {
        id: "hi-1-2",
        targetScript: "मैं ठीक हूँ, धन्यवाद।",
        transliteration: "Main ṭhīk hūn, dhanyavād.",
        bengaliPhonetic: "ম্যায় ঠিক হুঁ, ধন্যবাদ।",
        bengaliMeaning: "আমি ভালো আছি, ধন্যবাদ।",
        usageNoteBn: "অনানুষ্ঠানিক বা দৈনন্দিন কথায় 'শুকরিয়া'ও বলা চলে।"
      },
      {
        id: "hi-1-3",
        targetScript: "मेरा नाम [নাম] है।",
        transliteration: "Merā nām [Name] hai.",
        bengaliPhonetic: "মেরা নাম [নাম] হ্যায়।",
        bengaliMeaning: "আমার নাম [নাম]।",
        usageNoteBn: "'নাম' শব্দটি পুংলিঙ্গ হিসেবে ধরা হয়, তাই নারী-পুরুষ সবাই 'মেরা নাম' বলবেন।"
      },
      {
        id: "hi-1-4",
        targetScript: "आपसे मिलकर बहुत अच्छा लगा।",
        transliteration: "Āpse milkar bahut acchā lagā.",
        bengaliPhonetic: "আপসে মিলকর বহুত আচ্ছা লগা।",
        bengaliMeaning: "আপনার সাথে দেখা হয়ে খুব ভালো লাগল।",
        usageNoteBn: "প্রথম পরিচয়ের পর বিদায় নেওয়ার আগে বললে দারুণ শোনায়।"
      }
    ],
    speakingDrills: [
      {
        id: "hi-d1-1",
        instructionBn: "স্পষ্ট 'অ' ও 'স' ধ্বনিতে কুশল জিজ্ঞাসা করুন",
        targetPhrase: "नमस्ते, आप कैसे हैं?",
        phoneticBn: "নমস্তে, আপ ক্যাসে হ্যায়ঁ?"
      },
      {
        id: "hi-d1-2",
        instructionBn: "নিজের নাম বলুন",
        targetPhrase: "मेरा नाम रोहन है।",
        phoneticBn: "মেরা নাম রোহন হ্যায়।"
      },
      {
        id: "hi-d1-3",
        instructionBn: "দেখা হওয়ার আনন্দ প্রকাশ করুন",
        targetPhrase: "आपसे मिलकर बहुत अच्छा लगा।",
        phoneticBn: "আপসে মিলকর বহুত আচ্ছা লগা।"
      }
    ],
    exercise: {
      promptBn: "হিন্দিতে নিজের নাম বলার সঠিক বাক্য কোনটি?",
      questionTarget: "____ नाम प्रिया है।",
      questionPhoneticBn: "____ নাম প্রিয়া হ্যায়।",
      options: [
        { target: "मेरा", phoneticBn: "মেরা", meaningBn: "আমার" },
        { target: "आप", phoneticBn: "আপ", meaningBn: "আপনি" },
        { target: "कैसे", phoneticBn: "ক্যাসে", meaningBn: "কেমন" }
      ],
      correctIndex: 0,
      explanationBn: "হিন্দিতে 'নাম' পুংলিঙ্গ হওয়ায় সর্বদা 'मेरा नाम' (মেরা নাম) বলা হয়।"
    },
    realLifeChallengeBn:
      "ভয়েস টিউটরকে হিন্দিতে 'নমস্তে, মেরা নাম...' বলে নিজের পরিচয় দিন!"
  }
};
