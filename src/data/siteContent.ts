import type { NewsItem, ArticleFaq } from '../types/health';

export const MEDICAL_NEWS: NewsItem[] = [
  {
    id: 'news-1',
    titleBn: 'বিশ্ব স্বাস্থ্য সংস্থা (WHO)-এর নতুন নির্দেশিকা: দৈনিক সোডিয়াম গ্রহণ ৫ গ্রামের নিচে রাখার আহ্বান',
    summaryBn:
      'উচ্চ রক্তচাপ ও হৃদরোগ প্রতিরোধে দক্ষিণ এশিয়ায় কাঁচা লবণ ও প্রক্রিয়াজাত খাবারের ব্যবহার কমানোর ওপর বিশেষ গুরুত্ব দেওয়া হয়েছে।',
    sourceName: 'World Health Organization (WHO)',
    sourceUrl: 'https://www.who.int/news-room/fact-sheets/detail/salt-reduction',
    dateBn: 'নভেম্বর ২০২৬',
    topicBn: 'হৃদরোগ ও পুষ্টি',
  },
  {
    id: 'news-2',
    titleBn: 'ICMR-NIN ভারতীয় খাদ্য নির্দেশিকা: শর্করা কমিয়ে ডাল, সবজি ও প্রোটিন বাড়ানোর সুপারিশ',
    summaryBn:
      'সুষম থালায় চিনি ও আল্ট্রা-প্রসেসড খাবার বাদ দিয়ে স্থানীয় মৌসুমি সবজি, ডাল ও মাছের মাধ্যমে দৈনিক পুষ্টি পূরণের পরামর্শ।',
    sourceName: 'ICMR – National Institute of Nutrition',
    sourceUrl: 'https://www.nin.res.in/',
    dateBn: 'অক্টোবর ২০২৬',
    topicBn: 'পুষ্টি ও ডায়াবেটিস',
  },
  {
    id: 'news-3',
    titleBn: 'কিডনি রোগ নির্ণয়ে ২০২১ CKD-EPI জাতি-নিরপেক্ষ (Race-free) eGFR সমীকরণ ব্যবহারের সুপারিশ',
    summaryBn:
      'বিশ্বব্যাপী KDIGO নির্দেশিকায় আরও নির্ভুল ও ন্যায়সঙ্গত কিডনি কার্যকারিতা মূল্যায়নের জন্য ২০২১ CKD-EPI সূত্রকে মানদণ্ড হিসেবে গ্রহণ করা হয়েছে।',
    sourceName: 'KDIGO / NEJM',
    sourceUrl: 'https://kdigo.org/guidelines/ckd-evaluation-and-management/',
    dateBn: 'অক্টোবর ২০২৬',
    topicBn: 'কিডনি স্বাস্থ্য',
  },
  {
    id: 'news-4',
    titleBn: 'মৌসুমি ডেঙ্গু ও ভাইরাস জ্বর প্রতিরোধে জমে থাকা জল পরিষ্কার ও নিরাপদ প্যারাসিটামল ব্যবহারের সতর্কতা',
    summaryBn:
      'জ্বর হলে চিকিৎসকের পরামর্শ ছাড়া অ্যাসপিরিন বা আইবুপ্রোফেন জাতীয় ব্যথানাশক না খাওয়ার বিষয়ে জনস্বাস্থ্য কর্তৃপক্ষের সতর্কবার্তা।',
    sourceName: 'CDC / National Vector Borne Disease Guidance',
    sourceUrl: 'https://www.cdc.gov/dengue/',
    dateBn: 'নভেম্বর ২০২৬',
    topicBn: 'সাধারণ স্বাস্থ্য',
  },
];

export const GENERAL_FAQS: ArticleFaq[] = [
  {
    question: 'স্বাস্থ্য দিশা (Swasthya Disha) ওয়েবসাইটের তথ্য কি সরাসরি চিকিৎসার বিকল্প?',
    answer:
      'না। স্বাস্থ্য দিশা একটি প্রমাণ-ভিত্তিক চিকিৎসা শিক্ষা ও স্বাস্থ্য সচেতনতামূলক পোর্টাল। এখানকার প্রবন্ধ ও ক্যালকুলেটর শুধুমাত্র শিক্ষামূলক তথ্যের জন্য—ব্যক্তিগত রোগ নির্ণয় বা চিকিৎসার জন্য সর্বদা নিবন্ধিত চিকিৎসকের পরামর্শ নিন।',
  },
  {
    question: 'এখানকার ২৬টি স্বাস্থ্য ক্যালকুলেটর কি নির্ভরযোগ্য?',
    answer:
      'হ্যাঁ, প্রতিটি ক্যালকুলেটরে আন্তর্জাতিকভাবে স্বীকৃত ও বৈধতাপ্রাপ্ত সূত্র (যেমন WHO BMI, Mifflin-St Jeor BMR, 2021 CKD-EPI eGFR, ADAG HbA1c, Friedewald LDL, Naegele’s Rule) ব্যবহার করা হয়েছে এবং প্রতিটি ফলাফলের সাথে সীমাবদ্ধতা ও রেফারেন্স উল্লেখ করা হয়েছে।',
  },
  {
    question: 'স্বাস্থ্য দিশার প্রবন্ধগুলোর তথ্য কোথা থেকে নেওয়া হয়?',
    answer:
      'আমরা বিশ্ব স্বাস্থ্য সংস্থা (WHO), যুক্তরাজ্যের NHS, আমেরিকার CDC, PubMed-এ প্রকাশিত পিয়ার-রিভিউড গবেষণা, ICMR-NIN, ADA, ACC/AHA এবং KDIGO-এর মতো প্রামাণ্য চিকিৎসা নির্দেশিকা অনুসরণ করি।',
  },
  {
    question: 'এই ওয়েবসাইটের মাধ্যমে কি কোনো চিকিৎসকের অ্যাপয়েন্টমেন্ট বা প্রেসক্রিপশন পাওয়া যায়?',
    answer:
      'না, স্বাস্থ্য দিশা কোনো অনলাইন টেলিমেডিসিন বা প্রেসক্রিপশন প্রদানকারী সংস্থা নয়। আমরা শুধুমাত্র সহজ বাংলায় রোগ প্রতিরোধ ও স্বাস্থ্য শিক্ষা প্রচার করি।',
  },
  {
    question: 'জরুরি শারীরিক অসুস্থতায় কী করব?',
    answer:
      'বুকে তীব্র ব্যথা, শ্বাসকষ্ট, অজ্ঞান হয়ে যাওয়া, হঠাৎ কথা জড়িয়ে যাওয়া বা অতিরিক্ত রক্তপাত হলে ইন্টারনেট না খুঁজে অবিলম্বে নিকটস্থ হাসপাতালের জরুরি বিভাগে (Emergency) যোগাযোগ করুন।',
  },
];

export const MEDICAL_SOURCES_DIRECTORY = [
  {
    name: 'World Health Organization (WHO)',
    scope: 'বৈশ্বিক জনস্বাস্থ্য, ডায়াবেটিস, উচ্চ রক্তচাপ, পুষ্টি ও মাতৃস্বাস্থ্য নির্দেশিকা',
    url: 'https://www.who.int/',
  },
  {
    name: 'NHS (National Health Service, UK)',
    scope: 'রোগের লক্ষণ, শল্যচিকিৎসা (পিত্তপাথরি, হার্নিয়া, অ্যাপেনডিসাইটিস) ও রোগী-বান্ধব গাইড',
    url: 'https://www.nhs.uk/conditions/',
  },
  {
    name: 'Centers for Disease Control and Prevention (CDC)',
    scope: 'সংক্রামক ও অসংক্রামক রোগ প্রতিরোধ, টিকাদান ও স্বাস্থ্যকর জীবনধারা',
    url: 'https://www.cdc.gov/',
  },
  {
    name: 'PubMed / National Library of Medicine (NIH)',
    scope: 'পিয়ার-রিভিউড ক্লিনিক্যাল গবেষণা ও বৈধতাপ্রাপ্ত মেডিকেল ক্যালকুলেটর সমীকরণ',
    url: 'https://pubmed.ncbi.nlm.nih.gov/',
  },
  {
    name: 'ICMR – National Institute of Nutrition (NIN)',
    scope: 'ভারতীয় ও দক্ষিণ এশীয় জনগোষ্ঠীর খাদ্য ও পুষ্টি চাহিদার নির্দেশিকা',
    url: 'https://www.nin.res.in/',
  },
  {
    name: 'American Diabetes Association (ADA) & KDIGO',
    scope: 'ডায়াবেটিস (HbA1c/eAG) এবং দীর্ঘমেয়াদি কিডনি রোগ (2021 CKD-EPI eGFR) নির্দেশিকা',
    url: 'https://diabetesjournals.org/care',
  },
];
