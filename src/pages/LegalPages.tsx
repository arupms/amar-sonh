import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { Breadcrumb } from '../components/Breadcrumb';
import { SeoHead } from '../components/SeoHead';

interface LegalPageProps {
  onNavigate: (path: string) => void;
}

const getOrigin = () => (typeof window !== 'undefined' ? window.location.origin : '');

export const MedicalDisclaimerPage: React.FC<LegalPageProps> = ({ onNavigate }) => {
  const origin = getOrigin();
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-8 text-slate-700 leading-relaxed">
      <SeoHead
        title="চিকিৎসা সংক্রান্ত দাবিত্যাগ (Medical Disclaimer) | স্বাস্থ্য দিশা"
        description="স্বাস্থ্য দিশা (Swasthya Disha) পোর্টালের বাংলা ও ইংরেজি চিকিৎসা সংক্রান্ত দাবিত্যাগ ও জরুরি সতর্কবার্তা।"
        path="/medical-disclaimer"
        schema={[
          {
            '@context': 'https://schema.org',
            '@type': 'MedicalWebPage',
            name: 'চিকিৎসা সংক্রান্ত দাবিত্যাগ (Medical Disclaimer)',
            description:
              'স্বাস্থ্য দিশার প্রবন্ধ ও স্বাস্থ্য ক্যালকুলেটর সংক্রান্ত বাংলা ও ইংরেজি চিকিৎসা দাবিত্যাগ এবং জরুরি চিকিৎসা সতর্কবার্তা।',
            inLanguage: 'bn',
            url: `${origin}/medical-disclaimer`,
            publisher: {
              '@type': 'MedicalOrganization',
              name: 'স্বাস্থ্য দিশা (Swasthya Disha)',
            },
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'হোম', item: `${origin}/` },
              {
                '@type': 'ListItem',
                position: 2,
                name: 'চিকিৎসা দাবিত্যাগ',
                item: `${origin}/medical-disclaimer`,
              },
            ],
          },
        ]}
      />
      <Breadcrumb items={[{ label: 'হোম', path: '/' }, { label: 'চিকিৎসা দাবিত্যাগ' }]} onNavigate={onNavigate} />

    <h1 className="text-3xl font-bold text-slate-900 font-display pb-4 border-b border-slate-200">
      চিকিৎসা সংক্রান্ত দাবিত্যাগ (Medical Disclaimer)
    </h1>

    {/* Prominent Emergency Warning */}
    <div className="p-6 bg-rose-50 border border-rose-300 rounded-2xl space-y-2 text-rose-950">
      <div className="flex items-center gap-2 font-bold text-lg text-rose-800">
        <AlertTriangle className="w-6 h-6 shrink-0" />
        <span>জরুরি চিকিৎসা সতর্কতা / Medical Emergency Warning</span>
      </div>
      <p className="text-sm sm:text-base">
        <strong>বাংলা:</strong> বুকে ব্যথা, শ্বাসকষ্ট, অজ্ঞান হয়ে যাওয়া, হঠাৎ কথা জড়িয়ে যাওয়া, শরীরের একপাশ অবশ হওয়া, তীব্র পেট ব্যথা বা অতিরিক্ত রক্তপাতের মতো জরুরি অবস্থায় এই ওয়েবসাইটের তথ্যের অপেক্ষা না করে অবিলম্বে নিকটস্থ হাসপাতালের জরুরি বিভাগে (Emergency) যোগাযোগ করুন।
      </p>
      <p className="text-sm">
        <strong>English:</strong> If you think you may have a medical emergency, call your local emergency services or visit the nearest hospital emergency department immediately. Never delay urgent care because of content read on this website.
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">বাংলা নির্দেশিকা</h2>
        <ul className="list-disc pl-5 space-y-2.5 text-sm sm:text-base">
          <li>এই ওয়েবসাইটের সকল নিবন্ধ, চিত্র ও তথ্য শুধুমাত্র সাধারণ শিক্ষা ও সচেতনতার উদ্দেশ্যে প্রকাশিত।</li>
          <li>এটি কোনো নিবন্ধিত চিকিৎসকের পেশাদার পরামর্শ, রোগ নির্ণয় বা চিকিৎসার বিকল্প নয়।</li>
          <li>এই ওয়েবসাইটে প্রকাশিত কোনো তথ্যের কারণে কখনোই চিকিৎসকের পরামর্শ উপেক্ষা করবেন না বা চিকিৎসা নিতে দেরি করবেন না।</li>
          <li>অনলাইন স্বাস্থ্য ক্যালকুলেটরগুলো কেবল আনুমানিক হিসাব প্রদান করে—এগুলো কোনো ক্লিনিক্যাল ডায়াগনোসিস নয়।</li>
          <li>ব্যক্তিগত চিকিৎসা সংক্রান্ত যেকোনো সিদ্ধান্তের জন্য উপযুক্ত শারীরিক পরীক্ষা ও ক্লিনিক্যাল মূল্যায়ন অপরিহার্য।</li>
          <li>এই ওয়েবসাইট ব্রাউজ করা বা যোগাযোগ ফর্ম ব্যবহার করার মাধ্যমে কোনো চিকিৎসক-রোগী সম্পর্ক (Doctor-Patient Relationship) তৈরি হয় না।</li>
          <li>জরুরি শারীরিক অবস্থায় তাৎক্ষণিক চিকিৎসাসেবা গ্রহণ বাধ্যতামূলক।</li>
          <li>স্বাস্থ্য দিশা কোনো নির্দিষ্ট চিকিৎসা পদ্ধতি বা ফলাফলের নিশ্চয়তা (Guarantee) প্রদান করে না।</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">English Medical Disclaimer</h2>
        <ul className="list-disc pl-5 space-y-2.5 text-sm">
          <li>All content on Swasthya Disha is published strictly for educational and informational purposes only.</li>
          <li>It is not a substitute for professional medical advice, clinical diagnosis, or treatment.</li>
          <li>Never disregard professional medical advice or delay seeking it because of information published on this website.</li>
          <li>Online health calculators provide statistical estimates only and should not be interpreted as a medical diagnosis.</li>
          <li>Individual medical decisions require appropriate clinical assessment by a qualified healthcare professional.</li>
          <li>Browsing this website or submitting a message does not establish a doctor-patient relationship.</li>
          <li>Emergency medical conditions require immediate in-person medical attention.</li>
          <li>We do not guarantee any specific clinical or treatment outcomes.</li>
        </ul>
      </section>
    </div>
  </div>
  );
};

export const PrivacyPolicyPage: React.FC<LegalPageProps> = ({ onNavigate }) => {
  const origin = getOrigin();
  const bnSections = [
    {
      t: '১. আমরা কী তথ্য সংগ্রহ করি (Information Collected)',
      b: 'স্বাস্থ্য দিশা অপ্রয়োজনীয় কোনো সংবেদনশীল মেডিকেল রেকর্ড সংগ্রহ করে না। ক্যালকুলেটরে প্রদত্ত ওজন, উচ্চতা বা বয়সের মতো তথ্য কেবল আপনার ব্রাউজারে তাৎক্ষণিক হিসাবের জন্য ব্যবহৃত হয় এবং সার্ভারে সংরক্ষণ করা হয় না।',
    },
    {
      t: '২. ফর্মের মাধ্যমে প্রদত্ত ব্যক্তিগত তথ্য (Personal Information Submitted Through Forms)',
      b: 'যোগাযোগ ফর্ম বা নিউজলেটার সাবস্ক্রিপশনে আপনি স্বেচ্ছায় যে নাম, ইমেইল ঠিকানা এবং বার্তা প্রদান করেন, কেবল আপনার অনুরোধের উত্তর দিতে বা সম্মতিক্রমে স্বাস্থ্য বার্তা পাঠাতে তা ব্যবহৃত হয়।',
    },
    {
      t: '৩. স্বয়ংক্রিয়ভাবে সংগৃহীত প্রযুক্তিগত তথ্য (Automatically Collected Technical Information)',
      b: 'নিরাপত্তা, সার্ভার কর্মক্ষমতা ও স্প্যাম প্রতিরোধের জন্য সাধারণ সার্ভার লগ (যেমন ব্রাউজারের ধরন, ডিভাইসের স্ক্রিন মাপ ও অনুরোধের সময়) প্রক্রিয়াকৃত হতে পারে।',
    },
    {
      t: '৪. কুকি ও ট্র্যাকিং প্রযুক্তি (Cookies and Tracking Technologies)',
      b: 'সাইটের মৌলিক কার্যকারিতা ও পছন্দের জন্য প্রয়োজনীয় কুকি ব্যবহৃত হতে পারে। বিস্তারিত জানতে আমাদের কুকি নীতি (Cookie Policy) দেখুন।',
    },
    {
      t: '৫. গুগল অ্যানালিটিক্স (Google Analytics)',
      b: 'পাঠকদের পাঠাভ্যাস ও সাইটের পারফরম্যান্স বোঝার জন্য এই ওয়েবসাইটে Google Analytics (GA4: G-KLF6NSBY8P, IP অ্যানোনিমাইজেশনসহ) ব্যবহৃত হয়। এটি কেবল সমষ্টিগত (Aggregated) পরিসংখ্যানের জন্য ব্যবহৃত হয় এবং কোনো ব্যক্তিগত স্বাস্থ্য তথ্য সংরক্ষণ করে না।',
    },
    {
      t: '৬. গুগল অ্যাডসেন্স ও বিজ্ঞাপন অংশীদার (Google AdSense & Advertising Partners)',
      b: 'ভবিষ্যতে বিনামূল্যে স্বাস্থ্য শিক্ষা অব্যাহত রাখতে Google AdSense চালু করা হলে, গুগল ও তার অংশীদাররা প্রাসঙ্গিক বিজ্ঞাপন দেখাতে কুকি ব্যবহার করতে পারে—যার ওপর ব্যবহারকারীর সম্মতি নিয়ন্ত্রণ থাকবে। স্বাস্থ্য দিশা ব্যক্তিগত স্বাস্থ্য বা ক্যালকুলেটর ডেটা কোনো বিজ্ঞাপনদাতার কাছে বিক্রি করে না।',
    },
    {
      t: '৭. সোশ্যাল মিডিয়া ও তৃতীয় পক্ষের লিঙ্ক (Social Media & Third-Party Links)',
      b: 'Facebook, WhatsApp, YouTube বা WHO, NHS, CDC ও PubMed-এর বহিঃসংযোগে ক্লিক করলে সংশ্লিষ্ট ওয়েবসাইটের নিজস্ব গোপনীয়তা নীতি প্রযোজ্য হবে। আমরা আপনার সোশ্যাল অ্যাকাউন্ট থেকে স্বয়ংক্রিয়ভাবে কোনো ডেটা সংগ্রহ করি না।',
    },
    {
      t: '৮. ডেটা সংরক্ষণ, নিরাপত্তা ও ধারণকাল (Data Storage, Security & Retention)',
      b: 'আমাদের ওয়েবসাইট HTTPS এনক্রিপশনের মাধ্যমে পরিচালিত হয়। যোগাযোগের বার্তা বা নিউজলেটার ইমেইল কেবল প্রয়োজনীয় সময় পর্যন্ত বা আপনি আনসাবস্ক্রাইব/মুছে ফেলার অনুরোধ না করা পর্যন্ত সুরক্ষিতভাবে সংরক্ষণ করা হয়।',
    },
    {
      t: '৯. ব্যবহারকারীর অধিকার ও ডেটা মুছে ফেলা (DPDP Act, 2023)',
      b: 'ভারতের Digital Personal Data Protection Act, 2023 অনুসারে আপনার প্রদত্ত ব্যক্তিগত তথ্য জানার, সংশোধন করার, সম্মতি প্রত্যাহার করার এবং তথ্য মুছে ফেলার (Right to Erasure) অধিকার রয়েছে।',
    },
    {
      t: '১০. শিশুদের গোপনীয়তা (Children’s Privacy)',
      b: 'এই ওয়েবসাইট ১৮ বছরের কম বয়সী শিশুদের কাছ থেকে সচেতনভাবে কোনো ব্যক্তিগত তথ্য সংগ্রহ করে না। অভিভাবকের তত্ত্বাবধান ছাড়া শিশুদের তথ্য জমা না দেওয়ার অনুরোধ রইল।',
    },
    {
      t: '১১. নীতিমালার পরিবর্তন ও যোগাযোগ (Updates & Grievance Redressal)',
      b: 'আইনগত বা প্রযুক্তিগত পরিবর্তনের সাথে সামঞ্জস্য রেখে এই গোপনীয়তা নীতি সময়ে সময়ে হালনাগাদ করা হতে পারে। গোপনীয়তা সংক্রান্ত যেকোনো প্রশ্ন বা ডেটা মুছে ফেলার অনুরোধের জন্য আমাদের Contact Us পাতার মাধ্যমে যোগাযোগ করুন।',
    },
  ];

  const enSections = [
    {
      t: '1. Information We Collect & Calculator Privacy',
      b: 'Swasthya Disha does not collect sensitive medical records. All inputs entered into our 26 health calculators (such as weight, height, age, or lab values) are processed locally in your browser for immediate educational estimates and are not stored on our servers.',
    },
    {
      t: '2. Personal Data Submitted Voluntarily',
      b: 'When you use our Contact Us form or subscribe to our newsletter, we collect only the name, email address, and message you voluntarily provide, solely to respond to your inquiry or send consented health education updates.',
    },
    {
      t: '3. Cookies & Google Analytics (GA4)',
      b: 'We use essential technical cookies and Google Analytics (GA4 Measurement ID: G-KLF6NSBY8P with IP anonymization enabled) to understand aggregated readership trends and improve performance. No personal health inputs are shared with analytics.',
    },
    {
      t: '4. Data Sharing & Third-Party Links',
      b: 'We never sell, rent, or trade your personal information. External reference links (WHO, NHS, CDC, PubMed, ICMR) and social sharing buttons are governed by their respective privacy policies.',
    },
    {
      t: '5. Data Security, Retention & Your Rights (DPDP Act 2023)',
      b: 'All traffic is protected via HTTPS encryption. Contact and newsletter records are retained only as long as necessary or until you unsubscribe or request deletion. Under India’s Digital Personal Data Protection Act, 2023, you have the right to access, correct, withdraw consent, and request erasure of your personal data.',
    },
    {
      t: '6. Children’s Privacy & Policy Updates',
      b: 'We do not knowingly collect personal information from individuals under 18 years of age. Updates to this Privacy Policy will be posted on this page with an updated revision date.',
    },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-8 text-slate-700 leading-relaxed text-sm sm:text-base">
      <SeoHead
        title="গোপনীয়তা নীতি (Privacy Policy – DPDP Act 2023) | স্বাস্থ্য দিশা"
        description="স্বাস্থ্য দিশার গোপনীয়তা নীতি (Privacy Policy)—ভারতের Digital Personal Data Protection Act, 2023 অনুযায়ী ডেটা সংগ্রহ, Google Analytics (G-KLF6NSBY8P), কুকি, সংরক্ষণ ও ব্যবহারকারীর অধিকার।"
        path="/privacy-policy"
        schema={[
          {
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: 'গোপনীয়তা নীতি (Privacy Policy — DPDP Act 2023)',
            description:
              'স্বাস্থ্য দিশার গোপনীয়তা নীতি, Google Analytics ব্যবহার এবং DPDP Act 2023 অনুযায়ী ব্যবহারকারীর অধিকার।',
            inLanguage: ['bn', 'en'],
            url: `${origin}/privacy-policy`,
            publisher: {
              '@type': 'MedicalOrganization',
              name: 'স্বাস্থ্য দিশা (Swasthya Disha)',
            },
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'হোম', item: `${origin}/` },
              { '@type': 'ListItem', position: 2, name: 'Privacy Policy (গোপনীয়তা নীতি)', item: `${origin}/privacy-policy` },
            ],
          },
        ]}
      />
      <Breadcrumb items={[{ label: 'হোম', path: '/' }, { label: 'গোপনীয়তা নীতি (Privacy Policy)' }]} onNavigate={onNavigate} />

      <header className="pb-4 border-b border-slate-200 space-y-2">
        <h1 className="text-3xl font-bold text-slate-900 font-display">
          গোপনীয়তা নীতি (Privacy Policy)
        </h1>
        <p className="text-xs text-slate-500">
          সর্বশেষ হালনাগাদ: ডিসেম্বর ২০২৬ (Effective: December 2026) · ভারতীয় Digital Personal Data Protection (DPDP) Act, 2023 অনুসারে প্রণীত
        </p>
      </header>

      <div className="p-4 sm:p-5 bg-sky-50 border border-sky-200 rounded-xl text-sm text-sky-950 space-y-1.5">
        <div className="font-bold text-sky-900">সংক্ষিপ্ত সারসংক্ষেপ (Privacy Summary)</div>
        <p>
          স্বাস্থ্য দিশায় ২৬টি স্বাস্থ্য ক্যালকুলেটরের কোনো তথ্য সার্ভারে সংরক্ষিত হয় না—সব হিসাব কেবল আপনার ব্রাউজারেই হয়। আমরা কখনোই ব্যক্তিগত তথ্য বিক্রি করি না।
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-5">
          <h2 className="text-xl font-bold text-slate-900 border-b border-slate-100 pb-2">
            বাংলা গোপনীয়তা নীতি
          </h2>
          {bnSections.map((sec) => (
            <section key={sec.t} className="space-y-1.5">
              <h3 className="text-base sm:text-lg font-bold text-slate-900">{sec.t}</h3>
              <p className="text-sm sm:text-base">{sec.b}</p>
            </section>
          ))}
        </div>

        <aside className="lg:col-span-5 space-y-5 bg-slate-50 border border-slate-200 rounded-2xl p-6 h-fit">
          <h2 className="text-xl font-bold text-slate-900 border-b border-slate-200 pb-2">
            English Privacy Policy
          </h2>
          {enSections.map((sec) => (
            <section key={sec.t} className="space-y-1">
              <h3 className="text-sm font-bold text-slate-900">{sec.t}</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{sec.b}</p>
            </section>
          ))}

          <div className="pt-3 border-t border-slate-200 flex flex-wrap gap-4 text-xs font-semibold">
            <a
              href="/cookie-policy"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/cookie-policy');
              }}
              className="text-sky-700 hover:underline"
            >
              Cookie Policy →
            </a>
            <a
              href="/terms"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/terms');
              }}
              className="text-sky-700 hover:underline"
            >
              Terms of Use →
            </a>
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact');
              }}
              className="text-sky-700 hover:underline"
            >
              Data / Privacy Request (Contact Us) →
            </a>
          </div>
        </aside>
      </div>
    </div>
  );
};

export const TermsPage: React.FC<LegalPageProps> = ({ onNavigate }) => {
  const origin = getOrigin();
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-5 text-slate-700 leading-relaxed">
      <SeoHead
        title="ব্যবহারের শর্তাবলী (Terms and Conditions) | স্বাস্থ্য দিশা"
        description="স্বাস্থ্য দিশা ওয়েবসাইট ব্যবহারের শর্তাবলী, মেধাস্বত্ব এবং সীমাবদ্ধতা।"
        path="/terms"
        schema={[
          {
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: 'ব্যবহারের শর্তাবলী (Terms and Conditions)',
            description: 'স্বাস্থ্য দিশা ওয়েবসাইট ব্যবহারের শর্তাবলী, শিক্ষামূলক সীমাবদ্ধতা ও আইনি নীতি।',
            inLanguage: 'bn',
            url: `${origin}/terms`,
            publisher: {
              '@type': 'MedicalOrganization',
              name: 'স্বাস্থ্য দিশা (Swasthya Disha)',
            },
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'হোম', item: `${origin}/` },
              { '@type': 'ListItem', position: 2, name: 'ব্যবহারের শর্তাবলী', item: `${origin}/terms` },
            ],
          },
        ]}
      />
      <Breadcrumb items={[{ label: 'হোম', path: '/' }, { label: 'ব্যবহারের শর্তাবলী' }]} onNavigate={onNavigate} />
    <h1 className="text-3xl font-bold text-slate-900 font-display pb-4 border-b border-slate-200">
      ব্যবহারের শর্তাবলী (Terms and Conditions)
    </h1>
    <p>
      স্বাস্থ্য দিশা (Swasthya Disha) ওয়েবসাইট ব্যবহার করার মাধ্যমে আপনি নিম্নলিখিত শর্তাবলী মেনে নিচ্ছেন:
    </p>
    <ul className="list-disc pl-5 space-y-2.5">
      <li>এই পোর্টালের সকল তথ্য ও ক্যালকুলেটর শুধুমাত্র শিক্ষামূলক ব্যবহারের জন্য; কোনো বাণিজ্যিক পুনঃপ্রকাশ বা চিকিৎসা পরামর্শ হিসেবে বিক্রয় নিষিদ্ধ।</li>
      <li>ওয়েবসাইটের তথ্য ব্যবহারের ফলে সৃষ্ট কোনো প্রত্যক্ষ বা পরোক্ষ স্বাস্থ্যগত ক্ষতির জন্য স্বাস্থ্য দিশা দায়ী থাকবে না—যেকোনো চিকিৎসার পূর্বে নিবন্ধিত চিকিৎসকের পরামর্শ বাধ্যতামূলক।</li>
      <li>স্বয়ংক্রিয় স্ক্র্যাপিং, স্প্যাম বা সাইটের নিরাপত্তায় বিঘ্ন ঘটানো বেআইনি।</li>
      <li>এই শর্তাবলী প্রযোজ্য ভারতীয় আইন অনুযায়ী পরিচালিত হবে।</li>
    </ul>
  </div>
  );
};

export const CookiePolicyPage: React.FC<LegalPageProps> = ({ onNavigate }) => {
  const origin = getOrigin();
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-5 text-slate-700 leading-relaxed">
      <SeoHead
        title="কুকি নীতি (Cookie Policy) | স্বাস্থ্য দিশা"
        description="স্বাস্থ্য দিশা ওয়েবসাইটে কুকি ব্যবহারের বিবরণ ও ব্রাউজার থেকে কুকি নিয়ন্ত্রণের উপায়।"
        path="/cookie-policy"
        schema={[
          {
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: 'কুকি নীতি (Cookie Policy)',
            description: 'স্বাস্থ্য দিশা ওয়েবসাইটে কুকি ব্যবহারের বিবরণ ও কুকি নিয়ন্ত্রণের উপায়।',
            inLanguage: 'bn',
            url: `${origin}/cookie-policy`,
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'হোম', item: `${origin}/` },
              { '@type': 'ListItem', position: 2, name: 'কুকি নীতি', item: `${origin}/cookie-policy` },
            ],
          },
        ]}
      />
      <Breadcrumb items={[{ label: 'হোম', path: '/' }, { label: 'কুকি নীতি' }]} onNavigate={onNavigate} />
      <h1 className="text-3xl font-bold text-slate-900 font-display pb-4 border-b border-slate-200">
        কুকি নীতি (Cookie Policy)
      </h1>
      <p>
        কুকি হলো আপনার ব্রাউজারে সংরক্ষিত ছোট টেক্সট ফাইল যা ওয়েবসাইট সঠিকভাবে চলতে সাহায্য করে।
      </p>
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>প্রয়োজনীয় কুকি:</strong> সাইটের নেভিগেশন ও নিরাপত্তা বজায় রাখতে ব্যবহৃত হয়।</li>
        <li><strong>বিশ্লেষণমূলক ও বিজ্ঞাপন কুকি (ভবিষ্যৎ প্রয়োগ):</strong> ভবিষ্যতে Google Analytics বা AdSense যুক্ত হলে ব্রাউজার সেটিংস বা সম্মতি ব্যানারের মাধ্যমে আপনি তা নিয়ন্ত্রণ বা নিষ্ক্রিয় করতে পারবেন।</li>
      </ul>
    </div>
  );
};

export const AffiliateDisclosurePage: React.FC<LegalPageProps> = ({ onNavigate }) => {
  const origin = getOrigin();
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-5 text-slate-700 leading-relaxed">
      <SeoHead
        title="অ্যাফিলিয়েট ডিসক্লোজার (Affiliate Disclosure) | স্বাস্থ্য দিশা"
        description="স্বাস্থ্য দিশার অ্যাফিলিয়েট লিঙ্ক ও নৈতিক স্বচ্ছতা নীতি।"
        path="/affiliate-disclosure"
        schema={[
          {
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: 'অ্যাফিলিয়েট ডিসক্লোজার (Affiliate Disclosure)',
            description: 'স্বাস্থ্য দিশার অ্যাফিলিয়েট লিঙ্ক ও নৈতিক স্বচ্ছতা নীতি।',
            inLanguage: 'bn',
            url: `${origin}/affiliate-disclosure`,
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'হোম', item: `${origin}/` },
              {
                '@type': 'ListItem',
                position: 2,
                name: 'অ্যাফিলিয়েট ডিসক্লোজার',
                item: `${origin}/affiliate-disclosure`,
              },
            ],
          },
        ]}
      />
      <Breadcrumb items={[{ label: 'হোম', path: '/' }, { label: 'অ্যাফিলিয়েট ডিসক্লোজার' }]} onNavigate={onNavigate} />
      <h1 className="text-3xl font-bold text-slate-900 font-display pb-4 border-b border-slate-200">
        অ্যাফিলিয়েট ডিসক্লোজার (Affiliate Disclosure)
      </h1>
      <p>
        স্বাস্থ্য দিশা পাঠকদের জন্য সম্পূর্ণ বিনামূল্যে চিকিৎসা শিক্ষা ও ক্যালকুলেটর সেবা প্রদান করে। সাইট পরিচালনার খরচ বহনের জন্য ভবিষ্যতে কিছু প্রাসঙ্গিক ও প্রমাণিত স্বাস্থ্য-শিক্ষা সামগ্রী বা অনুমোদিত মেডিকেল ডিভাইস (যেমন ডিজিটাল ব্লাড প্রেসার মনিটর বা গ্লুকোমিটার) সংক্রান্ত লিঙ্কে অ্যাফিলিয়েট কমিশন থাকতে পারে—যার ফলে পাঠকের কোনো অতিরিক্ত খরচ হয় না।
      </p>
      <p>
        আমরা কোনো অবৈজ্ঞানিক সাপ্লিমেন্ট বা অনিবন্ধিত ওষুধের অ্যাফিলিয়েট প্রচার করি না এবং অ্যাফিলিয়েট সম্পর্ক কখনোই আমাদের সম্পাদকীয় নিরপেক্ষতাকে প্রভাবিত করে না।
      </p>
    </div>
  );
};

export const AdvertisingPolicyPage: React.FC<LegalPageProps> = ({ onNavigate }) => {
  const origin = getOrigin();
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-5 text-slate-700 leading-relaxed">
      <SeoHead
        title="বিজ্ঞাপন নীতিমালা (Advertising Policy) | স্বাস্থ্য দিশা"
        description="স্বাস্থ্য দিশায় বিজ্ঞাপন এবং সম্পাদকীয় চিকিৎসা বিষয়বস্তুর মধ্যে কঠোর পৃথকীকরণ নীতি।"
        path="/advertising-policy"
        schema={[
          {
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: 'বিজ্ঞাপন ও স্পনসরশিপ নীতিমালা (Advertising Policy)',
            description: 'স্বাস্থ্য দিশায় বিজ্ঞাপন এবং সম্পাদকীয় চিকিৎসা বিষয়বস্তুর মধ্যে কঠোর পৃথকীকরণ নীতি।',
            inLanguage: 'bn',
            url: `${origin}/advertising-policy`,
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'হোম', item: `${origin}/` },
              {
                '@type': 'ListItem',
                position: 2,
                name: 'বিজ্ঞাপন নীতিমালা',
                item: `${origin}/advertising-policy`,
              },
            ],
          },
        ]}
      />
      <Breadcrumb items={[{ label: 'হোম', path: '/' }, { label: 'বিজ্ঞাপন নীতিমালা' }]} onNavigate={onNavigate} />
      <h1 className="text-3xl font-bold text-slate-900 font-display pb-4 border-b border-slate-200">
        বিজ্ঞাপন ও স্পনসরশিপ নীতিমালা (Advertising Policy)
      </h1>
      <ul className="list-disc pl-5 space-y-2.5">
        <li><strong>সুস্পষ্ট পার্থক্য:</strong> প্রতিটি বিজ্ঞাপন (‘বিজ্ঞাপন / Advertisement’ লেবেলযুক্ত) সম্পাদকীয় স্বাস্থ্য প্রবন্ধ থেকে সম্পূর্ণ আলাদা থাকবে।</li>
        <li><strong>সম্পাদকীয় স্বাধীনতা:</strong> কোনো বিজ্ঞাপনদাতা বা স্পনসর আমাদের নিবন্ধের বিষয়বস্তু, ক্যালকুলেটরের ফলাফল বা চিকিৎসা-শিক্ষা পরিবর্তন করতে পারবে না।</li>
        <li><strong>নিষিদ্ধ বিজ্ঞাপন:</strong> তামাক, অ্যালকোহল, অলৌকিক রোগমুক্তির দাবি, এবং অপ্রমাণিত/ক্ষতিকর ওষুধের বিজ্ঞাপন স্বাস্থ্য দিশায় কঠোরভাবে নিষিদ্ধ।</li>
      </ul>
    </div>
  );
};

export const CopyrightPolicyPage: React.FC<LegalPageProps> = ({ onNavigate }) => {
  const origin = getOrigin();
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-5 text-slate-700 leading-relaxed">
      <SeoHead
        title="কপিরাইট নীতি (Copyright Policy) | স্বাস্থ্য দিশা"
        description="স্বাস্থ্য দিশা পোর্টালের কপিরাইট ও মেধাস্বত্ব সুরক্ষা নীতি।"
        path="/copyright-policy"
        schema={[
          {
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: 'কপিরাইট নীতি (Copyright Policy)',
            description: 'স্বাস্থ্য দিশা পোর্টালের কপিরাইট ও মেধাস্বত্ব সুরক্ষা নীতি।',
            inLanguage: 'bn',
            url: `${origin}/copyright-policy`,
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'হোম', item: `${origin}/` },
              { '@type': 'ListItem', position: 2, name: 'কপিরাইট নীতি', item: `${origin}/copyright-policy` },
            ],
          },
        ]}
      />
      <Breadcrumb items={[{ label: 'হোম', path: '/' }, { label: 'কপিরাইট নীতি' }]} onNavigate={onNavigate} />
      <h1 className="text-3xl font-bold text-slate-900 font-display pb-4 border-b border-slate-200">
        কপিরাইট নীতি (Copyright Policy)
      </h1>
      <p>
        © ২০২৬ স্বাস্থ্য দিশা (Swasthya Disha)। এই ওয়েবসাইটে প্রকাশিত সকল মৌলিক বাংলা প্রবন্ধ, ক্যালকুলেটর ইন্টারফেস ও কাঠামো কপিরাইট আইন দ্বারা সুরক্ষিত।
      </p>
      <p>
        ব্যক্তিগত পাঠ বা অবাণিজ্যিক শিক্ষামূলক রেফারেন্সের জন্য স্বাস্থ্য দিশার উৎস উল্লেখ করে লিঙ্ক শেয়ার করা যাবে। তবে লিখিত অনুমতি ছাড়া সম্পূর্ণ নিবন্ধ কপি করে অন্য ওয়েবসাইটে প্রকাশ করা বা বাণিজ্যিকভাবে ব্যবহার করা সম্পূর্ণ নিষিদ্ধ।
      </p>
    </div>
  );
};
