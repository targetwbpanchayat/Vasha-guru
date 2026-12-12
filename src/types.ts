export interface LanguageOption {
  id: string;
  nameEn: string;
  nameBn: string;
  nativeName: string;
  country: string;
  countryBn: string;
  region: string;
  regionBn: string;
  speechLang: string;
  scriptFamily: string;
  category?: "world" | "indian_constitutional" | "wb_dialect" | "indian_english";
  isDialect?: boolean;
  isPopular?: boolean;
  contextBn: {
    scriptInfo: string;
    formality: string;
    tipsForBengaliSpeakers: string[];
  };
}

export interface PhraseItem {
  id: string;
  targetScript: string;
  transliteration?: string;
  bengaliPhonetic: string;
  bengaliMeaning: string;
  usageNoteBn: string;
}

export interface LessonExercise {
  promptBn: string;
  questionTarget: string;
  questionPhoneticBn: string;
  options: {
    target: string;
    phoneticBn: string;
    meaningBn: string;
  }[];
  correctIndex: number;
  explanationBn: string;
}

export interface DailyLesson {
  day: number;
  languageId: string;
  titleBn: string;
  subtitleBn: string;
  phaseWeek: 1 | 2 | 3 | 4;
  grammarSpotlightBn: string;
  phrases: PhraseItem[];
  speakingDrills: {
    id: string;
    instructionBn: string;
    targetPhrase: string;
    phoneticBn: string;
  }[];
  exercise: LessonExercise;
  realLifeChallengeBn: string;
}

export interface DaySyllabusItem {
  day: number;
  week: 1 | 2 | 3 | 4;
  titleBn: string;
  focusBn: string;
}

export interface BookmarkedPhrase extends PhraseItem {
  languageId: string;
  languageNameBn: string;
  speechLang: string;
  savedAt: string;
}

export type TutorScenario = 'free' | 'lesson' | 'cafe_travel';

export interface TutorMessage {
  id: string;
  role: 'user' | 'tutor';
  targetText: string;
  transliteration?: string;
  bengaliPhonetic?: string;
  bengaliMeaning?: string;
  tipBn?: string;
  timestamp: string;
}

export interface TutorReplyPayload {
  replyTarget: string;
  replyRoman?: string;
  replyBengaliPhonetic: string;
  replyBengaliMeaning: string;
  feedbackTipBn: string;
  suggestedFollowUps: {
    target: string;
    phoneticBn: string;
    meaningBn: string;
  }[];
  audioBase64?: string;
  audioMimeType?: string;
}
