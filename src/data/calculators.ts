import type { CalculatorMeta, CalculatorGroup } from '../types/health';

export const CALCULATOR_GROUPS: { id: CalculatorGroup; labelBn: string; labelEn: string }[] = [
  { id: 'general', labelBn: 'সাধারণ স্বাস্থ্য', labelEn: 'General Health' },
  { id: 'diabetes', labelBn: 'ডায়াবেটিস ও বিপাক', labelEn: 'Diabetes & Metabolic' },
  { id: 'heart', labelBn: 'হৃদরোগ ও হার্ট', labelEn: 'Heart Health' },
  { id: 'womens', labelBn: 'নারী স্বাস্থ্য', labelEn: "Women's Health" },
  { id: 'kidney', labelBn: 'কিডনি স্বাস্থ্য', labelEn: 'Kidney Health' },
  { id: 'nutrition', labelBn: 'পুষ্টি ও খাদ্য', labelEn: 'Nutrition' },
];

export const CALCULATORS: CalculatorMeta[] = [
  // 1-7: General Health
  {
    id: 'bmi',
    group: 'general',
    titleBn: 'বিএমআই (BMI) ক্যালকুলেটর',
    titleEn: 'Body Mass Index Calculator',
    shortExplanationBn:
      'উচ্চতা ও ওজনের অনুপাত অনুযায়ী আপনার শরীরের ওজন স্বাভাবিক, কম নাকি অতিরিক্ত তা যাচাই করুন (বিশ্ব স্বাস্থ্য সংস্থা ও এশিয়া-প্যাসিফিক মানদণ্ডসহ)।',
    formulaSummary: 'BMI = ওজন (kg) / [উচ্চতা (m)]²',
    populationNoteBn: '২০ বছর বা তদূর্ধ্ব প্রাপ্তবয়স্কদের জন্য প্রযোজ্য। দক্ষিণ এশীয় জনগোষ্ঠীর জন্য এশীয়-নির্দিষ্ট কাটঅফ (২৩.০+ অতিরিক্ত ওজন, ২৫.০+ স্থূলতা) বেশি প্রাসঙ্গিক।',
    limitationsBn: [
      'পেশি ও চর্বির মধ্যে পার্থক্য করতে পারে না; ক্রীড়াবিদদের ক্ষেত্রে BMI বেশি দেখালেও চর্বি কম হতে পারে।',
      'গর্ভবতী নারী, শিশু ও বয়স্কদের ক্ষেত্রে সরাসরি প্রযোজ্য নয়।',
      'পেটের ভেতরের চর্বি (Visceral fat) পরিমাপ করে না—এজন্য কোমরের মাপও দেখা উচিত।',
    ],
    referenceTitle: 'WHO / Asia-Pacific BMI Classification & ICMR Consensus Guidelines',
    referenceUrl: 'https://www.who.int/europe/news-room/fact-sheets/item/a-healthy-lifestyle---who-recommendations',
    relatedArticleSlugs: ['type-2-diabetes-bengali-guide', 'hypertension-silent-killer-bengali'],
  },
  {
    id: 'ibw',
    group: 'general',
    titleBn: 'আদর্শ শরীরের ওজন (IBW) ক্যালকুলেটর',
    titleEn: 'Ideal Body Weight Calculator (Devine Formula)',
    shortExplanationBn:
      'উচ্চতা ও লিঙ্গের ভিত্তিতে ক্লিনিক্যাল রেফারেন্সের জন্য আনুমানিক আদর্শ শরীরের ওজন হিসাব করুন।',
    formulaSummary: 'পুরুষ: 50 + 2.3 × (উচ্চতা ইঞ্চিতে − 60) kg | নারী: 45.5 + 2.3 × (উচ্চতা ইঞ্চিতে − 60) kg',
    populationNoteBn: 'মূলত ৬০ ইঞ্চি (১৫২.৪ সেমি) বা তার বেশি উচ্চতার প্রাপ্তবয়স্কদের ওষুধের ডোজ ও ক্লিনিক্যাল প্রয়োজনে ব্যবহৃত হয়।',
    limitationsBn: [
      'এটি একটি পরিসংখ্যানগত ক্লিনিক্যাল আনুমানিক হিসাব, কোনো ব্যক্তিগত সৌন্দর্য বা ফিটনেস মানদণ্ড নয়।',
      'হাড়ের গঠন ও পেশির ঘনত্ব বিবেচনা করে না।',
    ],
    referenceTitle: 'Devine BJ (1974) Gentamicin therapy / PubMed Clinical Pharmacology Reference',
    referenceUrl: 'https://pubmed.ncbi.nlm.nih.gov/4839481/',
    relatedArticleSlugs: ['balanced-bengali-diet-nutrition', 'type-2-diabetes-bengali-guide'],
  },
  {
    id: 'bmr',
    group: 'general',
    titleBn: 'বিএমআর (BMR) ক্যালকুলেটর',
    titleEn: 'Basal Metabolic Rate (Mifflin-St Jeor)',
    shortExplanationBn:
      'সম্পূর্ণ বিশ্রামে থাকা অবস্থায় শ্বাস-প্রশ্বাস, হৃদস্পন্দন ও কোষীয় কাজ চালাতে শরীরের দৈনিক ন্যূনতম কত ক্যালোরি প্রয়োজন তা নির্ণয় করুন।',
    formulaSummary: 'পুরুষ: (10 × kg) + (6.25 × cm) − (5 × বয়স) + 5 | নারী: (10 × kg) + (6.25 × cm) − (5 × বয়স) − 161',
    populationNoteBn: '১৮ বছর বা তদূর্ধ্ব সুস্থ প্রাপ্তবয়স্কদের জন্য Mifflin-St Jeor সমীকরণ সবচেয়ে নির্ভরযোগ্য বলে প্রমাণিত।',
    limitationsBn: [
      'থাইরয়েডের সমস্যা, জ্বর, বা গুরুতর অসুস্থতায় প্রকৃত বিপাকীয় হার পরিবর্তিত হতে পারে।',
      'খুব বেশি পেশিবহুল বা অত্যন্ত স্থূল ব্যক্তিদের ক্ষেত্রে সামান্য তারতম্য হতে পারে।',
    ],
    referenceTitle: 'Mifflin MD et al., Am J Clin Nutr (1990) – Predictive equation for resting energy expenditure',
    referenceUrl: 'https://pubmed.ncbi.nlm.nih.gov/2305711/',
    relatedArticleSlugs: ['balanced-bengali-diet-nutrition'],
  },
  {
    id: 'daily-calories',
    group: 'general',
    titleBn: 'দৈনিক ক্যালোরি চাহিদা (TDEE) ক্যালকুলেটর',
    titleEn: 'Daily Calorie Requirement Calculator',
    shortExplanationBn:
      'আপনার BMR এবং দৈনন্দিন শারীরিক পরিশ্রমের মাত্রা অনুযায়ী ওজন স্থির রাখতে দিনে মোট কত ক্যালোরি প্রয়োজন তা জানুন।',
    formulaSummary: 'TDEE = BMR × Physical Activity Level (1.2 থেকে 1.9)',
    populationNoteBn: 'প্রাপ্তবয়স্কদের দৈনন্দিন খাদ্য পরিকল্পনা ও ওজন ব্যবস্থাপনার প্রাথমিক নির্দেশিকা হিসেবে ব্যবহৃত হয়।',
    limitationsBn: [
      'পরিশ্রমের স্তর স্ব-মূল্যায়নের ওপর নির্ভরশীল হওয়ায় ১০–১৫% তারতম্য হতে পারে।',
      'গর্ভাবস্থা বা স্তন্যদানকালে অতিরিক্ত ক্যালোরি প্রয়োজন হয়।',
    ],
    referenceTitle: 'FAO/WHO/UNU Human Energy Requirements & Academy of Nutrition and Dietetics',
    referenceUrl: 'https://www.fao.org/3/y5686e/y5686e00.htm',
    relatedArticleSlugs: ['balanced-bengali-diet-nutrition', 'fatty-liver-masld-bengali'],
  },
  {
    id: 'water-intake',
    group: 'general',
    titleBn: 'দৈনিক জলের চাহিদা নির্ণায়ক',
    titleEn: 'Daily Water Intake Estimator',
    shortExplanationBn:
      'শরীরের ওজন, ব্যায়ামের সময় এবং গ্রীষ্মমণ্ডলীয় আবহাওয়া বিবেচনায় দৈনিক কতটুকু পানীয় জল পান করা উচিত তার আনুমানিক হিসাব।',
    formulaSummary: 'মৌলিক চাহিদা = ওজন (kg) × 33 mL + ব্যায়াম (প্রতি ৩০ মিনিটে +350 mL)',
    populationNoteBn: 'সাধারণ সুস্থ প্রাপ্তবয়স্কদের জন্য। খাদ্য (ফল, শাকসবজি, ডাল) থেকেও প্রায় ২০% জলীয় অংশ পাওয়া যায়।',
    limitationsBn: [
      'কিডনি রোগ (CKD), হার্ট ফেইলিওর বা লিভার সিরোসিস থাকলে চিকিৎসক তরল গ্রহণের পরিমাণ সীমিত করতে পারেন।',
      'অতিরিক্ত ঘাম, জ্বর বা ডায়রিয়া হলে চাহিদা বেড়ে যায়।',
    ],
    referenceTitle: 'National Academies of Sciences / EFSA Dietary Reference Values for Water',
    referenceUrl: 'https://www.nhs.uk/live-well/eat-well/food-guidelines-and-food-labels/water-drinks-nutrition/',
    relatedArticleSlugs: ['kidney-care-ckd-prevention', 'balanced-bengali-diet-nutrition'],
  },
  {
    id: 'body-fat',
    group: 'general',
    titleBn: 'শরীরের চর্বির হার (Body Fat %) ক্যালকুলেটর',
    titleEn: 'Body Fat Percentage Estimator (U.S. Navy Method)',
    shortExplanationBn:
      'উচ্চতা এবং গলা, কোমর ও নিতম্বের (নারীদের ক্ষেত্রে) মাপ দিয়ে শরীরের আনুমানিক চর্বির শতকরা হার হিসাব করুন।',
    formulaSummary: 'U.S. Navy Logarithmic Circumference Formula (cm-ভিত্তিক)',
    populationNoteBn: 'প্রাপ্তবয়স্ক পুরুষ ও নারীদের জন্য সাধারণ স্ক্রিনিং অনুমান।',
    limitationsBn: [
      'ফিতা দিয়ে মাপ নেওয়ার সামান্য ভুলেও ফলাফলে ২–৪% পার্থক্য হতে পারে।',
      'নির্ভুল পরিমাপের জন্য DEXA স্ক্যান বা ক্যালিপার প্রয়োজন।',
    ],
    referenceTitle: 'Hodgdon JA & Beckett MB (1984) Naval Health Research Center Equations',
    referenceUrl: 'https://pubmed.ncbi.nlm.nih.gov/6530117/',
    relatedArticleSlugs: ['fatty-liver-masld-bengali', 'type-2-diabetes-bengali-guide'],
  },
  {
    id: 'whtr',
    group: 'general',
    titleBn: 'কোমর ও উচ্চতার অনুপাত (WHtR) ক্যালকুলেটর',
    titleEn: 'Waist-to-Height Ratio Calculator',
    shortExplanationBn:
      'পেটের মেদ এবং হৃদরোগ ও ডায়াবেটিসের ঝুঁকি যাচাইয়ের সহজ ও কার্যকর পদ্ধতি—"কোমরের মাপ উচ্চতার অর্ধেকের কম রাখুন"।',
    formulaSummary: 'WHtR = কোমরের পরিধি (cm) ÷ উচ্চতা (cm)',
    populationNoteBn: 'দক্ষিণ এশীয়দের মধ্যে কম BMI-তেও পেটের মেদ বেশি থাকতে পারে, তাই WHtR (< 0.50) অত্যন্ত কার্যকর স্ক্রিনিং টুল।',
    limitationsBn: [
      'গর্ভাবস্থা বা পেটে জল জমার (Ascites) অবস্থায় প্রযোজ্য নয়।',
      'কোমরের মাপ নাভির ঠিক উপরে, শ্বাস স্বাভাবিক রেখে নিতে হয়।',
    ],
    referenceTitle: 'NICE Guideline [NG246] / Ashwell M et al. Waist-to-height ratio screening',
    referenceUrl: 'https://www.nice.org.uk/guidance/ng246',
    relatedArticleSlugs: ['type-2-diabetes-bengali-guide', 'hypertension-silent-killer-bengali'],
  },

  // 8-10: Diabetes & Metabolic Health
  {
    id: 'blood-sugar-converter',
    group: 'diabetes',
    titleBn: 'রক্তের শর্করা একক রূপান্তর (mg/dL ↔ mmol/L)',
    titleEn: 'Blood Sugar Unit Converter',
    shortExplanationBn:
      'ভারতে প্রচলিত mg/dL এবং আন্তর্জাতিক ও বাংলাদেশে ব্যবহৃত mmol/L এককের মধ্যে রক্তের গ্লুকোজের মান তাৎক্ষণিক রূপান্তর করুন।',
    formulaSummary: 'mmol/L = mg/dL ÷ 18.0182 | mg/dL = mmol/L × 18.0182',
    populationNoteBn: 'সকল বয়সের মানুষের ল্যাব রিপোর্ট বা গ্লুকোমিটারের পাঠ বুঝতে ব্যবহৃত হয়।',
    limitationsBn: [
      'খালি পেটে (Fasting) এবং খাওয়ার ২ ঘণ্টা পর (PPBS) স্বাভাবিক সীমা ভিন্ন হয়।',
      'একক রূপান্তর কোনো ডায়াবেটিস রোগ নির্ণয় নয়; চিকিৎসকের সাথে রিপোর্ট যাচাই করুন।',
    ],
    referenceTitle: 'WHO / American Diabetes Association (ADA) Standards of Care',
    referenceUrl: 'https://diabetesjournals.org/care',
    relatedArticleSlugs: ['type-2-diabetes-bengali-guide'],
  },
  {
    id: 'hba1c-eag',
    group: 'diabetes',
    titleBn: 'HbA1c থেকে গড় রক্তের শর্করা (eAG) ক্যালকুলেটর',
    titleEn: 'HbA1c Estimated Average Glucose Calculator',
    shortExplanationBn:
      'গত ২–৩ মাসের গড় শর্করা নির্দেশক HbA1c (%) থেকে আনুমানিক গড় রক্তের গ্লুকোজ (mg/dL ও mmol/L) হিসাব করুন।',
    formulaSummary: 'eAG (mg/dL) = (28.7 × HbA1c) − 46.7',
    populationNoteBn: 'প্রাপ্তবয়স্ক ডায়াবেটিস রোগী ও প্রি-ডায়াবেটিস মূল্যায়নের জন্য ADAG গবেষণালব্ধ সমীকরণ।',
    limitationsBn: [
      'রক্তস্বল্পতা (Anemia), হিমোগ্লোবিনোপ্যাথি (যেমন থ্যালাসেমিয়া ট্রেইট), গর্ভাবস্থা বা সাম্প্রতিক রক্ত সঞ্চালনে HbA1c সঠিক নাও হতে পারে।',
      'রক্তের শর্করার দৈনিক ওঠানামা (Hypoglycemia বা Post-meal spike) HbA1c-তে ধরা পড়ে না।',
    ],
    referenceTitle: 'Nathan DM et al. (ADAG Study), Diabetes Care 2008; ADA Guidelines',
    referenceUrl: 'https://pubmed.ncbi.nlm.nih.gov/18540046/',
    relatedArticleSlugs: ['type-2-diabetes-bengali-guide'],
  },
  {
    id: 'diabetes-risk',
    group: 'diabetes',
    titleBn: 'ডায়াবেটিস ঝুঁকি মূল্যায়ন প্রশ্নাবলি (IDRS ভিত্তিক)',
    titleEn: 'Diabetes Risk Assessment Questionnaire',
    shortExplanationBn:
      'বয়স, পেটের মাপ, শারীরিক পরিশ্রম এবং পারিবারিক ইতিহাসের ভিত্তিতে আপনার টাইপ-২ ডায়াবেটিসের প্রাথমিক ঝুঁকি যাচাই করুন।',
    formulaSummary: 'Indian Diabetes Risk Score (IDRS): বয়স + কোমরের পরিধি + শারীরিক শ্রম + পারিবারিক ইতিহাস (০–১০০ পয়েন্ট)',
    populationNoteBn: 'বিশেষত ভারতীয় ও দক্ষিণ এশীয় প্রাপ্তবয়স্কদের প্রাথমিক স্ক্রিনিংয়ের জন্য বৈধতাপ্রাপ্ত (Validated) পদ্ধতি।',
    limitationsBn: [
      'এটি শুধুমাত্র একটি ঝুঁকি-স্ক্রিনিং প্রশ্নাবলি—ডায়াবেটিস নিশ্চিত করার জন্য রক্ত পরীক্ষা (FBG / OGTT / HbA1c) অপরিহার্য।',
      'ইতিমধ্যে ডায়াবেটিস ধরা পড়া রোগীদের জন্য নয়।',
    ],
    referenceTitle: 'Mohan V et al. Madras Diabetes Research Foundation (MDRF) – IDRS Validation',
    referenceUrl: 'https://pubmed.ncbi.nlm.nih.gov/16180379/',
    relatedArticleSlugs: ['type-2-diabetes-bengali-guide', 'balanced-bengali-diet-nutrition'],
  },

  // 11-15: Heart Health
  {
    id: 'blood-pressure',
    group: 'heart',
    titleBn: 'রক্তচাপ (Blood Pressure) শ্রেণি নির্ণায়ক',
    titleEn: 'Blood Pressure Category Checker',
    shortExplanationBn:
      'আপনার সিস্টোলিক (উপরের) ও ডায়াস্টোলিক (নিচের) রক্তচাপের মান কোন শ্রেণিতে পড়ে এবং কখন জরুরি চিকিৎসা প্রয়োজন তা জানুন।',
    formulaSummary: 'ACC/AHA 2017 শ্রেণিবিন্যাস (স্বাভাবিক: <120 এবং <80 mmHg) এবং WHO/ISH তুলনা',
    populationNoteBn: '১৮ বছর বা তার বেশি বয়সী প্রাপ্তবয়স্কদের বিশ্রামকালীন (৫ মিনিট চুপচাপ বসার পর) মাপের জন্য।',
    limitationsBn: [
      'একবারের মাপেই উচ্চ রক্তচাপ নির্ণয় করা হয় না; অন্তত ২–৩টি আলাদা দিনে সঠিক মাপের কাফ দিয়ে পরীক্ষা প্রয়োজন।',
      '১৮০/১২০ mmHg-এর বেশি হলে এবং বুকে ব্যথা, শ্বাসকষ্ট বা দুর্বলতা থাকলে অবিলম্বে জরুরি বিভাগে যান।',
    ],
    referenceTitle: 'ACC/AHA 2017 High Blood Pressure Guideline & WHO Hypertension Fact Sheet',
    referenceUrl: 'https://www.who.int/news-room/fact-sheets/detail/hypertension',
    relatedArticleSlugs: ['hypertension-silent-killer-bengali', 'kidney-care-ckd-prevention'],
  },
  {
    id: 'resting-heart-rate',
    group: 'heart',
    titleBn: 'বিশ্রামকালীন হৃদস্পন্দন (RHR) পরীক্ষক',
    titleEn: 'Resting Heart Rate Checker',
    shortExplanationBn:
      'সম্পূর্ণ বিশ্রামে প্রতি মিনিটে হৃদস্পন্দনের সংখ্যা (bpm) স্বাভাবিক সীমার মধ্যে আছে কি না যাচাই করুন।',
    formulaSummary: 'স্বাভাবিক প্রাপ্তবয়স্ক সীমা: ৬০–১০০ বিট/মিনিট (AHA মানদণ্ড)',
    populationNoteBn: '১৮ বছর ও তদূর্ধ্ব প্রাপ্তবয়স্কদের জন্য (সকালবেলা ঘুম থেকে ওঠার পর বিশ্রামে মাপা সবচেয়ে ভালো)।',
    limitationsBn: [
      'ক্যাফেইন, মানসিক চাপ, জ্বর, পানিশূন্যতা বা বিটা-ব্লকার জাতীয় ওষুধ হৃদস্পন্দন পরিবর্তন করতে পারে।',
      'হৃদস্পন্দনের ছন্দ অনিয়মিত হলে বা মাথা ঘোরা/বুক ধড়ফড় করলে দ্রুত চিকিৎসক দেখান।',
    ],
    referenceTitle: 'American Heart Association (AHA) – Target Heart Rates & Resting HR',
    referenceUrl: 'https://www.heart.org/en/healthy-living/fitness/fitness-basics/target-heart-rates',
    relatedArticleSlugs: ['hypertension-silent-killer-bengali'],
  },
  {
    id: 'heart-rate-zone',
    group: 'heart',
    titleBn: 'হার্ট রেট জোন ক্যালকুলেটর',
    titleEn: 'Heart Rate Zone Calculator (Tanaka & Karvonen)',
    shortExplanationBn:
      'বয়স ও বিশ্রামকালীন হৃদস্পন্দন অনুযায়ী হাঁটা, দৌড়ানো বা কার্ডিও ব্যায়ামের নিরাপদ ও কার্যকর হার্ট রেট জোন নির্ণয় করুন।',
    formulaSummary: 'সর্বোচ্চ HR (Tanaka) = 208 − (0.7 × বয়স) | Karvonen জোন = [(HRmax − RHR) × %] + RHR',
    populationNoteBn: 'সুস্থ প্রাপ্তবয়স্কদের ব্যায়ামের তীব্রতা নির্ধারণের জন্য উপযুক্ত।',
    limitationsBn: [
      'বিটা-ব্লকার বা হৃদরোগের ওষুধ খেলে অথবা পূর্বে হৃদরোগ থাকলে ব্যায়ামের আগে কার্ডিওলজিস্টের পরামর্শ নিন।',
    ],
    referenceTitle: 'Tanaka H et al. JACC (2001) – Age-predicted maximal heart rate',
    referenceUrl: 'https://pubmed.ncbi.nlm.nih.gov/11153730/',
    relatedArticleSlugs: ['hypertension-silent-killer-bengali'],
  },
  {
    id: 'ldl-cholesterol',
    group: 'heart',
    titleBn: 'এলডিএল (LDL) কোলেস্টেরল ক্যালকুলেটর',
    titleEn: 'LDL Cholesterol Calculator (Friedewald Formula)',
    shortExplanationBn:
      'লিপিড প্রোফাইলের Total Cholesterol, HDL এবং Triglycerides থেকে আনুমানিক LDL ("খারাপ") কোলেস্টেরল হিসাব করুন।',
    formulaSummary: 'LDL (mg/dL) = Total Cholesterol − HDL − (Triglycerides ÷ 5)',
    populationNoteBn: 'খালি পেটে (৯–১২ ঘণ্টা ফাস্টিং) নেওয়া লিপিড প্রোফাইলের জন্য প্রযোজ্য।',
    limitationsBn: [
      'গুরুত্বপূর্ণ সীমাবদ্ধতা: Triglycerides ≥ 400 mg/dL (4.5 mmol/L) হলে Friedewald সূত্র কাজ করে না—এক্ষেত্রে সরাসরি (Direct LDL) পরীক্ষা প্রয়োজন।',
      'খুব কম LDL (< 70 mg/dL) ও উচ্চ ট্রাইগ্লিসারাইড থাকলে হিসাব সামান্য কম দেখাতে পারে।',
    ],
    referenceTitle: 'Friedewald WT et al., Clinical Chemistry (1972) & ACC/AHA Cholesterol Guidelines',
    referenceUrl: 'https://pubmed.ncbi.nlm.nih.gov/4337382/',
    relatedArticleSlugs: ['hypertension-silent-killer-bengali', 'fatty-liver-masld-bengali'],
  },
  {
    id: 'cholesterol-converter',
    group: 'heart',
    titleBn: 'কোলেস্টেরল একক রূপান্তর (mg/dL ↔ mmol/L)',
    titleEn: 'Cholesterol & Triglycerides Unit Converter',
    shortExplanationBn:
      'Total, LDL, HDL কোলেস্টেরল এবং ট্রাইগ্লিসারাইডের মান mg/dL ও mmol/L এককের মধ্যে সঠিকভাবে রূপান্তর করুন।',
    formulaSummary: 'কোলেস্টেরল: mmol/L = mg/dL ÷ 38.67 | ট্রাইগ্লিসারাইড: mmol/L = mg/dL ÷ 88.57',
    populationNoteBn: 'আন্তর্জাতিক ও স্থানীয় ল্যাব রিপোর্ট তুলনা করার জন্য।',
    limitationsBn: [
      'কোলেস্টেরল ও ট্রাইগ্লিসারাইডের আণবিক ভর ভিন্ন হওয়ায় রূপান্তর ফ্যাক্টর আলাদা—সঠিক ফ্যাক্টর ব্যবহার জরুরি।',
    ],
    referenceTitle: 'National Cholesterol Education Program (NCEP) ATP III / SI Unit Conversion',
    referenceUrl: 'https://www.ncbi.nlm.nih.gov/books/NBK83505/',
    relatedArticleSlugs: ['hypertension-silent-killer-bengali'],
  },

  // 16-20: Women's Health
  {
    id: 'pregnancy-due-date',
    group: 'womens',
    titleBn: 'প্রসবের সম্ভাব্য তারিখ (EDD) ক্যালকুলেটর',
    titleEn: 'Pregnancy Due Date Calculator (Naegele’s Rule)',
    shortExplanationBn:
      'শেষ মাসিকের প্রথম দিন (LMP) এবং আপনার মাসিক চক্রের দৈর্ঘ্য অনুযায়ী প্রসবের আনুমানিক তারিখ (EDD) জানুন।',
    formulaSummary: 'EDD = LMP + ২৮০ দিন + (চক্রের দৈর্ঘ্য − ২৮ দিন)',
    populationNoteBn: 'নিয়মিত মাসিক চক্রের ক্ষেত্রে প্রাথমিক হিসাব।',
    limitationsBn: [
      'মাত্র ৪–৫% শিশু ঠিক নির্ধারিত তারিখে জন্মগ্রহণ করে; ৩৭–৪২ সপ্তাহের মধ্যে প্রসব স্বাভাবিক ধরা হয়।',
      'প্রথম ত্রৈমাসিকের আল্ট্রাসাউন্ড (Dating Scan) প্রসবের তারিখ নির্ধারণে সবচেয়ে নির্ভুল।',
    ],
    referenceTitle: 'ACOG Committee Opinion No. 700 – Methods for Estimating the Due Date',
    referenceUrl: 'https://www.acog.org/clinical/clinical-guidance/committee-opinion/articles/2017/05/methods-for-estimating-the-due-date',
    relatedArticleSlugs: ['pregnancy-care-trimester-guide-bengali'],
  },
  {
    id: 'pregnancy-week',
    group: 'womens',
    titleBn: 'গর্ভাবস্থার সপ্তাহ ও ত্রৈমাসিক ক্যালকুলেটর',
    titleEn: 'Pregnancy Week & Trimester Calculator',
    shortExplanationBn:
      'আজকের তারিখ অনুযায়ী গর্ভাবস্থার কত সপ্তাহ ও দিন চলছে এবং আপনি কোন ত্রৈমাসিকে (Trimester) আছেন তা দেখুন।',
    formulaSummary: 'গর্ভকালীন সময় = (আজকের তারিখ − LMP) সপ্তাহ ও দিনে',
    populationNoteBn: 'গর্ভবতী মায়েদের অ্যান্টিনেটাল চেকআপ ও ভ্রূণের বিকাশের পর্যায় বোঝার জন্য।',
    limitationsBn: [
      'মাসিক অনিয়মিত হলে বা LMP মনে না থাকলে চিকিৎসকের পরামর্শে আল্ট্রাসাউন্ড স্ক্যান করানো উচিত।',
    ],
    referenceTitle: 'WHO Antenatal Care Recommendations & NHS Pregnancy Week-by-Week Guide',
    referenceUrl: 'https://www.nhs.uk/pregnancy/finding-out/due-date-calculator/',
    relatedArticleSlugs: ['pregnancy-care-trimester-guide-bengali'],
  },
  {
    id: 'ovulation',
    group: 'womens',
    titleBn: 'ওভুলেশন (ডিম্বস্ফোটন) ক্যালকুলেটর',
    titleEn: 'Ovulation & Fertile Window Calculator',
    shortExplanationBn:
      'শেষ মাসিকের প্রথম দিন ও চক্রের গড় দৈর্ঘ্যের ভিত্তিতে সম্ভাব্য ডিম্বস্ফোটনের দিন ও উর্বর সময়কাল অনুমান করুন।',
    formulaSummary: 'সম্ভাব্য ওভুলেশন = পরবর্তী মাসিকের তারিখ − ১৪ দিন (লুটিয়াল ফেজ)',
    populationNoteBn: 'নিয়মিত ২১–৩৫ দিনের মাসিক চক্রযুক্ত নারীদের জন্য।',
    limitationsBn: [
      'অনিয়মিত মাসিক, পিসিওএস (PCOS), মানসিক চাপ বা অসুস্থতায় ডিম্বস্ফোটনের সময় পরিবর্তিত হতে পারে।',
      'এটি গর্ভনিরোধক পদ্ধতি হিসেবে নির্ভরযোগ্য নয়।',
    ],
    referenceTitle: 'NHS / ACOG Menstrual Cycle & Ovulation Physiology',
    referenceUrl: 'https://www.nhs.uk/conditions/periods/fertility-in-the-menstrual-cycle/',
    relatedArticleSlugs: ['pregnancy-care-trimester-guide-bengali'],
  },
  {
    id: 'menstrual-cycle',
    group: 'womens',
    titleBn: 'মাসিক চক্র (Menstrual Cycle) ক্যালকুলেটর',
    titleEn: 'Next Period & Menstrual Cycle Estimator',
    shortExplanationBn:
      'পরবর্তী তিনটি মাসিকের সম্ভাব্য শুরুর তারিখ এবং আপনার চক্র স্বাভাবিক সীমার মধ্যে আছে কি না তা পরীক্ষা করুন।',
    formulaSummary: 'পরবর্তী তারিখ = শেষ মাসিকের প্রথম দিন + গড় চক্রের দৈর্ঘ্য',
    populationNoteBn: 'স্বাভাবিক প্রাপ্তবয়স্ক চক্র সাধারণত ২১ থেকে ৩৫ দিনের মধ্যে থাকে।',
    limitationsBn: [
      'চক্র ২১ দিনের কম বা ৩৫ দিনের বেশি হলে কিংবা অতিরিক্ত রক্তপাত হলে গাইনি চিকিৎসকের পরামর্শ নিন।',
    ],
    referenceTitle: 'FIGO / ACOG Normal Menstrual Cycle Parameters',
    referenceUrl: 'https://www.nhs.uk/conditions/periods/',
    relatedArticleSlugs: ['pregnancy-care-trimester-guide-bengali'],
  },
  {
    id: 'gestational-age',
    group: 'womens',
    titleBn: 'গর্ভকালীন বয়স (Gestational Age) ক্যালকুলেটর',
    titleEn: 'Gestational Age Calculator (LMP or Ultrasound)',
    shortExplanationBn:
      'LMP অথবা পূর্ববর্তী আল্ট্রাসাউন্ড রিপোর্টের নির্দিষ্ট তারিখের গর্ভকালীন বয়স থেকে আজকের সঠিক সপ্তাহ-দিন হিসাব করুন।',
    formulaSummary: 'আজকের GA = পূর্বের স্ক্যানের GA + (আজকের তারিখ − স্ক্যানের তারিখ)',
    populationNoteBn: 'চিকিৎসকের স্ক্যান রিপোর্ট অনুযায়ী বর্তমান গর্ভকালীন বয়স হালনাগাদ করার জন্য উপযোগী।',
    limitationsBn: [
      'রক্তপাত, তীব্র পেট ব্যথা বা শিশুর নড়াচড়া কমে গেলে হিসাবের অপেক্ষা না করে দ্রুত হাসপাতালে যোগাযোগ করুন।',
    ],
    referenceTitle: 'ACOG Gestational Age Assessment Clinical Practice',
    referenceUrl: 'https://www.acog.org/clinical/clinical-guidance/committee-opinion/articles/2017/05/methods-for-estimating-the-due-date',
    relatedArticleSlugs: ['pregnancy-care-trimester-guide-bengali'],
  },

  // 21-22: Kidney Health
  {
    id: 'egfr',
    group: 'kidney',
    titleBn: 'ইজিএফআর (eGFR) ক্যালকুলেটর (২০২১ CKD-EPI)',
    titleEn: 'eGFR Calculator (2021 CKD-EPI Creatinine)',
    shortExplanationBn:
      'রক্তের সিরাম ক্রিয়েটিনিন, বয়স ও লিঙ্গের ভিত্তিতে কিডনির ফিল্টারিং ক্ষমতা (eGFR) এবং CKD স্টেজ যাচাই করুন।',
    formulaSummary: 'eGFR = 142 × min(Scr/κ, 1)^α × max(Scr/κ, 1)^(-1.200) × 0.9938^বয়স × (1.012 নারী হলে)',
    populationNoteBn: '১৮ বছর বা তার বেশি বয়সী প্রাপ্তবয়স্কদের জন্য জাতি-নিরপেক্ষ (Race-free) ২০২১ CKD-EPI সমীকরণ।',
    limitationsBn: [
      'তীব্র কিডনি আঘাত (AKI), গর্ভাবস্থা, অঙ্গহানি, বা অস্বাভাবিক পেশি ভর থাকলে এই সমীকরণ নির্ভুল নয়।',
      'eGFR < 60 হলে অথবা প্রস্রাবে অ্যালবুমিন থাকলে নেফ্রোলজিস্টের পরামর্শ নেওয়া জরুরি।',
    ],
    referenceTitle: 'Inker LA et al., NEJM (2021) – New Creatinine- and Cystatin C–Based Equations for GFR & KDIGO 2024',
    referenceUrl: 'https://pubmed.ncbi.nlm.nih.gov/34554658/',
    relatedArticleSlugs: ['kidney-care-ckd-prevention', 'hypertension-silent-killer-bengali'],
  },
  {
    id: 'creatinine-converter',
    group: 'kidney',
    titleBn: 'ক্রিয়েটিনিন একক রূপান্তর (mg/dL ↔ µmol/L)',
    titleEn: 'Serum Creatinine Unit Converter',
    shortExplanationBn:
      'কিডনি ফাংশন টেস্টের সিরাম ক্রিয়েটিনিনের মান mg/dL ও µmol/L (SI unit)-এর মধ্যে রূপান্তর করুন।',
    formulaSummary: 'µmol/L = mg/dL × 88.42 | mg/dL = µmol/L ÷ 88.42',
    populationNoteBn: 'ল্যাব রিপোর্ট বোঝার এবং eGFR ক্যালকুলেটরে মান বসানোর জন্য সহায়ক।',
    limitationsBn: [
      'শুধু ক্রিয়েটিনিনের মান দেখে কিডনির সম্পূর্ণ অবস্থা বোঝা যায় না; বয়স ও লিঙ্গ অনুযায়ী eGFR এবং ইউরিন অ্যালবুমিন দেখা প্রয়োজন।',
    ],
    referenceTitle: 'KDIGO Clinical Practice Guideline for Chronic Kidney Disease',
    referenceUrl: 'https://kdigo.org/guidelines/ckd-evaluation-and-management/',
    relatedArticleSlugs: ['kidney-care-ckd-prevention'],
  },

  // 23-26: Nutrition
  {
    id: 'daily-protein',
    group: 'nutrition',
    titleBn: 'দৈনিক প্রোটিনের চাহিদা ক্যালকুলেটর',
    titleEn: 'Daily Protein Requirement Calculator',
    shortExplanationBn:
      'ওজন, বয়স ও শারীরিক পরিশ্রমের ধরন অনুযায়ী প্রতিদিন কত গ্রাম প্রোটিন (মাছ, ডাল, ডিম, দুধ, সয়াবিন) প্রয়োজন তা নির্ণয় করুন।',
    formulaSummary: 'সাধারণ: 0.83 g/kg | মাঝারি ব্যায়াম: 1.2 g/kg | ভারী ব্যায়াম/বয়স্ক: 1.4–1.6 g/kg',
    populationNoteBn: 'সুস্থ প্রাপ্তবয়স্কদের জন্য ICMR-NIN ও WHO RDA নির্দেশিকা অনুযায়ী।',
    limitationsBn: [
      'ক্রনিক কিডনি রোগ (CKD Stage 3–5, ডায়ালাইসিস ছাড়া) থাকলে অতিরিক্ত প্রোটিন ক্ষতি করতে পারে—ডাক্তার বা রেনাল ডায়েটিশিয়ানের পরামর্শ নিন।',
    ],
    referenceTitle: 'ICMR-NIN Nutrient Requirements for Indians (2020/2024) & WHO Protein RDA',
    referenceUrl: 'https://www.nin.res.in/rdabook.html',
    relatedArticleSlugs: ['balanced-bengali-diet-nutrition', 'kidney-care-ckd-prevention'],
  },
  {
    id: 'calorie-deficit',
    group: 'nutrition',
    titleBn: 'ক্যালোরি ঘাটতি (Calorie Deficit) ক্যালকুলেটর',
    titleEn: 'Safe Weight Loss Calorie Deficit Calculator',
    shortExplanationBn:
      'চিকিৎসাবিজ্ঞান-সম্মত নিরাপদ গতিতে (সপ্তাহে ০.২৫–০.৫ কেজি) ওজন কমাতে দৈনিক কত ক্যালোরি গ্রহণ করা উচিত তা জানুন।',
    formulaSummary: 'দৈনিক লক্ষ্য = TDEE − (৩০০ থেকে ৫০০ kcal); ৭৭০০ kcal ঘাটতি ≈ ১ কেজি দেহ-চর্বি',
    populationNoteBn: 'অতিরিক্ত ওজন বা স্থূলতাযুক্ত সুস্থ প্রাপ্তবয়স্কদের জন্য।',
    limitationsBn: [
      'নারীদের জন্য দৈনিক ১২০০ kcal এবং পুরুষদের জন্য ১৫০০ kcal-এর নিচে নামা চিকিৎসকের তত্ত্বাবধান ছাড়া অনিরাপদ।',
      'গর্ভাবস্থা, স্তন্যদান ও কিশোর বয়সে ক্যালোরি ঘাটতি ডায়েট করা উচিত নয়।',
    ],
    referenceTitle: 'CDC / NICE Healthy Weight Loss & Energy Deficit Guidelines',
    referenceUrl: 'https://www.cdc.gov/healthy-weight-growth/losing-weight/index.html',
    relatedArticleSlugs: ['balanced-bengali-diet-nutrition', 'fatty-liver-masld-bengali'],
  },
  {
    id: 'macronutrient',
    group: 'nutrition',
    titleBn: 'ম্যাক্রোনিউট্রিয়েন্ট বিভাজন ক্যালকুলেটর',
    titleEn: 'Macronutrient Split Calculator (Carbs, Protein, Fat)',
    shortExplanationBn:
      'আপনার দৈনিক ক্যালোরি লক্ষ্য অনুযায়ী শর্করা (Carb), প্রোটিন ও স্বাস্থ্যকর চর্বি (Fat) প্রতিদিন কত গ্রাম হওয়া উচিত তা হিসাব করুন।',
    formulaSummary: '১ গ্রাম শর্করা = ৪ kcal | ১ গ্রাম প্রোটিন = ৪ kcal | ১ গ্রাম চর্বি = ৯ kcal',
    populationNoteBn: 'ICMR-NIN এবং WHO সুষম খাদ্য নির্দেশিকা (৫০–৫৫% কার্ব, ১৫–২০% প্রোটিন, ২৫–৩০% ফ্যাট) ও ডায়াবেটিস-সহায়ক অনুপাতসহ।',
    limitationsBn: [
      'ডায়াবেটিস, ফ্যাটি লিভার বা কিডনি রোগে কার্ব ও প্রোটিনের অনুপাত চিকিৎসক বা পুষ্টিবিদ দ্বারা কাস্টমাইজ করা উচিত।',
    ],
    referenceTitle: 'ICMR-NIN Dietary Guidelines for Indians & WHO Healthy Diet',
    referenceUrl: 'https://www.who.int/news-room/fact-sheets/detail/healthy-diet',
    relatedArticleSlugs: ['balanced-bengali-diet-nutrition', 'type-2-diabetes-bengali-guide'],
  },
  {
    id: 'energy-converter',
    group: 'nutrition',
    titleBn: 'খাদ্যশক্তি একক রূপান্তর (kcal ↔ kJ)',
    titleEn: 'Food Energy Unit Converter',
    shortExplanationBn:
      'খাবারের প্যাকেটের গায়ে লেখা কিলোক্যালোরি (kcal) এবং কিলোজুল (kJ) মান সহজে রূপান্তর করুন।',
    formulaSummary: '1 kcal = 4.184 kJ',
    populationNoteBn: 'পুষ্টি লেবেল এবং আন্তর্জাতিক ডায়েট চার্ট বোঝার জন্য সর্বজনীন মানদণ্ড।',
    limitationsBn: [
      'খাদ্যের গায়ে শুধু "Calorie" (বড় হাতের C) লেখা থাকলে তা সাধারণত 1 kcal-কেই বোঝায়।',
    ],
    referenceTitle: 'FAO Food Energy – Methods of Analysis and Conversion Factors',
    referenceUrl: 'https://www.fao.org/3/y5022e/y5022e00.htm',
    relatedArticleSlugs: ['balanced-bengali-diet-nutrition'],
  },
];

export const CALCULATOR_MAP = Object.fromEntries(
  CALCULATORS.map((c) => [c.id, c])
) as Record<string, CalculatorMeta>;
