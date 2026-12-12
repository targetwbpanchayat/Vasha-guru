import {
  DailyLesson,
  LanguageOption,
  TutorMessage,
  TutorReplyPayload,
  TutorScenario,
} from "../types";
import { getPhraseSet } from "./offlineLessons";

export function buildInstantTutorReply(
  language: LanguageOption,
  scenario: TutorScenario,
  userMessage: string,
  currentLesson: DailyLesson | null,
  history: TutorMessage[] = []
): TutorReplyPayload {
  const lower = userMessage.trim().toLowerCase();
  const set = getPhraseSet(language);
  const recentTutorTexts = new Set(
    history
      .filter((m) => m.role === "tutor")
      .slice(-3)
      .map((m) => m.targetText.trim().toLowerCase())
  );

  const isGreeting =
    /hello|hi|hey|hola|namaste|namo|konnichiwa|ohayo|annyeong|salam|bonjour|grüezi|নমস্কার|নমো|সালাম|হ্যালো|কেমন|ভালো বটে|বাহে|সুপ্রভাত/.test(
      lower
    );
  const isMyName =
    /my name|i am|i'm|name is|llamo|watashi|desu|अस्ति|asti|মম নাম|মোর নাম|হামার নাম|আমার নাম|मेरा नाम|mera nam/.test(
      lower
    );
  const isHowAreYou =
    /how are you|কথং|कैसा|कैसे|কেমন আছ|কেমন আছেন|genki|como estas/.test(lower);
  const isImFine =
    /fine|well|good|कुशली|kushal|ठीक|thik|ভালা|ভালো আছি|আছোং|genki|bien|खैर|khair/.test(
      lower
    );
  const isThanks =
    /thank|gracias|arigato|dhanyavad|धन्यवाद|shukriya|kamsa|merci|ধন্যবাদ|শুকরিয়া|নন্দ্রি/.test(
      lower
    );
  const isSorry = /sorry|excuse|क्षमा|kshama|sumimasen|perdon|মাফ|দুঃখিত|ভুল/.test(
    lower
  );
  const isPriceOrShop =
    /how much|cost|price|ikura|cuanto|कितने|মূল্য|দাম|কত|টাকা|কিন|বিকাম/.test(
      lower
    );
  const isFoodOrCafe =
    /water|tea|coffee|chai|food|eat|hungry|drink|pani|जल|জল|পানি|চা|কফি|খাবার|মেনু|অর্ডার/.test(
      lower
    );
  const isDirection =
    /where|station|way|go|कुत्र|कहाँ|কোথায়|কুণ্ঠে|রাস্তা|স্টেশন|দিক|যাওয়া/.test(
      lower
    );
  const isQuestionWord =
    /what|who|when|why|how|কী|কি|কে|কখন|কেন|কীভাবে|কিভাবে|\?$|？$/.test(lower);
  const isGoodbye = /bye|see you|पुनः|পুনর্মি|যাই|চলি|আসি|adios|sayonara/.test(
    lower
  );
  const isHelp = /help|सहायता|मदद|সাহায্য|tasukete|ayuda/.test(lower);
  const isYes = /^(yes|yeah|ok|okay|haan|হ্যাঁ|হাঁ|জি|জী|ठीक|আচ্ছা)/.test(lower);

  const pickNonRepeating = (candidates: [string, string, string][]) => {
    for (const c of candidates) {
      if (!recentTutorTexts.has(c[0].trim().toLowerCase())) {
        return c;
      }
    }
    return candidates[0];
  };

  let mainTuple = set.howAreYou;
  let tipBn = `খুব ভালো বলেছেন! ${language.nameBn} (${language.regionBn})-তে স্বরধ্বনি স্পষ্ট রেখে স্বাভাবিক আবেগের সাথে বললে একদম মানুষের মতো শোনাবে।`;
  let followUps = [
    {
      target: set.imFine[0],
      phoneticBn: set.imFine[1],
      meaningBn: set.imFine[2],
    },
    {
      target: set.thanks[0],
      phoneticBn: set.thanks[1],
      meaningBn: set.thanks[2],
    },
  ];

  if (isMyName) {
    mainTuple = pickNonRepeating([set.howAreYou, set.likeIt, set.greet]);
    tipBn = `দারুণ পরিচয় দিয়েছেন! এবার "${set.imFine[1]}" (${set.imFine[2]}) অথবা "${set.likeIt[1]}" বলে কথোপকথন এগিয়ে নিন।`;
    followUps = [
      { target: set.imFine[0], phoneticBn: set.imFine[1], meaningBn: set.imFine[2] },
      { target: set.likeIt[0], phoneticBn: set.likeIt[1], meaningBn: set.likeIt[2] },
    ];
  } else if (isHowAreYou) {
    mainTuple = pickNonRepeating([set.imFine, set.likeIt]);
    tipBn = `আপনি খুব সুন্দরভাবে খোঁজ নিয়েছেন! উত্তরে আমি ভালো আছি বললাম—এবার আপনিও আপনার পছন্দের কথা জানান।`;
    followUps = [
      { target: set.imFine[0], phoneticBn: set.imFine[1], meaningBn: set.imFine[2] },
      { target: set.water[0], phoneticBn: set.water[1], meaningBn: set.water[2] },
    ];
  } else if (isImFine) {
    mainTuple = pickNonRepeating([set.likeIt, set.water, set.where]);
    tipBn = `দারুণ! উত্তর একদম স্বাভাবিক ও আন্তরিক হয়েছে। এবার কথাবার্তা চালাতে নিচের বাক্যগুলোর যেকোনোটি বলুন।`;
    followUps = [
      { target: set.water[0], phoneticBn: set.water[1], meaningBn: set.water[2] },
      { target: set.where[0], phoneticBn: set.where[1], meaningBn: set.where[2] },
    ];
  } else if (isGreeting) {
    mainTuple = pickNonRepeating([set.howAreYou, set.myName, set.greet]);
    tipBn = `সুন্দর সম্ভাষণ! "${set.myName[1]}" (${set.myName[2]}) বলে নিজের নাম বলুন বা "${set.imFine[1]}" বলে উত্তর দিন।`;
    followUps = [
      { target: set.myName[0], phoneticBn: set.myName[1], meaningBn: set.myName[2] },
      { target: set.imFine[0], phoneticBn: set.imFine[1], meaningBn: set.imFine[2] },
    ];
  } else if (isThanks) {
    mainTuple = pickNonRepeating([set.understand, set.likeIt, set.goodbye]);
    tipBn = `ভদ্রতা প্রকাশে আপনার বাক্যটি নিখুঁত হয়েছে। ${language.nameBn}-তে বিনয়ী সুরে এটি খুব সুন্দর শোনায়।`;
    followUps = [
      { target: set.likeIt[0], phoneticBn: set.likeIt[1], meaningBn: set.likeIt[2] },
      { target: set.goodbye[0], phoneticBn: set.goodbye[1], meaningBn: set.goodbye[2] },
    ];
  } else if (isSorry) {
    mainTuple = pickNonRepeating([set.yes, set.understand]);
    tipBn = `খুব বিনীত ভঙ্গিতে বলেছেন! এমন পরিস্থিতিতে শান্ত ও নরম স্বরে কথা বলবেন।`;
    followUps = [
      { target: set.help[0], phoneticBn: set.help[1], meaningBn: set.help[2] },
      { target: set.thanks[0], phoneticBn: set.thanks[1], meaningBn: set.thanks[2] },
    ];
  } else if (isPriceOrShop) {
    mainTuple = pickNonRepeating([set.howMuch, set.yes, set.thanks]);
    tipBn = `দোকানে বা বাজারে দাম জিজ্ঞাসা করার জন্য চমৎকার অনুশীলন। কেনাকাটার পর "${set.thanks[1]}" বলবেন।`;
    followUps = [
      { target: set.yes[0], phoneticBn: set.yes[1], meaningBn: set.yes[2] },
      { target: set.thanks[0], phoneticBn: set.thanks[1], meaningBn: set.thanks[2] },
    ];
  } else if (isFoodOrCafe || scenario === "cafe_travel") {
    mainTuple = pickNonRepeating([set.water, set.howMuch, set.likeIt]);
    tipBn = `ক্যাফে বা রেস্তোরাঁয় কথা বলার সময় ভদ্র সুরে অনুরোধ করলে এবং শেষে "${set.thanks[1]}" যোগ করলে একদম স্থানীয়দের মতো শোনায়।`;
    followUps = [
      { target: set.howMuch[0], phoneticBn: set.howMuch[1], meaningBn: set.howMuch[2] },
      { target: set.thanks[0], phoneticBn: set.thanks[1], meaningBn: set.thanks[2] },
    ];
  } else if (isDirection) {
    mainTuple = pickNonRepeating([set.where, set.understand]);
    tipBn = `রাস্তা বা জায়গা খোঁজার সময় এই বাক্যটি খুব কাজে দেয়।`;
    followUps = [
      { target: set.understand[0], phoneticBn: set.understand[1], meaningBn: set.understand[2] },
      { target: set.thanks[0], phoneticBn: set.thanks[1], meaningBn: set.thanks[2] },
    ];
  } else if (isHelp) {
    mainTuple = pickNonRepeating([set.yes, set.where]);
    tipBn = `সাহায্য চাওয়ার ভঙ্গিটা একদম ঠিক আছে! এরপর "${set.thanks[1]}" বলে ধন্যবাদ জানাবেন।`;
    followUps = [
      { target: set.where[0], phoneticBn: set.where[1], meaningBn: set.where[2] },
      { target: set.thanks[0], phoneticBn: set.thanks[1], meaningBn: set.thanks[2] },
    ];
  } else if (isGoodbye) {
    mainTuple = set.goodbye;
    tipBn = `চমৎকার বিদায় সম্ভাষণ! আজকের অনুশীলন দারুণ হয়েছে।`;
    followUps = [
      { target: set.greet[0], phoneticBn: set.greet[1], meaningBn: set.greet[2] },
      { target: set.thanks[0], phoneticBn: set.thanks[1], meaningBn: set.thanks[2] },
    ];
  } else if (isYes || isQuestionWord) {
    mainTuple = pickNonRepeating([set.understand, set.likeIt, set.howAreYou, set.where]);
    tipBn = `দারুণ প্রশ্ন বা উত্তর! কথাবার্তা স্বাভাবিকভাবে চালিয়ে যেতে ওপরের বাক্যটি শুনে বলুন।`;
    followUps = [
      { target: set.likeIt[0], phoneticBn: set.likeIt[1], meaningBn: set.likeIt[2] },
      { target: set.thanks[0], phoneticBn: set.thanks[1], meaningBn: set.thanks[2] },
    ];
  } else if (currentLesson?.phrases?.length) {
    const matchedIdx = currentLesson.phrases.findIndex(
      (p) =>
        p.targetScript.toLowerCase() === lower ||
        p.bengaliPhonetic.toLowerCase() === lower
    );
    const nextIdx =
      matchedIdx >= 0
        ? (matchedIdx + 1) % currentLesson.phrases.length
        : history.length % currentLesson.phrases.length;
    const nextPhrase = currentLesson.phrases[nextIdx];
    const followIdx = (nextIdx + 1) % currentLesson.phrases.length;
    return {
      replyTarget: nextPhrase.targetScript,
      replyRoman: nextPhrase.transliteration || nextPhrase.targetScript,
      replyBengaliPhonetic: nextPhrase.bengaliPhonetic,
      replyBengaliMeaning: nextPhrase.bengaliMeaning,
      feedbackTipBn: `চমৎকার বলেছেন! এখন "${nextPhrase.bengaliPhonetic}" (${nextPhrase.bengaliMeaning}) শুনে স্বাভাবিক আবেগে বলার চেষ্টা করুন।`,
      suggestedFollowUps: [
        currentLesson.phrases[followIdx],
        currentLesson.phrases[(followIdx + 1) % currentLesson.phrases.length],
      ].map((p) => ({
        target: p.targetScript,
        phoneticBn: p.bengaliPhonetic,
        meaningBn: p.bengaliMeaning,
      })),
    };
  }

  return {
    replyTarget: mainTuple[0],
    replyRoman: mainTuple[0],
    replyBengaliPhonetic: mainTuple[1],
    replyBengaliMeaning: mainTuple[2],
    feedbackTipBn: tipBn,
    suggestedFollowUps: followUps,
  };
}
