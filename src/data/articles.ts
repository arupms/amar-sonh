import type { HealthArticle } from '../types/health';

export const INITIAL_ARTICLES: HealthArticle[] = [
  {
    id: 'art-1',
    slug: 'type-2-diabetes-bengali-guide',
    titleBn: 'টাইপ-২ ডায়াবেটিস: প্রাথমিক লক্ষণ, রক্ত পরীক্ষা ও ঘরোয়া নিয়ন্ত্রণ',
    subtitleEn: 'Type 2 Diabetes: Early Symptoms, Blood Tests (HbA1c), and Evidence-Based Management',
    categorySlug: 'diabetes',
    shortIntroBn:
      'ভারত ও বাংলাদেশে টাইপ-২ ডায়াবেটিস দ্রুত বাড়ছে। সময়মতো লক্ষণ চিনতে পারলে এবং সঠিক খাদ্যাভ্যাস ও চিকিৎসা মেনে চললে কিডনি, চোখ ও হৃদযন্ত্রের জটিলতা এড়ানো সম্ভব।',
    imagePath: '/src/assets/images/featured_diabetes_care_1795982491861.jpg',
    imageAltBn: 'ব্লাড গ্লুকোজ মিটার ও সুষম স্বাস্থ্যকর খাবারের বাটি',
    featured: true,
    popular: true,
    readTimeMinutes: 7,
    publishedDate: '2026-10-12',
    lastUpdated: '2026-11-18',
    authorName: 'স্বাস্থ্য দিশা সম্পাদকীয় দল',
    authorRole: 'প্রমাণ-ভিত্তিক চিকিৎসা তথ্য সংকলন',
    medicalReviewNote: 'WHO, ADA (2026) ও ICMR নির্দেশিকার ভিত্তিতে সংকলিত ও যাচাইকৃত।',
    keywords: ['ডায়াবেটিস', 'HbA1c', 'ব্লাড সুগার', 'টাইপ-২ ডায়াবেটিস', 'diabetes Bengali'],
    sections: {
      whatIsIt: [
        'টাইপ-২ ডায়াবেটিস হলো একটি দীর্ঘমেয়াদি বিপাকীয় অবস্থা, যেখানে শরীরের কোষগুলো ইনসুলিন হরমোনের প্রতি ঠিকমতো সাড়া দেয় না (Insulin Resistance) অথবা অগ্ন্যাশয় পর্যাপ্ত ইনসুলিন তৈরি করতে পারে না। ফলে রক্তে গ্লুকোজ বা শর্করার মাত্রা স্বাভাবিকের চেয়ে বেড়ে যায়।',
        'দক্ষিণ এশিয়ার মানুষের মধ্যে তুলনামূলক কম বয়সে ও কম ওজনে পেটের মেদ জমার কারণে টাইপ-২ ডায়াবেটিসের ঝুঁকি বেশি দেখা যায়।',
      ],
      causes: [
        'ইনসুলিন রেজিস্ট্যান্স: লিভার, পেশি ও চর্বি কোষে ইনসুলিনের কার্যকারিতা কমে যাওয়া।',
        'বংশগত প্রবণতা এবং অতিরিক্ত ভিসারাল ফ্যাট (পেটের ভেতরের চর্বি)।',
        'শারীরিক পরিশ্রমের অভাব, অতিরিক্ত পরিশোধিত শর্করা (সাদা ভাত/ময়দা/চিনি) গ্রহণ এবং দীর্ঘস্থায়ী মানসিক চাপ।',
      ],
      symptoms: [
        'ঘন ঘন প্রস্রাব হওয়া (বিশেষত রাতে) এবং অতিরিক্ত পিপাসা লাগা।',
        'অকারণে ক্লান্তি, দুর্বলতা ও কোনো কারণ ছাড়াই ওজন কমে যাওয়া।',
        'চোখে ঝাপসা দেখা এবং শরীরের ছোট ক্ষত সারতে দেরি হওয়া।',
        'হাত বা পায়ের পাতায় ঝিনঝিন করা বা অবশ ভাব (প্রাথমিক পর্যায়ে কোনো লক্ষণ নাও থাকতে পারে)।',
      ],
      riskFactors: [
        'পরিবারে বাবা-মা বা ভাইবোনের ডায়াবেটিস থাকা।',
        'এশীয় মানদণ্ড অনুযায়ী BMI ≥ ২৩.০ kg/m² অথবা পুরুষের কোমর ≥ ৯০ সেমি ও নারীর কোমর ≥ ৮০ সেমি।',
        'গর্ভকালীন ডায়াবেটিস (GDM) বা পিসিওএস (PCOS)-এর ইতিহাস এবং উচ্চ রক্তচাপ।',
      ],
      diagnosis: [
        'খালি পেটে রক্তের শর্করা (Fasting Plasma Glucose): ≥ ১২৬ mg/dL (৭.০ mmol/L) হলে ডায়াবেটিস নির্দেশ করে।',
        'HbA1c পরীক্ষা (গত ২–৩ মাসের গড় শর্করা): ≥ ৬.৫% হলে ডায়াবেটিস এবং ৫.৭%–৬.৪% হলে প্রি-ডায়াবেটিস।',
        'খাওয়ার ২ ঘণ্টা পর গ্লুকোজ (OGTT ২-ঘণ্টা): ≥ ২০০ mg/dL (১১.১ mmol/L)। নিশ্চিত হতে চিকিৎসক সাধারণত পরীক্ষা পুনরাবৃত্তি করেন।',
      ],
      treatmentOptions: [
        'জীবনযাত্রার পরিবর্তন: সুষম বাঙালি খাবার (অর্ধেক প্লেট সবজি, এক-চতুর্থাংশ প্রোটিন ও পরিমিত জটিল শর্করা) এবং সপ্তাহে অন্তত ১৫০ মিনিট দ্রুত হাঁটা।',
        'চিকিৎসকের পরামর্শ অনুযায়ী ওষুধ (যেমন Metformin, SGLT2 inhibitors, বা প্রয়োজনভেদে Insulin)। নিজের থেকে ওষুধের ডোজ বদলাবেন না।',
        'নিয়মিত গ্লুকোমিটারে শর্করা পরিমাপ ও বছরে একবার চোখ (Retina), কিডনি (eGFR ও Urine ACR) এবং পা পরীক্ষা।',
      ],
      whenToSeeDoctor: [
        'রক্তের শর্করা খুব কমে গেলে (Hypoglycemia < ৭০ mg/dL — ঘাম, কাঁপুনি, মাথা ঘোরা)।',
        'অতিরিক্ত রক্তের শর্করার সাথে বমি, পেট ব্যথা, দ্রুত শ্বাস-প্রশ্বাস বা অজ্ঞান হওয়ার মতো অবস্থা দেখা দিলে অবিলম্বে জরুরি বিভাগে যান।',
        'পায়ে ঘা বা সংক্রমণ হলে দ্রুত চিকিৎসকের শরণাপন্ন হন।',
      ],
      prevention: [
        '৫–৭% শরীরের ওজন কমালে প্রি-ডায়াবেটিস থেকে টাইপ-২ ডায়াবেটিস হওয়ার ঝুঁকি উল্লেখযোগ্যভাবে কমে যায়।',
        'মিষ্টি পানীয় ও প্রক্রিয়াজাত খাবার বাদ দিয়ে আঁশযুক্ত সবজি, ডাল ও হোল গ্রেইন খাবার বাড়ান।',
        '৩০ বছর বয়সের পর ঝুঁকিপূর্ণ ব্যক্তিদের অন্তত বছরে একবার রক্ত পরীক্ষা করানো উচিত।',
      ],
    },
    faqs: [
      {
        question: 'ডায়াবেটিস হলে কি ভাত খাওয়া সম্পূর্ণ বন্ধ করতে হয়?',
        answer:
          'সম্পূর্ণ বন্ধ করার প্রয়োজন নেই, তবে পরিমাণ নিয়ন্ত্রণ করতে হয়। থালার অর্ধেক শাকসবজি, পর্যাপ্ত ডাল/মাছ এবং তার সাথে অল্প পরিমাণে ঢেঁকিছাঁটা বা কম গ্লাইসেমিক লোডের ভাত/রুটি খেলে শর্করার হঠাৎ বৃদ্ধি রোধ করা যায়।',
      },
      {
        question: 'HbA1c কত থাকা নিরাপদ?',
        answer:
          'অধিকাংশ প্রাপ্তবয়স্ক ডায়াবেটিস রোগীর জন্য সাধারণ লক্ষ্যমাত্রা ৭.০%-এর নিচে রাখা হয়, তবে বয়স ও অন্যান্য রোগ ভেদে চিকিৎসক লক্ষ্যমাত্রা নির্ধারণ করেন।',
      },
    ],
    references: [
      {
        title: 'WHO Diabetes Fact Sheet & Global Report',
        source: 'World Health Organization (WHO)',
        url: 'https://www.who.int/news-room/fact-sheets/detail/diabetes',
      },
      {
        title: 'Standards of Care in Diabetes',
        source: 'American Diabetes Association (ADA)',
        url: 'https://diabetesjournals.org/care',
      },
      {
        title: 'Guidelines for Management of Type 2 Diabetes',
        source: 'ICMR India',
        url: 'https://main.icmr.nic.in/',
      },
    ],
    relatedArticleSlugs: ['hypertension-silent-killer-bengali', 'balanced-bengali-diet-nutrition'],
    relatedCalculatorIds: ['hba1c-eag', 'blood-sugar-converter', 'diabetes-risk'],
  },
  {
    id: 'art-2',
    slug: 'hypertension-silent-killer-bengali',
    titleBn: 'উচ্চ রক্তচাপ (নীরব ঘাতক): সঠিক পরিমাপ, ঝুঁকি ও নিয়ন্ত্রণের বিজ্ঞানসম্মত উপায়',
    subtitleEn: 'Hypertension: Accurate Measurement, Cardiovascular Risks, and Evidence-Based Control',
    categorySlug: 'heart-health',
    shortIntroBn:
      'উচ্চ রক্তচাপের কোনো স্পষ্ট উপসর্গ না থাকায় একে "নীরব ঘাতক" বলা হয়। সময়মতো রক্তচাপ নিয়ন্ত্রণ না করলে হার্ট অ্যাটাক, স্ট্রোক ও কিডনি বিকলের ঝুঁকি বেড়ে যায়।',
    imagePath: '/src/assets/images/featured_heart_health_1795982491329.jpg',
    imageAltBn: 'ডিজিটাল ব্লাড প্রেসার মনিটর ও স্টেথোস্কোপ',
    featured: true,
    popular: true,
    readTimeMinutes: 6,
    publishedDate: '2026-10-18',
    lastUpdated: '2026-11-20',
    authorName: 'স্বাস্থ্য দিশা সম্পাদকীয় দল',
    authorRole: 'প্রমাণ-ভিত্তিক চিকিৎসা তথ্য সংকলন',
    medicalReviewNote: 'WHO ও ACC/AHA হাইপারটেনশন নির্দেশিকার ভিত্তিতে সংকলিত।',
    keywords: ['উচ্চ রক্তচাপ', 'প্রেসার', 'হার্টের যত্ন', 'hypertension Bengali', 'blood pressure'],
    sections: {
      whatIsIt: [
        'রক্তনালির ভেতরের দেয়ালে রক্তপ্রবাহের চাপ দীর্ঘস্থায়ীভাবে স্বাভাবিকের চেয়ে বেশি থাকলে তাকে উচ্চ রক্তচাপ বা হাইপারটেনশন বলা হয়।',
        'হৃদপিণ্ড সংকোচনের সময়ের চাপকে সিস্টোলিক (উপরের সংখ্যা) এবং শিথিল থাকার সময়ের চাপকে ডায়াস্টোলিক (নিচের সংখ্যা) বলা হয়।',
      ],
      causes: [
        '৯০–৯৫% ক্ষেত্রে নির্দিষ্ট একটি কারণ থাকে না (Primary Hypertension)—জিনগত প্রবণতা, বয়স ও জীবনধারার সমন্বয়ে এটি হয়।',
        'অবশিষ্ট ক্ষেত্রে কিডনি রোগ, থাইরয়েড বা অ্যাড্রেনাল হরমোনের সমস্যা, অথবা স্লিপ অ্যাপনিয়া দায়ী হতে পারে (Secondary Hypertension)।',
      ],
      symptoms: [
        'প্রায়শই কোনো লক্ষণ থাকে না—তাই নিয়মিত মাপা ছাড়া বোঝা যায় না।',
        'অত্যধিক বেড়ে গেলে মাথাব্যথা (বিশেষত ঘাড়ের দিকে), ঝাপসা দেখা, বুক ধড়ফড়, নাক দিয়ে রক্ত পড়া বা শ্বাসকষ্ট হতে পারে।',
      ],
      riskFactors: [
        'খাবারে অতিরিক্ত লবণ (কাঁচা নুন, আচার, চানাচুর, ফাস্ট ফুড)।',
        'স্থূলতা, ধূমপান, মদ্যপান, ব্যায়ামের অভাব ও দীর্ঘমেয়াদি মানসিক চাপ।',
        'ডায়াবেটিস ও উচ্চ কোলেস্টেরল।',
      ],
      diagnosis: [
        'পরিমাপের আগে অন্তত ৫ মিনিট শান্ত হয়ে চেয়ারে হেলান দিয়ে বসুন, পা মাটিতে রাখুন ও হাত হার্টের সমান্তরালে রাখুন।',
        'পরিমাপের ৩০ মিনিট আগে চা/কফি বা ধূমপান এড়িয়ে চলুন। একাধিক দিনের গড় মান ১‌৪০/৯০ mmHg বা তার বেশি (অথবা ACC/AHA মতে ≥ ১৩০/৮০ mmHg) হলে চিকিৎসক মূল্যায়ন করেন।',
      ],
      treatmentOptions: [
        'DASH ডায়েট: দৈনিক লবণ ৫ গ্রামের (প্রায় ১ চা-চামচ) নিচে রাখা, পটাশিয়াম-সমৃদ্ধ শাকসবজি ও ফল খাওয়া (কিডনি স্বাভাবিক থাকলে)।',
        'নিয়মিত অ্যারোবিক ব্যায়াম এবং ধূমপান সম্পূর্ণ ত্যাগ।',
        'চিকিৎসকের নির্ধারিত রক্তচাপের ওষুধ (যেমন CCB, ARB, ACEi বা Thiazide) নিয়মিত সেবন—ভালো বোধ করলেও ডাক্তারের পরামর্শ ছাড়া ওষুধ বন্ধ করবেন না।',
      ],
      whenToSeeDoctor: [
        'রক্তচাপ ১৮০/১২০ mmHg-এর উপরে উঠলে এবং সাথে বুকে ব্যথা, কথা জড়িয়ে যাওয়া, মুখ বেঁকে যাওয়া বা একপাশ অবশ হয়ে গেলে অবিলম্বে জরুরি হাসপাতালে যান।',
      ],
      prevention: [
        'পাতিলেবু বা মশলা দিয়ে খাবারের স্বাদ বাড়িয়ে কাঁচা লবণ বর্জন করুন।',
        'ওজন নিয়ন্ত্রণে রাখুন এবং ১৮ বছর পর থেকে অন্তত বছরে একবার রক্তচাপ মাপুন।',
      ],
    },
    faqs: [
      {
        question: 'রক্তচাপ স্বাভাবিক হয়ে গেলে কি প্রেসারের ওষুধ বন্ধ করা যায়?',
        answer:
          'না। ওষুধ খাওয়ার কারণেই রক্তচাপ স্বাভাবিক থাকছে। চিকিৎসকের পরামর্শ ছাড়া হঠাৎ ওষুধ বন্ধ করলে রক্তচাপ বিপজ্জনকভাবে বেড়ে যেতে পারে।',
      },
    ],
    references: [
      {
        title: 'Hypertension Key Facts',
        source: 'World Health Organization (WHO)',
        url: 'https://www.who.int/news-room/fact-sheets/detail/hypertension',
      },
      {
        title: 'High Blood Pressure Clinical Practice Guideline',
        source: 'American Heart Association / ACC',
        url: 'https://www.heart.org/en/health-topics/high-blood-pressure',
      },
    ],
    relatedArticleSlugs: ['kidney-care-ckd-prevention', 'type-2-diabetes-bengali-guide'],
    relatedCalculatorIds: ['blood-pressure', 'ldl-cholesterol', 'resting-heart-rate'],
  },
  {
    id: 'art-3',
    slug: 'gallstones-symptoms-laparoscopic-surgery',
    titleBn: 'পিত্তথলিতে পাথর (Gallstones): কেন হয়, লক্ষণ কী এবং ল্যাপারোস্কোপিক সার্জারি',
    subtitleEn: 'Gallstones (Cholelithiasis): Causes, Biliary Colic Symptoms, and Laparoscopic Cholecystectomy',
    categorySlug: 'gallbladder',
    shortIntroBn:
      'পিত্তথলিতে পাথর হলে অনেকেই গ্যাস্ট্রিকের ব্যথা ভেবে ভুল করেন। কখন শুধু পর্যবেক্ষণ আর কখন ল্যাপারোস্কোপিক অপারেশন প্রয়োজন—জানুন বিস্তারিত।',
    imagePath: '/src/assets/images/featured_surgery_gallbladder_1795982492337.jpg',
    imageAltBn: 'যকৃৎ ও পিত্তথলির চিকিৎসাবিজ্ঞান-সম্মত শারীরস্থানিক চিত্র',
    featured: true,
    popular: true,
    readTimeMinutes: 6,
    publishedDate: '2026-10-24',
    lastUpdated: '2026-11-15',
    authorName: 'স্বাস্থ্য দিশা সম্পাদকীয় দল',
    authorRole: 'শল্যচিকিৎসা ও পরিপাকতন্ত্র সচেতনতা',
    medicalReviewNote: 'NHS ও SAGES শল্যচিকিৎসা নির্দেশিকার আলোকে সংকলিত।',
    keywords: ['পিত্তপাথরি', 'গলব্লাডার স্টোন', 'ল্যাপারোস্কোপি', 'gallstones Bengali', 'surgery'],
    sections: {
      whatIsIt: [
        'যকৃতের (Liver) নিচে অবস্থিত ছোট নাশপাতি আকৃতির থলিটিকে পিত্তথলি বা গলব্লাডার বলে। এটি পিত্তরস (Bile) জমা রাখে যা চর্বি হজমে সাহায্য করে।',
        'পিত্তরসের উপাদানগুলোর (কোলেস্টেরল বা বিলিরুবিন) ভারসাম্য নষ্ট হলে শক্ত দানা বা পাথর তৈরি হয়, যাকে Gallstones বা Cholelithiasis বলা হয়।',
      ],
      causes: [
        'পিত্তরসে অতিরিক্ত কোলেস্টেরল জমা হওয়া বা পিত্তথলি পুরোপুরি খালি না হওয়া।',
        'হঠাৎ করে দ্রুত ওজন কমে যাওয়া বা দীর্ঘ সময় না খেয়ে থাকা।',
      ],
      symptoms: [
        'পেটের ডান দিকের উপরের অংশে বা মাঝখানে তীব্র ব্যথা (Biliary Colic), যা ডান কাঁধ বা পিঠের দিকে ছড়িয়ে পড়তে পারে।',
        'তৈলাক্ত বা ভারী খাবার খাওয়ার পর ব্যথা ও বমি বমি ভাব।',
        'জ্বর, কাঁপুনি বা চোখ হলুদ হয়ে যাওয়া (জন্ডিস) সংক্রমণ বা পিত্তনালিতে পাথর আটকে যাওয়ার লক্ষণ হতে পারে।',
      ],
      riskFactors: [
        'স্থূলতা ও উচ্চ চর্বিযুক্ত খাদ্যাভ্যাস।',
        'বয়স ৪০-এর বেশি, নারী ও গর্ভাবস্থার হরমোনাল পরিবর্তন।',
        'পারিবারিক ইতিহাস বা ডায়াবেটিস।',
      ],
      diagnosis: [
        'পেটের আল্ট্রাসাউন্ড (Abdominal Ultrasound) পিত্তপাথরি শনাক্ত করার প্রধান ও ব্যথামুক্ত পরীক্ষা।',
        'রক্ত পরীক্ষা (LFT, Amylase/Lipase) এবং প্রয়োজনে MRCP পিত্তনালির অবস্থা দেখার জন্য করা হয়।',
      ],
      treatmentOptions: [
        'কোনো উপসর্গ না থাকলে (Asymptomatic Gallstones) অনেক ক্ষেত্রেই জরুরি অপারেশনের প্রয়োজন হয় না—সার্জন পর্যবেক্ষণের পরামর্শ দেন।',
        'ব্যথা বা সংক্রমণ থাকলে আধুনিক চিকিৎসা হলো ল্যাপারোস্কোপিক কোলেসিস্টেক্টমি (ছোট ছিদ্রের মাধ্যমে পিত্তথলি অপসারণ)। কেবল পাথর বের করলে আবার পাথর জমে, তাই পুরো পিত্তথলি অপসারণ করাই মানসম্মত পদ্ধতি।',
        'ওষুধ দিয়ে পাথর গলানোর কার্যকারিতা অত্যন্ত সীমিত ও পুনরাবৃত্তির হার বেশি।',
      ],
      whenToSeeDoctor: [
        'টানা ৫–৬ ঘণ্টার বেশি তীব্র পেট ব্যথা, সাথে জ্বর, বারবার বমি অথবা চোখ-প্রস্রাব হলুদ হলে দ্রুত সার্জন বা জরুরি বিভাগে যোগাযোগ করুন।',
      ],
      prevention: [
        'ধীরে ধীরে ওজন কমান (হঠাৎ ক্র্যাশ ডায়েট নয়), আঁশযুক্ত খাবার ও নিয়মিত শারীরিক পরিশ্রম বজায় রাখুন।',
      ],
    },
    faqs: [
      {
        question: 'পিত্তথলি ফেলে দিলে কি হজমে সমস্যা হয়?',
        answer:
          'অধিকাংশ মানুষ পিত্তথলি ছাড়াই স্বাভাবিক জীবনযাপন করেন, কারণ লিভার তখনও পিত্তরস তৈরি করে এবং তা সরাসরি অন্ত্রে পৌঁছায়। অপারেশনের প্রথম কয়েক সপ্তাহ অতিরিক্ত তেল-চর্বি কম খাওয়া ভালো।',
      },
    ],
    references: [
      {
        title: 'Gallstones – Symptoms, Diagnosis & Treatment',
        source: 'NHS UK',
        url: 'https://www.nhs.uk/conditions/gallstones/',
      },
      {
        title: 'Gallstones Overview',
        source: 'NIDDK (National Institutes of Health)',
        url: 'https://www.niddk.nih.gov/health-information/digestive-diseases/gallstones',
      },
    ],
    relatedArticleSlugs: ['appendicitis-emergency-signs-bengali', 'hernia-causes-treatment-bengali'],
    relatedCalculatorIds: ['bmi', 'daily-calories'],
  },
  {
    id: 'art-4',
    slug: 'pregnancy-care-trimester-guide-bengali',
    titleBn: 'গর্ভাবস্থার যত্ন: প্রথম থেকে তৃতীয় ত্রৈমাসিকের জরুরি পরীক্ষা ও পুষ্টি নির্দেশিকা',
    subtitleEn: 'Antenatal Care Guide: Trimester Milestones, Nutrition, and Warning Signs',
    categorySlug: 'womens-health',
    shortIntroBn:
      'সুস্থ মা ও সুস্থ শিশুর জন্য গর্ভাবস্থার শুরু থেকেই নিয়মিত চিকিৎসক পরামর্শ, ফলিক অ্যাসিড ও আয়রন গ্রহণ এবং বিপদচিহ্ন জানা অত্যন্ত জরুরি।',
    imagePath: '/src/assets/images/featured_womens_health_1795982493348.jpg',
    imageAltBn: 'মাতৃ ও নারী স্বাস্থ্য সচেতনতার শান্ত পরিবেশ',
    featured: true,
    popular: false,
    readTimeMinutes: 8,
    publishedDate: '2026-10-29',
    lastUpdated: '2026-11-22',
    authorName: 'স্বাস্থ্য দিশা সম্পাদকীয় দল',
    authorRole: 'মাতৃ ও নারী স্বাস্থ্য সচেতনতা',
    medicalReviewNote: 'WHO Antenatal Care ও ACOG নির্দেশিকার ভিত্তিতে সংকলিত।',
    keywords: ['গর্ভাবস্থা', 'মাতৃ স্বাস্থ্য', 'ফলিক অ্যাসিড', 'pregnancy Bengali', 'antenatal care'],
    sections: {
      whatIsIt: [
        'গর্ভাবস্থা সাধারণত ৪০ সপ্তাহের (তিনটি ত্রৈমাসিকে বিভক্ত) একটি স্বাভাবিক শারীরবৃত্তীয় প্রক্রিয়া। নিয়মিত প্রসবপূর্ব সেবা (Antenatal Care) মা ও ভ্রূণের জটিলতা শুরুতেই শনাক্ত করতে সাহায্য করে।',
      ],
      causes: [
        'প্রথম ত্রৈমাসিক (সপ্তাহ ১–১২): ভ্রূণের অঙ্গ গঠন শুরু হয়; ফলিক অ্যাসিড নিউরাল টিউব ত্রুটি প্রতিরোধে গুরুত্বপূর্ণ।',
        'দ্বিতীয় ত্রৈমাসিক (সপ্তাহ ১৩–২৬): মায়ের শক্তি বাড়ে, ভ্রূণের নড়াচড়া অনুভূত হয় ও অ্যানোমালি স্ক্যান করা হয়।',
        'তৃতীয় ত্রৈমাসিক (সপ্তাহ ২৭–৪০): শিশুর দ্রুত ওজন বাড়ে এবং প্রসবের প্রস্তুতি নেওয়া হয়।',
      ],
      symptoms: [
        'স্বাভাবিক লক্ষণ: বমি বমি ভাব, ক্লান্তি, কোষ্ঠকাঠিন্য ও পায়ে হালকা ফোলাভাব।',
        'সতর্কতামূলক লক্ষণসমূহ অবহেলা করা উচিত নয়।',
      ],
      riskFactors: [
        'গর্ভকালীন ডায়াবেটিস (GDM), প্রি-এক্লাম্পসিয়া (উচ্চ রক্তচাপ ও প্রস্রাবে প্রোটিন), এবং রক্তস্বল্পতা।',
      ],
      diagnosis: [
        'নিয়মিত রক্তচাপ ও ওজন পরীক্ষা, হিমোগ্লোবিন, রক্তের গ্রুপ, থাইরয়েড (TSH), ২৪–২৮ সপ্তাহে OGTT সুগার পরীক্ষা এবং আল্ট্রাসাউন্ড (Dating ও Anomaly Scan)।',
      ],
      treatmentOptions: [
        'চিকিৎসকের পরামর্শ অনুযায়ী ফলিক অ্যাসিড, আয়রন ও ক্যালসিয়াম সাপ্লিমেন্ট এবং টিটি (TT/Tdap) টিকা।',
        'পর্যাপ্ত প্রোটিন, শাকসবজি, ডিম, মাছ/ডাল ও পর্যাপ্ত জল পান।',
      ],
      whenToSeeDoctor: [
        'যোনিপথে রক্তপাত বা জল ভাঙা, তীব্র মাথাব্যথা ও চোখে ঝাপসা দেখা, মুখ বা হাতে হঠাৎ ফোলা, তীব্র পেট ব্যথা, জ্বর অথবা শিশুর নড়াচড়া কমে গেলে অবিলম্বে হাসপাতালে যান।',
      ],
      prevention: [
        'চিকিৎসকের অনুমতি ছাড়া কোনো ওষুধ বা ভেষজ সেবন করবেন না এবং ধূমপানের ধোঁয়া থেকে দূরে থাকুন।',
      ],
    },
    faqs: [
      {
        question: 'গর্ভাবস্থায় কতবার ডাক্তার দেখানো উচিত?',
        answer:
          'বিশ্ব স্বাস্থ্য সংস্থা (WHO) নিরাপদ গর্ভাবস্থার জন্য অন্তত ৮ বার প্রসবপূর্ব স্বাস্থ্য পরীক্ষার সুপারিশ করে, বিশেষ করে তৃতীয় ত্রৈমাসিকে ঘন ঘন পর্যবেক্ষণ প্রয়োজন।',
      },
    ],
    references: [
      {
        title: 'WHO Recommendations on Antenatal Care for a Positive Pregnancy Experience',
        source: 'World Health Organization (WHO)',
        url: 'https://www.who.int/publications/i/item/9789241549912',
      },
      {
        title: 'Pregnancy Care & Antenatal Checks',
        source: 'NHS UK',
        url: 'https://www.nhs.uk/pregnancy/',
      },
    ],
    relatedArticleSlugs: ['balanced-bengali-diet-nutrition'],
    relatedCalculatorIds: ['pregnancy-due-date', 'pregnancy-week', 'gestational-age'],
  },
  {
    id: 'art-5',
    slug: 'balanced-bengali-diet-nutrition',
    titleBn: 'বাঙালির সুষম খাদ্যতালিকা: ভাত-ডাল-মাছ-সবজিতেই কীভাবে মেটাবেন দৈনিক পুষ্টি?',
    subtitleEn: 'Balanced Bengali Nutrition Plate: Carbs, Protein, Fiber, and Micronutrients',
    categorySlug: 'nutrition-diet',
    shortIntroBn:
      'দামি বিদেশি সাপ্লিমেন্ট নয়, আমাদের চেনা বাঙালি খাবার সঠিক অনুপাতে সাজালেই একটি বিজ্ঞানসম্মত সুষম থালা তৈরি করা সম্ভব।',
    imagePath: '/src/assets/images/featured_nutrition_diet_1795982494297.jpg',
    imageAltBn: 'সুষম বাঙালি থালায় শাকসবজি, ডাল, ভাত, দই এবং জল',
    featured: false,
    popular: true,
    readTimeMinutes: 6,
    publishedDate: '2026-11-02',
    lastUpdated: '2026-11-24',
    authorName: 'স্বাস্থ্য দিশা সম্পাদকীয় দল',
    authorRole: 'ক্লিনিক্যাল পুষ্টি শিক্ষা',
    medicalReviewNote: 'ICMR-NIN (2024) Dietary Guidelines for Indians ও WHO নির্দেশিকার ওপর ভিত্তি করে রচিত।',
    keywords: ['সুষম খাদ্য', 'বাঙালি খাবার', 'প্রোটিন', 'ক্যালোরি', 'nutrition Bengali'],
    sections: {
      whatIsIt: [
        'সুষম খাদ্য বলতে এমন একটি খাদ্যপরিকল্পনাকে বোঝায় যা শরীরের প্রয়োজনীয় শর্করা, প্রোটিন, স্বাস্থ্যকর চর্বি, ভিটামিন, খনিজ এবং পর্যাপ্ত আঁশ (Fiber) সঠিক অনুপাতে সরবরাহ করে।',
      ],
      causes: [
        'অনেক বাঙালি থালায় ভাত বা রুটির পরিমাণ ৭০–৮০% হয়ে যায় এবং প্রোটিন ও সবজির অংশ কম থাকে—ফলে স্থূলতা ও ডায়াবেটিসের ঝুঁকি বাড়ে।',
      ],
      symptoms: [
        'পুষ্টির ভারসাম্যহীনতায় ক্লান্তি, চুল পড়া, পেশির দুর্বলতা, রক্তস্বল্পতা ও রোগ প্রতিরোধ ক্ষমতা কমে যেতে পারে।',
      ],
      riskFactors: [
        'অতিরিক্ত তেলে ভাজা খাবার, মিষ্টি, চিনিযুক্ত চা এবং পর্যাপ্ত প্রোটিনের অভাব।',
      ],
      diagnosis: [
        'ক্লান্তি বা ঘাটতির লক্ষণ থাকলে হিমোগ্লোবিন, ভিটামিন ডি, ভিটামিন বি-১২ এবং ফেরিটিন পরীক্ষা চিকিৎসকের পরামর্শে করা যেতে পারে।',
      ],
      treatmentOptions: [
        'থালার ৫০% রাখুন রঙিন শাকসবজি ও সালাদ (শসা, টমেটো, পালংশাক, লাউ, পটল)।',
        'থালার ২৫% রাখুন মানসম্মত প্রোটিন (মাছ, ডিম, মুরগির মাংস, মসুর/মুগ ডাল, ছানা বা টক দই)।',
        'বাকি ২৫% রাখুন জটিল শর্করা (পরিমিত ভাত বা আটার রুটি)। রান্নায় পরিমিত সরিষা বা রাইস ব্র্যান/অলিভ তেল ব্যবহার করুন।',
      ],
      whenToSeeDoctor: [
        'কিডনি রোগ, ডায়াবেটিস, বা তীব্র ওজন হ্রাস থাকলে ব্যক্তিগত ডায়েট চার্টের জন্য নিবন্ধিত ডায়েটিশিয়ানের পরামর্শ নিন।',
      ],
      prevention: [
        'প্রতিদিন অন্তত ১টি তাজা মৌসুমি ফল খান এবং প্যাকেটজাত উচ্চ-সোডিয়াম খাবার এড়িয়ে চলুন।',
      ],
    },
    faqs: [
      {
        question: 'নিরামিষাশীরা কীভাবে দৈনিক প্রোটিনের চাহিদা মেটাবেন?',
        answer:
          'ডাল ও ভাত একসাথে খেলে অ্যামিনো অ্যাসিডের ঘাটতি পূরণ হয়। পাশাপাশি ছানা/পনির, টক দই, সয়াবিন, ছোলা, রাজমা ও বাদাম নিয়মিত রাখুন।',
      },
    ],
    references: [
      {
        title: 'Dietary Guidelines for Indians (2024)',
        source: 'ICMR - National Institute of Nutrition',
        url: 'https://www.nin.res.in/',
      },
      {
        title: 'Healthy Diet Fact Sheet',
        source: 'World Health Organization (WHO)',
        url: 'https://www.who.int/news-room/fact-sheets/detail/healthy-diet',
      },
    ],
    relatedArticleSlugs: ['type-2-diabetes-bengali-guide', 'fatty-liver-masld-bengali'],
    relatedCalculatorIds: ['daily-calories', 'daily-protein', 'macronutrient', 'calorie-deficit'],
  },
  {
    id: 'art-6',
    slug: 'kidney-care-ckd-prevention',
    titleBn: 'কিডনি সুরক্ষা: ক্রনিক কিডনি ডিজিজ (CKD) ও ব্যথানাশক ওষুধের ঝুঁকি',
    subtitleEn: 'Kidney Health: Early CKD Detection (eGFR), Hydration, and Avoiding Nephrotoxic Drugs',
    categorySlug: 'kidney',
    shortIntroBn:
      'কিডনির ৭০–৮০% কার্যক্ষমতা নষ্ট হওয়ার আগে প্রায়ই কোনো বড় লক্ষণ দেখা যায় না। ডায়াবেটিস ও উচ্চ রক্তচাপ থাকলে নিয়মিত eGFR পরীক্ষা করা জীবনরক্ষাকারী।',
    imageAltBn: 'কিডনি স্বাস্থ্য ও ইজিএফআর পরীক্ষা সচেতনতা',
    featured: false,
    popular: true,
    readTimeMinutes: 7,
    publishedDate: '2026-11-05',
    lastUpdated: '2026-11-25',
    authorName: 'স্বাস্থ্য দিশা সম্পাদকীয় দল',
    authorRole: 'প্রতিরোধমূলক নেফ্রোলজি শিক্ষা',
    medicalReviewNote: 'KDIGO 2024 ও CDC Chronic Kidney Disease নির্দেশিকা অনুযায়ী।',
    keywords: ['কিডনি রোগ', 'eGFR', 'ক্রিয়েটিনিন', 'CKD Bengali', 'kidney stones'],
    sections: {
      whatIsIt: [
        'ক্রনিক কিডনি ডিজিজ (CKD) হলো এমন একটি অবস্থা যেখানে কিডনি ধীরে ধীরে রক্ত থেকে বর্জ্য পদার্থ ও অতিরিক্ত জল ছেঁকে বের করার ক্ষমতা হারাতে থাকে।',
      ],
      causes: [
        'অনিয়ন্ত্রিত ডায়াবেটিস ও উচ্চ রক্তচাপ (বিশ্বব্যাপী CKD-এর প্রধান দুটি কারণ)।',
        'চিকিৎসকের পরামর্শ ছাড়া দীর্ঘদিন ব্যথানাশক ওষুধ (NSAIDs যেমন Ibuprofen, Diclofenac) বা অজানা ভেষজ সেবন।',
        'বারবার কিডনিতে পাথর বা মূত্রনালির অবরোধ।',
      ],
      symptoms: [
        'প্রাথমিক পর্যায়ে কোনো লক্ষণ থাকে না।',
        'পরবর্তী পর্যায়ে: সকালবেলা চোখের নিচে ও পায়ে ফোলা, প্রস্রাবে অতিরিক্ত ফেনা (প্রোটিন বের হওয়া), ক্ষুধামন্দা, বমি ভাব ও তীব্র ক্লান্তি।',
      ],
      riskFactors: [
        'ডায়াবেটিস, উচ্চ রক্তচাপ, হৃদরোগ এবং পরিবারে কিডনি রোগের ইতিহাস।',
      ],
      diagnosis: [
        'রক্তের সিরাম ক্রিয়েটিনিন ও তা থেকে হিসাবকৃত eGFR (২০২১ CKD-EPI সূত্র)।',
        'প্রস্রাবের পরীক্ষা: Urine Albumin-to-Creatinine Ratio (uACR) প্রাথমিক পর্যায়েই কিডনির ক্ষতি ধরতে পারে।',
      ],
      treatmentOptions: [
        'রক্তচাপ ও রক্তের শর্করা কঠোরভাবে নিয়ন্ত্রণে রাখা।',
        'নেফ্রোলজিস্টের পরামর্শে নির্দিষ্ট ওষুধ (যেমন ACEi/ARB বা SGLT2i যা কিডনিকে সুরক্ষা দেয়) ও খাবারে লবণ কমানো।',
      ],
      whenToSeeDoctor: [
        'প্রস্রাবে রক্ত, তীব্র কোমর ব্যথা ও জ্বর, প্রস্রাবের পরিমাণ হঠাৎ কমে যাওয়া অথবা পায়ে-মুখে দ্রুত ফোলা দেখা দিলে অবিলম্বে চিকিৎসক দেখান।',
      ],
      prevention: [
        'পর্যাপ্ত জল পান করুন (যদি ডাক্তার তরল সীমিত করতে না বলেন), ডাক্তার না বললে পেইনকিলার খাবেন না, এবং বছরে একবার eGFR ও Urine ACR পরীক্ষা করুন।',
      ],
    },
    faqs: [
      {
        question: 'eGFR ৬০-এর নিচে নামলে কি ডায়ালাইসিস লাগবে?',
        answer:
          'না। eGFR ৪৫–৫৯ (Stage 3a) বা ৩০–৪৪ (Stage 3b) মানেই ডায়ালাইসিস নয়। সঠিক চিকিৎসায় কিডনির অবনতি বহু বছর আটকে রাখা সম্ভব। সাধারণত eGFR ১৫-এর নিচে (Stage 5) ও উপসর্গ থাকলে ডায়ালাইসিসের কথা ভাবা হয়।',
      },
    ],
    references: [
      {
        title: 'Chronic Kidney Disease Basics',
        source: 'CDC (Centers for Disease Control and Prevention)',
        url: 'https://www.cdc.gov/kidney-disease/',
      },
      {
        title: 'KDIGO 2024 Clinical Practice Guideline for CKD',
        source: 'Kidney Disease: Improving Global Outcomes',
        url: 'https://kdigo.org/guidelines/ckd-evaluation-and-management/',
      },
    ],
    relatedArticleSlugs: ['hypertension-silent-killer-bengali', 'type-2-diabetes-bengali-guide'],
    relatedCalculatorIds: ['egfr', 'creatinine-converter', 'water-intake'],
  },
  {
    id: 'art-7',
    slug: 'appendicitis-emergency-signs-bengali',
    titleBn: 'অ্যাপেনডিসাইটিস: পেটের ব্যথা কখন জরুরি অপারেশনের সংকেত?',
    subtitleEn: 'Acute Appendicitis: Recognizing Classic Right Lower Quadrant Pain and Emergency Care',
    categorySlug: 'appendix',
    shortIntroBn:
      'নাভির চারপাশ থেকে শুরু হয়ে পেটের নিচের ডান দিকে সরে যাওয়া ব্যথা অ্যাপেনডিসাইটিসের গুরুত্বপূর্ণ লক্ষণ। দ্রুত চিকিৎসা না নিলে অ্যাপেনডিক্স ফেটে প্রাণঘাতী জটিলতা হতে পারে।',
    imageAltBn: 'অ্যাপেনডিসাইটিস জরুরি লক্ষণ ও চিকিৎসা',
    featured: false,
    popular: false,
    readTimeMinutes: 5,
    publishedDate: '2026-11-08',
    lastUpdated: '2026-11-23',
    authorName: 'স্বাস্থ্য দিশা সম্পাদকীয় দল',
    authorRole: 'জরুরি শল্যচিকিৎসা সচেতনতা',
    medicalReviewNote: 'NHS ও American College of Surgeons নির্দেশিকার আলোকে সংকলিত।',
    keywords: ['অ্যাপেনডিক্স', 'অ্যাপেনডিসাইটিস', 'পেট ব্যথা', 'appendicitis Bengali'],
    sections: {
      whatIsIt: [
        'অ্যাপেনডিক্স হলো বৃহদন্ত্রের শুরুতে থাকা আঙুলের মতো একটি ছোট থলি। এর ভেতরে মল বা সংক্রমণের কারণে প্রদাহ সৃষ্টি হলে তাকে অ্যাকিউট অ্যাপেনডিসাইটিস বলে।',
      ],
      causes: [
        'অ্যাপেনডিক্সের মুখ মলপিণ্ড (Fecolith), ফোলা লিম্ফয়েড টিস্যু বা পরজীবী দ্বারা বন্ধ হয়ে গেলে ভেতরে ব্যাকটেরিয়া বৃদ্ধি পেয়ে প্রদাহ ঘটায়।',
      ],
      symptoms: [
        'প্রথমে নাভির চারপাশে চাপা ব্যথা শুরু হয়ে কয়েক ঘণ্টার মধ্যে পেটের নিচের ডান দিকে (Right Iliac Fossa) তীব্র হয়ে ওঠে।',
        'হাঁটা, কাশি বা ঝাঁকুনি লাগলে ব্যথা বাড়ে।',
        'ক্ষুধামন্দা, বমি বমি ভাব বা বমি এবং হালকা জ্বর।',
      ],
      riskFactors: [
        'যেকোনো বয়সে হতে পারে, তবে ১০ থেকে ৩০ বছর বয়সীদের মধ্যে সবচেয়ে বেশি দেখা যায়।',
      ],
      diagnosis: [
        'সার্জিক্যাল শারীরিক পরীক্ষা, রক্তের শ্বেতকণিকা (WBC/CBC), এবং পেটের আল্ট্রাসাউন্ড বা সিটি স্ক্যান (CT Abdomen)।',
      ],
      treatmentOptions: [
        'অ্যান্টিবায়োটিক এবং জরুরি শল্যচিকিৎসা (ল্যাপারোস্কোপিক বা ওপেন অ্যাপেনডেক্টমি)।',
        'সতর্কতা: ব্যথা কমাতে নিজে থেকে পেইনকিলার খেলে উপসর্গ ঢাকা পড়ে রোগ নির্ণয়ে দেরি হতে পারে।',
      ],
      whenToSeeDoctor: [
        'পেটের ডান নিচে ক্রমবর্ধমান ব্যথার সাথে জ্বর বা বমি থাকলে দেরি না করে হাসপাতালের জরুরি বিভাগে যান।',
      ],
      prevention: [
        'অ্যাপেনডিসাইটিস প্রতিরোধের কোনো নিশ্চিত উপায় নেই, তবে আঁশযুক্ত খাবার অন্ত্রে মল জমে থাকার প্রবণতা কমাতে সাহায্য করে।',
      ],
    },
    faqs: [
      {
        question: 'অ্যাপেনডিসাইটিস কি শুধু ওষুধে সারে?',
        answer:
          'কিছু নির্দিষ্ট জটিলতাবিহীন ক্ষেত্রে সার্জন অ্যান্টিবায়োটিকের কথা বিবেচনা করলেও, পুনরাবৃত্তি ও অ্যাপেনডিক্স ফেটে যাওয়ার (Perforation) ঝুঁকি এড়াতে ল্যাপারোস্কোপিক অ্যাপেনডেক্টমিই বিশ্বব্যাপী প্রধান চিকিৎসা।',
      },
    ],
    references: [
      {
        title: 'Appendicitis – Symptoms & Treatment',
        source: 'NHS UK',
        url: 'https://www.nhs.uk/conditions/appendicitis/',
      },
    ],
    relatedArticleSlugs: ['gallstones-symptoms-laparoscopic-surgery', 'hernia-causes-treatment-bengali'],
    relatedCalculatorIds: ['water-intake'],
  },
  {
    id: 'art-8',
    slug: 'hernia-causes-treatment-bengali',
    titleBn: 'হার্নিয়া কেন হয়? লক্ষণ, জটিলতা এবং অপারেশনের সঠিক সময়',
    subtitleEn: 'Inguinal & Umbilical Hernia: Why It Happens, Red Flags, and Mesh Repair',
    categorySlug: 'hernia',
    shortIntroBn:
      'কুঁচকি বা নাভির কাছে ফোলাভাব যা কাশি দিলে বা দাঁড়ালে বাড়ে এবং শুয়ে থাকলে কমে—এটি হার্নিয়ার প্রধান লক্ষণ। হার্নিয়ার প্রকৃত চিকিৎসা ও জরুরি সতর্কতা জানুন।',
    imageAltBn: 'হার্নিয়া রোগের লক্ষণ ও সার্জারি সচেতনতা',
    featured: false,
    popular: false,
    readTimeMinutes: 5,
    publishedDate: '2026-11-10',
    lastUpdated: '2026-11-24',
    authorName: 'স্বাস্থ্য দিশা সম্পাদকীয় দল',
    authorRole: 'শল্যচিকিৎসা সচেতনতা',
    medicalReviewNote: 'European Hernia Society ও NHS নির্দেশিকার ভিত্তিতে।',
    keywords: ['হার্নিয়া', 'ইনগুইনাল হার্নিয়া', 'সার্জারি', 'hernia Bengali'],
    sections: {
      whatIsIt: [
        'পেটের দেয়ালের পেশি দুর্বল হয়ে গেলে সেই দুর্বল অংশ দিয়ে ভেতরের চর্বি বা অন্ত্রের অংশ বাইরে ঠেলে বেরিয়ে আসাকে হার্নিয়া বলে।',
      ],
      causes: [
        'জন্মগত পেশির দুর্বলতা, দীর্ঘদিনের কাশি, কোষ্ঠকাঠিন্যে জোরে চাপ দেওয়া, প্রস্রাবে বাধা (প্রোস্টেট বৃদ্ধি), ভারী ওজন তোলা বা পূর্ববর্তী অপারেশনের দাগ।',
      ],
      symptoms: [
        'কুঁচকিতে (Inguinal), নাভির কাছে (Umbilical) বা আগের অপারেশনের জায়গায় ফোলা।',
        'দাঁড়ালে, হাঁটলে বা কাশলে ফোলা ও অস্বস্তি বাড়ে, শুয়ে থাকলে ভেতরে ঢুকে যায়।',
      ],
      riskFactors: [
        'ধূমপান, স্থূলতা, দীর্ঘস্থায়ী কাশি ও প্রোস্টেটের সমস্যা।',
      ],
      diagnosis: [
        'সার্জনের ক্লিনিক্যাল পরীক্ষাই সাধারণত যথেষ্ট; প্রয়োজনে আল্ট্রাসাউন্ড করা হয়।',
      ],
      treatmentOptions: [
        'কোনো ওষুধ, ব্যায়াম বা বেল্ট হার্নিয়া স্থায়ীভাবে সারায় না। সার্জনের পরামর্শে ওপেন বা ল্যাপারোস্কোপিক মেশ রিপেয়ার (Hernioplasty) এর কার্যকর চিকিৎসা।',
      ],
      whenToSeeDoctor: [
        'ফোলা অংশ আর ভেতরে না ঢুকলে (Irreducible), সেখানে তীব্র ব্যথা হলে, লাল হয়ে গেলে, বমি হলে বা পায়খানা-বাতাস বন্ধ হয়ে গেলে (Strangulated Hernia) অবিলম্বে জরুরি অপারেশনের জন্য হাসপাতালে যান।',
      ],
      prevention: [
        'কোষ্ঠকাঠিন্য এড়িয়ে চলুন, ধূমপান ছাড়ুন এবং ভারী জিনিস হাঁটু ভাঁজ করে তুলুন।',
      ],
    },
    faqs: [
      {
        question: 'হার্নিয়া বেল্ট (Truss) পরলে কি হার্নিয়া সেরে যায়?',
        answer:
          'না, বেল্ট কেবল সাময়িকভাবে ফোলা ধরে রাখতে পারে কিন্তু পেশির ছিদ্র বন্ধ করে না। দীর্ঘমেয়াদি সমাধানের জন্য সার্জনের মূল্যায়ন প্রয়োজন।',
      },
    ],
    references: [
      {
        title: 'Inguinal Hernia Repair',
        source: 'NHS UK',
        url: 'https://www.nhs.uk/conditions/inguinal-hernia-repair/',
      },
    ],
    relatedArticleSlugs: ['gallstones-symptoms-laparoscopic-surgery', 'appendicitis-emergency-signs-bengali'],
    relatedCalculatorIds: ['bmi', 'whtr'],
  },
  {
    id: 'art-9',
    slug: 'fatty-liver-masld-bengali',
    titleBn: 'ফ্যাটি লিভার (MASLD): কারণ, গ্রেড ও ওষুধ ছাড়াই রিভার্স করার উপায়',
    subtitleEn: 'Fatty Liver Disease (MASLD/NAFLD): Grades, Fibrosis Risk, and Lifestyle Reversal',
    categorySlug: 'liver',
    shortIntroBn:
      'আল্ট্রাসাউন্ড রিপোর্টে "Fatty Liver Grade 1 বা 2" দেখে অনেকেই আতঙ্কিত হন। প্রাথমিক ফ্যাটি লিভার সঠিক খাদ্যাভ্যাস ও ওজন নিয়ন্ত্রণে সম্পূর্ণ ভালো করা সম্ভব।',
    imageAltBn: 'ফ্যাটি লিভার ও যকৃতের সুস্থতা',
    featured: false,
    popular: true,
    readTimeMinutes: 6,
    publishedDate: '2026-11-12',
    lastUpdated: '2026-11-26',
    authorName: 'স্বাস্থ্য দিশা সম্পাদকীয় দল',
    authorRole: 'হেপাটোলজি ও বিপাকীয় স্বাস্থ্য',
    medicalReviewNote: 'EASL-EASD-EASO ও AASLD MASLD নির্দেশিকার আলোকে।',
    keywords: ['ফ্যাটি লিভার', 'লিভার রোগ', 'MASLD', 'fatty liver Bengali'],
    sections: {
      whatIsIt: [
        'যকৃতের কোষে অতিরিক্ত চর্বি (৫%-এর বেশি) জমে গেলে তাকে ফ্যাটি লিভার বলে। মদ্যপান ছাড়া বিপাকীয় কারণে হলে আধুনিক চিকিৎসা বিজ্ঞানে একে MASLD (Metabolic Dysfunction-Associated Steatotic Liver Disease) বলা হয়।',
      ],
      causes: [
        'ইনসুলিন রেজিস্ট্যান্স, পেটের মেদ, ডায়াবেটিস, উচ্চ ট্রাইগ্লিসারাইড এবং অতিরিক্ত চিনি ও ফ্রুক্টোজযুক্ত খাবার।',
      ],
      symptoms: [
        'প্রায়ই কোনো লক্ষণ থাকে না। কারও কারও পেটের ডান উপরের দিকে ভারী ভাব বা ক্লান্তি থাকতে পারে।',
      ],
      riskFactors: [
        'টাইপ-২ ডায়াবেটিস, স্থূলতা, কোলেস্টেরল বেশি থাকা ও পিসিওএস।',
      ],
      diagnosis: [
        'আল্ট্রাসাউন্ড, লিভার ফাংশন টেস্ট (SGPT/ALT, SGOT/AST), FIB-4 স্কোর এবং প্রয়োজনে FibroScan (লিভার শক্ত হয়ে গেছে কি না দেখার জন্য)।',
      ],
      treatmentOptions: [
        '৭–১০% শরীরের ওজন কমানো লিভারের চর্বি ও প্রদাহ কমানোর সবচেয়ে প্রমাণিত উপায়।',
        'চিনি, মিষ্টি পানীয় ও অতিরিক্ত ভাজাপোড়া বাদ দেওয়া এবং সপ্তাহে ১৫০–২০০ মিনিট ব্যায়াম।',
        'ডায়াবেটিস ও কোলেস্টেরল থাকলে চিকিৎসকের নির্দেশিত ওষুধ।',
      ],
      whenToSeeDoctor: [
        'লিভার এনজাইম (SGPT/SGOT) অনেক বেশি থাকলে, জন্ডিস হলে বা পেটে জল জমলে হেপাটোলজিস্টের পরামর্শ নিন।',
      ],
      prevention: [
        'সুষম খাদ্য, মদ্যপান বর্জন এবং নিয়মিত ব্যায়াম। হেপাটাইটিস বি-এর টিকা নেওয়াও লিভার সুরক্ষায় সহায়ক।',
      ],
    },
    faqs: [
      {
        question: 'ফ্যাটি লিভার কি সিরোসিসে রূপ নিতে পারে?',
        answer:
          'সবার ক্ষেত্রে নয়, তবে অবহেলা করলে কিছু মানুষের লিভারে প্রদাহ (MASH) ও ফাইব্রোসিস হয়ে দীর্ঘমেয়াদে সিরোসিস হতে পারে। তাই শুরুতেই জীবনযাত্রা বদলানো জরুরি।',
      },
    ],
    references: [
      {
        title: 'Nonalcoholic Fatty Liver Disease (MASLD)',
        source: 'NIDDK / NIH',
        url: 'https://www.niddk.nih.gov/health-information/liver-disease/nafld-nash',
      },
    ],
    relatedArticleSlugs: ['type-2-diabetes-bengali-guide', 'balanced-bengali-diet-nutrition'],
    relatedCalculatorIds: ['bmi', 'whtr', 'calorie-deficit', 'ldl-cholesterol'],
  },
];
