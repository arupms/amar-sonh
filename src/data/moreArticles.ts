import type { HealthArticle } from '../types/health';

export const ADDITIONAL_ARTICLES: HealthArticle[] = [
  {
    id: 'art-10',
    slug: 'breast-health-awareness-screening',
    titleBn: 'স্তনের চাকা ও স্তন স্বাস্থ্য: কখন দুশ্চিন্তা করবেন ও স্ক্রিনিংয়ের সঠিক নিয়ম',
    subtitleEn: 'Breast Health Awareness: Benign Lumps, Warning Signs, and Mammography Screening',
    categorySlug: 'breast-health',
    shortIntroBn:
      'স্তনে চাকা অনুভব করলেই আতঙ্কিত হবেন না—অধিকাংশ চাকাই ক্যান্সার নয়। তবে প্রাথমিক পর্যায়ে শনাক্তকরণ জীবন রক্ষা করে।',
    imageAltBn: 'স্তন স্বাস্থ্য ও ম্যামোগ্রাফি সচেতনতা',
    featured: false,
    popular: false,
    readTimeMinutes: 5,
    publishedDate: '2026-11-14',
    lastUpdated: '2026-11-26',
    authorName: 'স্বাস্থ্য দিশা সম্পাদকীয় দল',
    authorRole: 'প্রতিরোধমূলক অনকোলজি ও নারী স্বাস্থ্য',
    medicalReviewNote: 'WHO Global Breast Cancer Initiative ও NHS নির্দেশিকার ভিত্তিতে।',
    keywords: ['স্তন স্বাস্থ্য', 'ম্যামোগ্রাফি', 'স্তনের চাকা', 'breast health Bengali'],
    sections: {
      whatIsIt: [
        'স্তনের টিস্যুতে হরমোনের প্রভাবে বা সাধারণ পরিবর্তনে মাঝে মাঝে চাকা বা ব্যথা হতে পারে। এর মধ্যে ফাইব্রোঅ্যাডেনোমা ও সিস্টের মতো নিরীহ (Benign) কারণই বেশি।',
      ],
      causes: [
        'মাসিক চক্রের হরমোনাল ওঠানামা, দুগ্ধনালির সিস্ট, ফাইব্রোঅ্যাডেনোমা বা সংক্রমণ (Mastitis), এবং কিছু ক্ষেত্রে স্তন ক্যান্সার।',
      ],
      symptoms: [
        'স্তনে বা বগলে নতুন ব্যথাহীন শক্ত চাকা, স্তনের চামড়া কমলালেবুর খোসার মতো কুঁচকে যাওয়া, বোঁটা ভেতরে ঢুকে যাওয়া বা বোঁটা থেকে রক্তমিশ্রিত ক্ষরণ।',
      ],
      riskFactors: [
        'বয়স বৃদ্ধি (৪০+ বছর), পরিবারে স্তন বা ডিম্বাশয়ের ক্যান্সারের ইতিহাস, স্থূলতা ও শারীরিক নিষ্ক্রিয়তা।',
      ],
      diagnosis: [
        'ট্রিপল অ্যাসেসমেন্ট: চিকিৎসকের ক্লিনিক্যাল পরীক্ষা, আল্ট্রাসাউন্ড বা ম্যামোগ্রাফি (Mammography), এবং প্রয়োজনে FNAC বা কোর নিডল বায়োপসি।',
      ],
      treatmentOptions: [
        'নিরীহ সিস্ট বা ফাইব্রোঅ্যাডেনোমায় অনেক সময় শুধু পর্যবেক্ষণই যথেষ্ট। ক্যান্সার ধরা পড়লে প্রাথমিক পর্যায়ে সার্জারি ও আধুনিক চিকিৎসায় সম্পূর্ণ আরোগ্যের হার অনেক বেশি।',
      ],
      whenToSeeDoctor: [
        'মাসিক শেষ হওয়ার পরেও স্তনে কোনো নতুন চাকা বা ত্বকের পরিবর্তন ২ সপ্তাহের বেশি স্থায়ী হলে দেরি না করে চিকিৎসকের পরামর্শ নিন।',
      ],
      prevention: [
        'সুস্থ ওজন বজায় রাখুন, নিয়মিত ব্যায়াম করুন, শিশুকে বুকের দুধ পান করান এবং ৪০ বছর পর চিকিৎসকের পরামর্শে নিয়মিত স্ক্রিনিং করান।',
      ],
    },
    faqs: [
      {
        question: 'ম্যামোগ্রাফি কখন করা উচিত?',
        answer:
          'সাধারণ ঝুঁকির নারীদের জন্য ৪০–৪৫ বছর বয়স থেকে চিকিৎসকের পরামর্শ অনুযায়ী নিয়মিত ম্যামোগ্রাফি স্ক্রিনিং শুরু করার সুপারিশ করা হয়; পারিবারিক ঝুঁকি থাকলে আরও আগে শুরু করতে হয়।',
      },
    ],
    references: [
      {
        title: 'Breast Cancer Fact Sheet',
        source: 'World Health Organization (WHO)',
        url: 'https://www.who.int/news-room/fact-sheets/detail/breast-cancer',
      },
    ],
    relatedArticleSlugs: ['pregnancy-care-trimester-guide-bengali'],
    relatedCalculatorIds: ['bmi', 'daily-calories'],
  },
  {
    id: 'art-11',
    slug: 'gerd-acidity-gastritis-bengali',
    titleBn: 'গ্যাস্ট্রিক ও অ্যাসিডিটি (GERD): অ্যান্টাসিডের অপব্যবহার ও বিজ্ঞানসম্মত সমাধান',
    subtitleEn: 'GERD & Gastritis: Why Acid Reflux Happens and Safe Long-Term Management',
    categorySlug: 'digestive-health',
    shortIntroBn:
      'অনেকেই সামান্য বুক জ্বালায় বছরের পর বছর নিজের ইচ্ছামতো গ্যাসের ওষুধ (PPI) খান। অ্যাসিড রিফ্লাক্সের আসল কারণ ও নিরাপদ চিকিৎসা জানুন।',
    imageAltBn: 'হজম স্বাস্থ্য ও অ্যাসিডিটি নিয়ন্ত্রণ',
    featured: false,
    popular: true,
    readTimeMinutes: 6,
    publishedDate: '2026-11-15',
    lastUpdated: '2026-11-26',
    authorName: 'স্বাস্থ্য দিশা সম্পাদকীয় দল',
    authorRole: 'পরিপাকতন্ত্র স্বাস্থ্য শিক্ষা',
    medicalReviewNote: 'ACG ও NHS GERD নির্দেশিকার আলোকে।',
    keywords: ['অ্যাসিডিটি', 'গ্যাস্ট্রিক', 'GERD', 'বুক জ্বালা', 'digestive health Bengali'],
    sections: {
      whatIsIt: [
        'পাকস্থলীর অ্যাসিড বারবার খাদ্যনালিতে (Esophagus) উঠে এসে বুক জ্বালা বা টক ঢেকুর সৃষ্টি করলে তাকে GERD (Gastroesophageal Reflux Disease) বলা হয়।',
      ],
      causes: [
        'খাদ্যনালির নিচের ভালভ (LES) দুর্বল হয়ে যাওয়া, অতিরিক্ত ঝাল-তৈলাক্ত খাবার, খাওয়ার পরপরই শুয়ে পড়া, ধূমপান এবং পেটের স্থূলতা। H. pylori ব্যাকটেরিয়া গ্যাস্ট্রাইটিস ও আলসারের অন্যতম কারণ।',
      ],
      symptoms: [
        'বুক জ্বালা (Heartburn), মুখে টক বা তিতা স্বাদ, পেট ফাঁপা ও গলার কাছে কিছু আটকে থাকার অনুভূতি।',
      ],
      riskFactors: [
        'স্থূলতা, গর্ভাবস্থা, ধূমপান, অতিরিক্ত চা/কফি এবং ব্যথানাশক ওষুধের অতিরিক্ত ব্যবহার।',
      ],
      diagnosis: [
        'লক্ষণের ইতিহাস, প্রয়োজনে H. pylori পরীক্ষা (Stool antigen/Urea breath test) এবং সতর্কতা চিহ্ন থাকলে এন্ডোস্কপি (Endoscopy)।',
      ],
      treatmentOptions: [
        'খাওয়ার অন্তত ২–৩ ঘণ্টা পর শোওয়া, মাথার দিক সামান্য উঁচু রাখা, এবং ছোট ছোট ভাগে খাবার খাওয়া।',
        'চিকিৎসকের নির্ধারিত সময়ের জন্য PPI বা H2 ব্লকার—ডাক্তারের পরামর্শ ছাড়া আজীবন PPI সেবন হাড় ও কিডনির ওপর প্রভাব ফেলতে পারে।',
      ],
      whenToSeeDoctor: [
        'খাবার গিলতে কষ্ট হওয়া, কালো আলকাতরার মতো পায়খানা, রক্তবমি, বা অকারণে ওজন কমে গেলে অবিলম্বে গ্যাস্ট্রোএন্টারোলজিস্ট দেখান। বুকে ব্যথা হলে হৃদরোগ বাতিল করা জরুরি।',
      ],
      prevention: [
        'রাতে হালকা খাবার খান, অতিরিক্ত তেল-মশলা কমান এবং ওজন নিয়ন্ত্রণে রাখুন।',
      ],
    },
    faqs: [
      {
        question: 'খালি পেটে গ্যাসের ক্যাপসুল খাওয়া কি সবসময় নিরাপদ?',
        answer:
          'স্বল্পমেয়াদে চিকিৎসকের পরামর্শে নিরাপদ, তবে পরীক্ষা-নিরীক্ষা ছাড়া বছরের পর বছর খেলে ভিটামিন বি-১২, ম্যাগনেসিয়াম ঘাটতি এবং অন্ত্রের সংক্রমণের ঝুঁকি বাড়তে পারে।',
      },
    ],
    references: [
      {
        title: 'Acid Reflux and GERD',
        source: 'NIDDK / NIH',
        url: 'https://www.niddk.nih.gov/health-information/digestive-diseases/acid-reflux-ger-gerd-adults',
      },
    ],
    relatedArticleSlugs: ['gallstones-symptoms-laparoscopic-surgery', 'balanced-bengali-diet-nutrition'],
    relatedCalculatorIds: ['bmi', 'water-intake'],
  },
  {
    id: 'art-12',
    slug: 'child-ors-hydration-vaccination-bengali',
    titleBn: 'শিশুর ডায়রিয়ায় ওআরএস (ORS) তৈরির সঠিক নিয়ম ও প্রয়োজনীয় টিকাদান',
    subtitleEn: 'Child Health: Proper ORS Preparation in Diarrhea and Essential Immunization',
    categorySlug: 'child-health',
    shortIntroBn:
      'শিশুর ডায়রিয়া বা বমিতে পানিশূন্যতা সবচেয়ে বড় ঝুঁকি। ওআরএস তৈরির সামান্য ভুলেও বিপদ হতে পারে—জানুন সঠিক পরিমাণ ও বিপদচিহ্ন।',
    imageAltBn: 'শিশু স্বাস্থ্য ও ওআরএস সচেতনতা',
    featured: false,
    popular: false,
    readTimeMinutes: 5,
    publishedDate: '2026-11-16',
    lastUpdated: '2026-11-26',
    authorName: 'স্বাস্থ্য দিশা সম্পাদকীয় দল',
    authorRole: 'শিশু স্বাস্থ্য ও প্রতিরোধমূলক শিক্ষা',
    medicalReviewNote: 'WHO/UNICEF ডায়রিয়া ব্যবস্থাপনা ও জাতীয় টিকাদান সূচির আলোকে।',
    keywords: ['শিশু স্বাস্থ্য', 'ওআরএস', 'ডায়রিয়া', 'টিকাদান', 'child health Bengali'],
    sections: {
      whatIsIt: [
        'ডায়রিয়ার সময় শরীর থেকে জল ও প্রয়োজনীয় লবণ (সোডিয়াম, পটাশিয়াম) বেরিয়ে যায়। বিশ্ব স্বাস্থ্য সংস্থা অনুমোদিত লো-অসমোলারিটি ওআরএস (ORS) জীবনরক্ষাকারী চিকিৎসা।',
      ],
      causes: [
        'রোটাভাইরাস, দূষিত জল বা খাবার থেকে ব্যাকটেরিয়া ও পরজীবী সংক্রমণ।',
      ],
      symptoms: [
        'ঘন ঘন পাতলা পায়খানা। পানিশূন্যতার লক্ষণ: অস্থিরতা বা নিস্তেজ ভাব, চোখ বসে যাওয়া, জিভ শুকিয়ে যাওয়া, কান্নায় চোখের জল না থাকা এবং ৬ ঘণ্টা প্রস্রাব না হওয়া।',
      ],
      riskFactors: [
        'নিরাপদ পানীয় জলের অভাব, হাত না ধোওয়া এবং রোটাভাইরাস টিকা না নেওয়া।',
      ],
      diagnosis: [
        'শিশুরোগ বিশেষজ্ঞ শিশুর ত্বকের স্থিতিস্থাপকতা, নাড়ি ও সচেতনতা দেখে পানিশূন্যতার মাত্রা নির্ণয় করেন।',
      ],
      treatmentOptions: [
        '১ প্যাকেট পূর্ণ ওআরএস (সাধারণত ২১ গ্রাম) ঠিক ১ লিটার ফুটানো ও ঠান্ডা করা জলে গুলুন (কখনও অর্ধেক প্যাকেট বা কম জলে গুলবেন না)।',
        'গুলানো ওআরএস ২৪ ঘণ্টার বেশি রাখবেন না। মায়ের বুকের দুধ ও স্বাভাবিক নরম খাবার চালিয়ে যান। চিকিৎসকের পরামর্শে জিঙ্ক সিরাপ/ট্যাবলেট দেওয়া হয়।',
      ],
      whenToSeeDoctor: [
        'শিশু নিস্তেজ হয়ে পড়লে, কোনো তরল পান করতে না পারলে, অনবরত বমি করলে, পায়খানায় রক্ত থাকলে বা ৬ ঘণ্টার বেশি প্রস্রাব না হলে অবিলম্বে হাসপাতালে নিয়ে যান।',
      ],
      prevention: [
        'খাওয়ার আগে ও শৌচাগারের পর সাবান দিয়ে হাত ধোওয়া, ৬ মাস পর্যন্ত শুধু বুকের দুধ এবং সরকারি সূচি অনুযায়ী সকল টিকা সময়মতো দেওয়া।',
      ],
    },
    faqs: [
      {
        question: 'ওআরএস কি গরম জলে মেশানো বা ফোটানো যায়?',
        answer:
          'কখনওই না। ওআরএস-এর গ্লুকোজ ও লবণ নষ্ট হয়ে যেতে পারে। জল আগে ফুটিয়ে পুরোপুরি ঠান্ডা করে তারপর ওআরএস মেশাতে হবে।',
      },
    ],
    references: [
      {
        title: 'Diarrhoeal Disease & ORS Guidelines',
        source: 'World Health Organization (WHO)',
        url: 'https://www.who.int/news-room/fact-sheets/detail/diarrhoeal-disease',
      },
    ],
    relatedArticleSlugs: ['balanced-bengali-diet-nutrition'],
    relatedCalculatorIds: ['water-intake'],
  },
  {
    id: 'art-13',
    slug: 'sleep-hygiene-mental-stress-bengali',
    titleBn: 'অনিদ্রা ও মানসিক চাপ: সুস্থ ঘুমের বৈজ্ঞানিক নিয়ম (Sleep Hygiene) ও মানসিক যত্ন',
    subtitleEn: 'Mental Wellness & Sleep Hygiene: Evidence-Based Strategies for Stress and Insomnia',
    categorySlug: 'mental-wellness',
    shortIntroBn:
      'দীর্ঘদিন অপর্যাপ্ত ঘুম ও মানসিক চাপ হৃদরোগ, ডায়াবেটিস এবং বিষণ্ণতার ঝুঁকি বাড়ায়। ওষুধের বদলে কীভাবে বৈজ্ঞানিক ঘুমের অভ্যাস গড়ে তুলবেন তা জানুন।',
    imageAltBn: 'মানসিক স্বাস্থ্য ও ঘুমের স্বাস্থ্যবিধি',
    featured: false,
    popular: false,
    readTimeMinutes: 5,
    publishedDate: '2026-11-17',
    lastUpdated: '2026-11-26',
    authorName: 'স্বাস্থ্য দিশা সম্পাদকীয় দল',
    authorRole: 'মানসিক স্বাস্থ্য সচেতনতা',
    medicalReviewNote: 'NIMH ও NHS মানসিক স্বাস্থ্য ও ঘুম নির্দেশিকা অনুযায়ী।',
    keywords: ['মানসিক স্বাস্থ্য', 'অনিদ্রা', 'ঘুম', 'উদ্বেগ', 'mental wellness Bengali'],
    sections: {
      whatIsIt: [
        'ঘুমের স্বাস্থ্যবিধি (Sleep Hygiene) বলতে এমন কিছু প্রমাণিত অভ্যাস ও পরিবেশগত নিয়মকে বোঝায় যা শরীরের প্রাকৃতিক সার্কাডিয়ান রিদম (জৈবিক ঘড়ি) ঠিক রেখে গভীর ও নিরবচ্ছিন্ন ঘুম নিশ্চিত করে।',
      ],
      causes: [
        'রাতে ঘুমানোর আগে মোবাইল স্ক্রিনের নীল আলো, অনিয়মিত ঘুমের সময়, অতিরিক্ত ক্যাফেইন এবং অপ্রকাশিত মানসিক উদ্বেগ বা বিষণ্ণতা।',
      ],
      symptoms: [
        'ঘুম আসতে দেরি হওয়া, রাতে বারবার ঘুম ভেঙে যাওয়া, দিনের বেলা ঝিমুনি, খিটখিটে মেজাজ ও মনোযোগের অভাব।',
      ],
      riskFactors: [
        'শিফট ডিউটি, দীর্ঘস্থায়ী কাজের চাপ এবং শারীরিক ব্যায়ামের অভাব।',
      ],
      diagnosis: [
        'টানা ৪ সপ্তাহের বেশি ঘুমের সমস্যা বা দৈনন্দিন কাজে বাধা সৃষ্টি হলে চিকিৎসক থাইরয়েড, স্লিপ অ্যাপনিয়া বা উদ্বেগজনিত কারণ মূল্যায়ন করেন।',
      ],
      treatmentOptions: [
        'প্রতিদিন একই সময়ে ঘুমাতে যাওয়া ও ওঠা (ছুটির দিনেও)।',
        'ঘুমানোর ১ ঘণ্টা আগে মোবাইল/টিভি বন্ধ করা, বিকেল ৩টার পর চা-কফি না খাওয়া, এবং শ্বাস-প্রশ্বাসের ব্যায়াম (Deep breathing)।',
        'প্রয়োজনে CBT-I (Cognitive Behavioral Therapy for Insomnia) সবচেয়ে কার্যকর প্রমাণিত চিকিৎসা।',
      ],
      whenToSeeDoctor: [
        'টানা ২ সপ্তাহের বেশি মন খারাপ থাকা, কোনো কাজে আগ্রহ না পাওয়া, অতিরিক্ত আতঙ্ক বা আত্মহত্যার চিন্তা এলে অবিলম্বে মনোরোগ বিশেষজ্ঞ বা হেল্পলাইনের সাহায্য নিন।',
      ],
      prevention: [
        'দিনের আলোয় অন্তত ২০ মিনিট থাকা, নিয়মিত হাঁটা এবং প্রিয়জনদের সাথে মনের কথা ভাগ করে নেওয়া।',
      ],
    },
    faqs: [
      {
        question: 'প্রাপ্তবয়স্ক মানুষের প্রতিদিন কত ঘণ্টা ঘুম প্রয়োজন?',
        answer:
          'বিশ্ব স্বাস্থ্য সংস্থা ও স্লিপ ফাউন্ডেশনের মতে অধিকাংশ প্রাপ্তবয়স্কের জন্য প্রতি রাতে ৭ থেকে ৯ ঘণ্টা মানসম্মত ঘুম প্রয়োজন।',
      },
    ],
    references: [
      {
        title: 'Mental Health & Stress Management',
        source: 'World Health Organization (WHO)',
        url: 'https://www.who.int/health-topics/mental-health',
      },
    ],
    relatedArticleSlugs: ['hypertension-silent-killer-bengali'],
    relatedCalculatorIds: ['resting-heart-rate', 'heart-rate-zone'],
  },
  {
    id: 'art-14',
    slug: 'fungal-infection-steroid-cream-warning',
    titleBn: 'দাদ ও ছত্রাক সংক্রমণ: স্টেরয়েড মলমের বিপদ ও সঠিক চর্মরোগ চিকিৎসা',
    subtitleEn: 'Fungal Skin Infections (Tinea): Why OTC Steroid Creams Worsen Ringworm',
    categorySlug: 'skin-diseases',
    shortIntroBn:
      'ওষুধের দোকান থেকে না জেনে স্টেরয়েডযুক্ত ক্রিম লাগালে দাদ বা ফাঙ্গাল ইনফেকশন সাময়িক কমে পরে ভয়াবহ আকার ধারণ করে (Tinea Incognito)।',
    imageAltBn: 'ত্বকের ছত্রাক সংক্রমণ ও নিরাপদ চিকিৎসা',
    featured: false,
    popular: false,
    readTimeMinutes: 5,
    publishedDate: '2026-11-19',
    lastUpdated: '2026-11-27',
    authorName: 'স্বাস্থ্য দিশা সম্পাদকীয় দল',
    authorRole: 'চর্মরোগ সচেতনতা',
    medicalReviewNote: 'IADVL ও CDC ফাঙ্গাল ইনফেকশন সতর্কতা অনুযায়ী।',
    keywords: ['দাদ', 'চর্মরোগ', 'ফাঙ্গাল ইনফেকশন', 'স্টেরয়েড ক্রিম', 'skin diseases Bengali'],
    sections: {
      whatIsIt: [
        'ডার্মাটোফাইট নামক ছত্রাক ত্বকের উপরের স্তরে সংক্রমণ ঘটালে গোলাকার চুলকানিযুক্ত লালচে দাগ হয়, যাকে সাধারণত দাদ (Ringworm বা Tinea) বলা হয়।',
      ],
      causes: [
        'ঘাম ও আর্দ্র পরিবেশ, আঁটসাঁট সিন্থেটিক পোশাক এবং সংক্রমিত ব্যক্তির তোয়ালে বা পোশাক ব্যবহার করা।',
      ],
      symptoms: [
        'গোলাকার বা রিং-এর মতো লালচে চুলকানিযুক্ত র‍্যাশ, যার কিনারা একটু উঁচু ও আঁশযুক্ত।',
      ],
      riskFactors: [
        'ডায়াবেটিস, অতিরিক্ত ঘাম এবং স্টেরয়েড-মিশ্রিত কম্বিনেশন ক্রিম ব্যবহার।',
      ],
      diagnosis: [
        'চর্মরোগ বিশেষজ্ঞের (Dermatologist) ক্লিনিক্যাল পরীক্ষা এবং প্রয়োজনে KOH মাউন্ট পরীক্ষা।',
      ],
      treatmentOptions: [
        'চিকিৎসকের পরামর্শে নির্দিষ্ট অ্যান্টি-ফাঙ্গাল ক্রিম ও প্রয়োজনীয় মেয়াদে (সাধারণত ৪–৬ সপ্তাহ) খাওয়ার ওষুধ সম্পূর্ণ কোর্স শেষ করা।',
        'Betamethasone বা Clobetasol-যুক্ত স্টেরয়েড ক্রিম সম্পূর্ণ এড়িয়ে চলুন।',
      ],
      whenToSeeDoctor: [
        'দাগ দ্রুত ছড়িয়ে পড়লে, পুঁজ জমলে বা আগের ক্রিমে না কমলে চর্মরোগ বিশেষজ্ঞ দেখান।',
      ],
      prevention: [
        'ত্বক শুষ্ক ও পরিষ্কার রাখুন, সুতির ঢিলেঢালা পোশাক পরুন এবং ব্যক্তিগত তোয়ালে আলাদা রাখুন।',
      ],
    },
    faqs: [
      {
        question: 'চুলকানি কমে গেলেই কি অ্যান্টি-ফাঙ্গাল ক্রিম বন্ধ করা যাবে?',
        answer:
          'না। চুলকানি কমার পরেও ত্বকের গভীরে ছত্রাক থেকে যায়—তাই চিকিৎসকের বলা সম্পূর্ণ সময় (সাধারণত দাগ মেশার পরও আরও ১–২ সপ্তাহ) ওষুধ চালিয়ে যাওয়া জরুরি।',
      },
    ],
    references: [
      {
        title: 'Ringworm (Tinea) Overview',
        source: 'CDC (Centers for Disease Control and Prevention)',
        url: 'https://www.cdc.gov/ringworm/about/index.html',
      },
    ],
    relatedArticleSlugs: ['type-2-diabetes-bengali-guide'],
    relatedCalculatorIds: ['water-intake'],
  },
  {
    id: 'art-15',
    slug: 'annual-preventive-health-checkup-guide',
    titleBn: 'বয়স অনুযায়ী বার্ষিক হেলথ চেকআপ: ৩০, ৪০ ও ৫০ বছর বয়সে কোন পরীক্ষাগুলো জরুরি?',
    subtitleEn: 'Preventive Health Screening Checklist by Age: Blood Pressure, Sugar, Lipids & Cancer Screening',
    categorySlug: 'preventive-healthcare',
    shortIntroBn:
      'সুস্থ থাকা অবস্থায় বছরে একবার কয়েকটি সহজ ও প্রমাণ-ভিত্তিক স্ক্রিনিং পরীক্ষা করলে বড় রোগ শুরুতেই ধরা পড়ে এবং চিকিৎসার খরচ অনেক কমে যায়।',
    imageAltBn: 'প্রতিরোধমূলক স্বাস্থ্য পরীক্ষা ও বার্ষিক হেলথ চেকআপ',
    featured: false,
    popular: true,
    readTimeMinutes: 6,
    publishedDate: '2026-11-21',
    lastUpdated: '2026-11-28',
    authorName: 'স্বাস্থ্য দিশা সম্পাদকীয় দল',
    authorRole: 'প্রতিরোধমূলক স্বাস্থ্যসেবা',
    medicalReviewNote: 'WHO, USPSTF ও ICMR প্রতিরোধমূলক স্ক্রিনিং নির্দেশিকা অনুযায়ী।',
    keywords: ['হেলথ চেকআপ', 'প্রতিরোধমূলক স্বাস্থ্যসেবা', 'স্ক্রিনিং', 'preventive healthcare Bengali'],
    sections: {
      whatIsIt: [
        'প্রতিরোধমূলক স্ক্রিনিং হলো কোনো রোগের উপসর্গ দেখা দেওয়ার আগেই উচ্চ রক্তচাপ, ডায়াবেটিস, উচ্চ কোলেস্টেরল, কিডনি বা প্রাথমিক ক্যান্সার শনাক্ত করার বিজ্ঞানসম্মত প্রক্রিয়া।',
      ],
      causes: [
        'অসংক্রামক রোগ (NCDs যেমন ডায়াবেটিস, হৃদরোগ, কিডনি রোগ) দীর্ঘদিন নীরবে শরীরে ক্ষতি করে।',
      ],
      symptoms: [
        'প্রতিরোধমূলক পরীক্ষা মূলত উপসর্গবিহীন সুস্থ মানুষের জন্যই প্রযোজ্য।',
      ],
      riskFactors: [
        'বয়স ৩০+, পারিবারিক ইতিহাস, স্থূলতা, ধূমপান এবং মানসিক চাপ।',
      ],
      diagnosis: [
        'প্রতি বছর রক্তচাপ মাপা, প্রতি ১–৩ বছরে Fasting Blood Glucose/HbA1c, লিপিড প্রোফাইল, সিরাম ক্রিয়েটিনিন (eGFR) ও Urine ACR।',
        'নারীদের জন্য ২৫–৩০ বছর পর থেকে জরায়ুমুখ ক্যান্সার স্ক্রিনিং (Pap smear/HPV test) এবং ৪০+ বয়সে ম্যামোগ্রাফি পরামর্শ। পুরুষদের ৫০+ বয়সে চিকিৎসকের সাথে প্রোস্টেট স্ক্রিনিং আলোচনা।',
      ],
      treatmentOptions: [
        'পরীক্ষার রিপোর্ট কোনো অস্বাভাবিকতা দেখালে তা নিয়ে সাধারণ চিকিৎসক (General Physician) বা বিশেষজ্ঞের পরামর্শ অনুযায়ী জীবনযাত্রা ও চিকিৎসা শুরু করা।',
      ],
      whenToSeeDoctor: [
        'রিপোর্ট হাতে পাওয়ার পর কেবল ইন্টারনেটে দেখে সিদ্ধান্ত না নিয়ে চিকিৎসকের সাথে আলোচনা করুন।',
      ],
      prevention: [
        'নিয়মিত টিকাদান (ইনফ্লুয়েঞ্জা, হেপাটাইটিস বি, টিটেনাস, HPV), ধূমপান বর্জন ও দৈনিক ৩০ মিনিট হাঁটা।',
      ],
    },
    faqs: [
      {
        question: 'কোনো অসুবিধা না থাকলেও কি বছরে একবার ব্লাড টেস্ট করা দরকার?',
        answer:
          'হ্যাঁ, বিশেষত ৩০ বছর বয়সের পর বা পারিবারিক ঝুঁকি থাকলে বছরে একবার মৌলিক পরীক্ষা (রক্তচাপ, সুগার, লিপিড, ক্রিয়েটিনিন) করানো অত্যন্ত বুদ্ধিমানের কাজ।',
      },
    ],
    references: [
      {
        title: 'Noncommunicable Diseases & Prevention',
        source: 'World Health Organization (WHO)',
        url: 'https://www.who.int/health-topics/noncommunicable-diseases',
      },
    ],
    relatedArticleSlugs: ['type-2-diabetes-bengali-guide', 'hypertension-silent-killer-bengali', 'kidney-care-ckd-prevention'],
    relatedCalculatorIds: ['bmi', 'blood-pressure', 'diabetes-risk', 'egfr'],
  },
];
