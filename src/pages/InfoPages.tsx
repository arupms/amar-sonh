import React, { useState } from 'react';
import {
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Send,
  CheckCircle2,
  AlertTriangle,
  ShieldCheck,
  BookOpen,
} from 'lucide-react';
import { MEDICAL_NEWS, GENERAL_FAQS, MEDICAL_SOURCES_DIRECTORY } from '../data/siteContent';
import { Breadcrumb } from '../components/Breadcrumb';
import { SeoHead } from '../components/SeoHead';

interface InfoPageProps {
  onNavigate: (path: string) => void;
}

const getOrigin = () => (typeof window !== 'undefined' ? window.location.origin : '');

export const AboutPage: React.FC<InfoPageProps> = ({ onNavigate }) => {
  const origin = getOrigin();
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-8">
      <SeoHead
        title="আমাদের সম্পর্কে (About Us) | স্বাস্থ্য দিশা"
        description="স্বাস্থ্য দিশা (Swasthya Disha) — বাংলাভাষী সাধারণ মানুষ ও রোগীদের জন্য সহজ বাংলায় প্রমাণ-ভিত্তিক চিকিৎসা শিক্ষা ও স্বাস্থ্য ক্যালকুলেটর পোর্টাল।"
        path="/about"
        schema={[
          {
            '@context': 'https://schema.org',
            '@type': 'AboutPage',
            name: 'আমাদের সম্পর্কে: স্বাস্থ্য দিশা (Swasthya Disha)',
            description:
              'স্বাস্থ্য দিশা — ভারত, বাংলাদেশ এবং বিশ্বব্যাপী বাংলাভাষী জনগোষ্ঠীর জন্য প্রমাণ-ভিত্তিক চিকিৎসা শিক্ষা ও ২৬টি স্বাস্থ্য হিসাব ক্যালকুলেটর পোর্টাল।',
            inLanguage: 'bn',
            url: `${origin}/about`,
            mainEntity: {
              '@type': 'MedicalOrganization',
              name: 'স্বাস্থ্য দিশা (Swasthya Disha)',
              alternateName: 'Swasthya Disha',
              slogan: 'সুস্থ থাকুন, সচেতন থাকুন।',
              url: `${origin}/`,
              areaServed: ['IN', 'BD'],
            },
          },
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: 'বাংলা প্রমাণ-ভিত্তিক স্বাস্থ্য শিক্ষা ও ২৬টি স্বাস্থ্য ক্যালকুলেটর',
            serviceType: 'Preventive Healthcare Education & Clinical Health Calculators',
            provider: {
              '@type': 'MedicalOrganization',
              name: 'স্বাস্থ্য দিশা (Swasthya Disha)',
            },
            areaServed: ['IN', 'BD'],
            offers: {
              '@type': 'Offer',
              price: '0',
              priceCurrency: 'INR',
            },
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'হোম', item: `${origin}/` },
              { '@type': 'ListItem', position: 2, name: 'আমাদের সম্পর্কে', item: `${origin}/about` },
            ],
          },
        ]}
      />
      <Breadcrumb items={[{ label: 'হোম', path: '/' }, { label: 'আমাদের সম্পর্কে' }]} onNavigate={onNavigate} />

    <header className="space-y-3 pb-6 border-b border-slate-200">
      <div className="text-xs font-semibold text-sky-700">About Swasthya Disha</div>
      <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 font-display">
        আমাদের সম্পর্কে: স্বাস্থ্য দিশা (Swasthya Disha)
      </h1>
      <p className="text-lg text-emerald-800 font-medium">সুস্থ থাকুন, সচেতন থাকুন।</p>
    </header>

    <div className="space-y-6 text-slate-700 leading-relaxed">
      <p>
        স্বাস্থ্য দিশা (Swasthya Disha) হলো ভারত, বাংলাদেশ এবং বিশ্বব্যাপী বাংলাভাষী জনগোষ্ঠীর জন্য তৈরি একটি প্রমাণ-ভিত্তিক চিকিৎসা শিক্ষা, রোগ সচেতনতা ও প্রতিরোধমূলক স্বাস্থ্যসেবা পোর্টাল।
      </p>
      <h2 className="text-xl font-bold text-slate-900">আমাদের উদ্দেশ্য ও লক্ষ্য</h2>
      <p>
        ইন্টারনেটে বাংলা ভাষায় অনেক সময় যাচাইবিহীন বা অতিরঞ্জিত চিকিৎসা তথ্য পাওয়া যায়, যা সাধারণ মানুষের মধ্যে অহেতুক ভয় বা ভুল সিদ্ধান্তের জন্ম দেয়। আমাদের লক্ষ্য হলো বিশ্ব স্বাস্থ্য সংস্থা (WHO), যুক্তরাজ্যের NHS, আমেরিকার CDC, PubMed-এ প্রকাশিত গবেষণা এবং ICMR-NIN-এর মতো প্রামাণ্য চিকিৎসা নির্দেশিকাগুলোর মূল বক্তব্য সহজ বাংলায় ও প্রয়োজনীয় ইংরেজি পরিভাষাসহ উপস্থাপন করা।
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
        <div className="p-5 bg-sky-50 border border-sky-200 rounded-xl">
          <h3 className="font-bold text-slate-900 mb-1.5">১৮টি স্বতন্ত্র স্বাস্থ্য বিভাগ</h3>
          <p className="text-sm text-slate-600">
            সাধারণ স্বাস্থ্য, সার্জারি (হার্নিয়া, পিত্তপাথরি, অ্যাপেনডিসাইটিস), ডায়াবেটিস, হৃদরোগ, কিডনি, লিভার, নারী-পুরুষ ও শিশু স্বাস্থ্য এবং মানসিক সুস্থতা।
          </p>
        </div>
        <div className="p-5 bg-emerald-50 border border-emerald-200 rounded-xl">
          <h3 className="font-bold text-slate-900 mb-1.5">২৬টি বৈধ স্বাস্থ্য ক্যালকুলেটর</h3>
          <p className="text-sm text-slate-600">
            কোনো মনগড়া হিসাব নয়—প্রতিটি ক্যালকুলেটরে আন্তর্জাতিকভাবে স্বীকৃত ক্লিনিক্যাল সূত্র, প্রযোজ্য জনগোষ্ঠী ও সীমাবদ্ধতা স্পষ্টভাবে উল্লেখ করা হয়েছে।
          </p>
        </div>
      </div>

      <h2 className="text-xl font-bold text-slate-900 pt-2">স্বচ্ছতা ও নীতিগত অঙ্গীকার</h2>
      <p>
        আমরা কোনো ভুয়া চিকিৎসকের নাম, কাল্পনিক রিভিউ বা অলৌকিক নিরাময়ের দাবি প্রকাশ করি না। আমাদের ওয়েবসাইটের কোনো বিজ্ঞাপন বা স্পনসরশিপ সম্পাদকীয় চিকিৎসা তথ্যকে প্রভাবিত করে না।
      </p>
      <div className="flex flex-wrap gap-4 pt-2 text-sm">
        <button type="button" onClick={() => onNavigate('/editorial-policy')} className="text-sky-700 font-semibold hover:underline cursor-pointer">
          সম্পাদকীয় নীতিমালা →
        </button>
        <button type="button" onClick={() => onNavigate('/medical-review-policy')} className="text-sky-700 font-semibold hover:underline cursor-pointer">
          চিকিৎসা পর্যালোচনা নীতি →
        </button>
        <button type="button" onClick={() => onNavigate('/references')} className="text-sky-700 font-semibold hover:underline cursor-pointer">
          তথ্যসূত্র ও উৎস →
        </button>
      </div>
    </div>
  </div>
  );
};

export const ContactPage: React.FC<InfoPageProps> = ({ onNavigate }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('সাধারণ স্বাস্থ্য বিষয়ক প্রশ্ন');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState(''); // Spam trap
  const [captchaAns, setCaptchaAns] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) return; // Bot trap
    if (captchaAns.trim() !== '8') {
      setStatus('error');
      setFeedback('স্প্যাম সুরক্ষা যাচাই ব্যর্থ হয়েছে: ৫ + ৩ = ৮ লিখুন।');
      return;
    }
    if (!name.trim() || !email.trim() || message.trim().length < 10) {
      setStatus('error');
      setFeedback('অনুগ্রহ করে নাম, বৈধ ইমেইল এবং অন্তত ১০ অক্ষরের বার্তা লিখুন।');
      return;
    }
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, topic, message, honeypot, captchaAns }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed');
      setStatus('success');
      setFeedback('আপনার বার্তাটি সফলভাবে গৃহীত হয়েছে। স্বাস্থ্য দিশা সম্পাদকীয় দল শীঘ্রই উত্তর দেবে।');
      setName('');
      setEmail('');
      setMessage('');
      setCaptchaAns('');
    } catch {
      setStatus('error');
      setFeedback('বার্তা পাঠাতে সমস্যা হয়েছে। অনুগ্রহ করে পরে আবার চেষ্টা করুন।');
    }
  };

  const origin = getOrigin();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-8">
      <SeoHead
        title="যোগাযোগ (Contact Us) | স্বাস্থ্য দিশা"
        description="স্বাস্থ্য দিশা সম্পাদকীয় দলের সাথে যোগাযোগ করুন—মতামত, তথ্য সংশোধন বা শিক্ষামূলক পরামর্শ পাঠান।"
        path="/contact"
        schema={[
          {
            '@context': 'https://schema.org',
            '@type': 'ContactPage',
            name: 'যোগাযোগ করুন — স্বাস্থ্য দিশা',
            description:
              'স্বাস্থ্য দিশা সম্পাদকীয় দলের সাথে যোগাযোগ, তথ্য সংশোধন ও DPDP Act ডেটা অনুরোধ পাতা।',
            inLanguage: 'bn',
            url: `${origin}/contact`,
            mainEntity: {
              '@type': 'MedicalOrganization',
              name: 'স্বাস্থ্য দিশা (Swasthya Disha)',
              url: `${origin}/`,
              contactPoint: {
                '@type': 'ContactPoint',
                contactType: 'Editorial and Reader Support',
                availableLanguage: ['Bengali', 'English'],
                url: `${origin}/contact`,
              },
            },
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'হোম', item: `${origin}/` },
              { '@type': 'ListItem', position: 2, name: 'যোগাযোগ', item: `${origin}/contact` },
            ],
          },
        ]}
      />
      <Breadcrumb items={[{ label: 'হোম', path: '/' }, { label: 'যোগাযোগ' }]} onNavigate={onNavigate} />

      <header className="space-y-2 pb-6 border-b border-slate-200">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 font-display">যোগাযোগ করুন</h1>
        <p className="text-slate-600">
          বিষয়বস্তু সম্পর্কিত মতামত, ত্রুটি সংশোধনের অনুরোধ বা সাধারণ অনুসন্ধানের জন্য নিচের ফর্মটি ব্যবহার করুন।
        </p>
      </header>

      <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl flex items-start gap-3 text-sm text-rose-950">
        <AlertTriangle className="w-5 h-5 text-rose-700 shrink-0 mt-0.5" />
        <div>
          <strong>গুরুত্বপূর্ণ সতর্কতা:</strong> অনুগ্রহ করে এই ফর্মে ব্যক্তিগত সংবেদনশীল মেডিকেল রিপোর্ট বা জরুরি রোগের বিবরণ পাঠাবেন না। এটি কোনো চিকিৎসা পরামর্শ কেন্দ্র নয়—জরুরি অবস্থায় নিকটস্থ হাসপাতালে যান।
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5">
        {/* Hidden Honeypot against automated spam */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="website-field">Website</label>
          <input
            id="website-field"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="c-name" className="block text-sm font-medium text-slate-800 mb-1.5">
              আপনার নাম *
            </label>
            <input
              id="c-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:border-sky-600 outline-none"
            />
          </div>
          <div>
            <label htmlFor="c-email" className="block text-sm font-medium text-slate-800 mb-1.5">
              ইমেইল ঠিকানা *
            </label>
            <input
              id="c-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:border-sky-600 outline-none"
            />
          </div>
        </div>

        <div>
          <label htmlFor="c-topic" className="block text-sm font-medium text-slate-800 mb-1.5">
            যোগাযোগের বিষয়
          </label>
          <select
            id="c-topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:border-sky-600 outline-none bg-white"
          >
            <option>সাধারণ স্বাস্থ্য বিষয়ক প্রশ্ন</option>
            <option>প্রবন্ধের তথ্য সংশোধন / মতামত</option>
            <option>ক্যালকুলেটর সংক্রান্ত প্রশ্ন</option>
            <option>বিজ্ঞাপন ও নৈতিক স্পনসরশিপ</option>
            <option>ডেটা মুছে ফেলার অনুরোধ (DPDP Act)</option>
          </select>
        </div>

        <div>
          <label htmlFor="c-msg" className="block text-sm font-medium text-slate-800 mb-1.5">
            বার্তা *
          </label>
          <textarea
            id="c-msg"
            rows={5}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="আপনার বার্তা লিখুন (ব্যক্তিগত মেডিকেল রিপোর্ট দেবেন না)..."
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:border-sky-600 outline-none"
          />
        </div>

        <div className="max-w-xs">
          <label htmlFor="c-captcha" className="block text-sm font-medium text-slate-800 mb-1.5">
            স্প্যাম সুরক্ষা যাচাই: ৫ + ৩ কত হয়? *
          </label>
          <input
            id="c-captcha"
            type="number"
            required
            value={captchaAns}
            onChange={(e) => setCaptchaAns(e.target.value)}
            placeholder="উত্তর লিখুন"
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:border-sky-600 outline-none font-mono-tabular"
          />
        </div>

        {status === 'success' && (
          <div className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-lg text-sm flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{feedback}</span>
          </div>
        )}
        {status === 'error' && (
          <div className="p-3.5 bg-rose-50 border border-rose-200 text-rose-900 rounded-lg text-sm">
            {feedback}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="submit"
            disabled={status === 'sending'}
            className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors cursor-pointer"
          >
            <Send className="w-4 h-4" />
            বার্তা পাঠান
          </button>
          <p className="text-xs text-slate-500">
            বার্তা পাঠানোর মাধ্যমে আপনি আমাদের{' '}
            <a
              href="/privacy-policy"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/privacy-policy');
              }}
              className="text-sky-700 underline hover:text-sky-800"
            >
              গোপনীয়তা নীতি (Privacy Policy)
            </a>{' '}
            মেনে নিচ্ছেন।
          </p>
        </div>
      </form>
    </div>
  );
};

export const NewsPage: React.FC<InfoPageProps> = ({ onNavigate }) => {
  const origin = getOrigin();
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-8">
      <SeoHead
        title="চিকিৎসা সংবাদ ও জনস্বাস্থ্য আপডেট | স্বাস্থ্য দিশা"
        description="WHO, ICMR, KDIGO ও CDC-এর সর্বশেষ জনস্বাস্থ্য নির্দেশিকা এবং চিকিৎসা আপডেট বাংলায় পড়ুন।"
        path="/news"
        schema={[
          {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: 'চিকিৎসা সংবাদ ও জনস্বাস্থ্য আপডেট',
            description:
              'WHO, ICMR, KDIGO ও CDC-এর সর্বশেষ জনস্বাস্থ্য নির্দেশিকা এবং চিকিৎসা আপডেট।',
            inLanguage: 'bn',
            url: `${origin}/news`,
          },
          {
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name: 'জনস্বাস্থ্য ও চিকিৎসা নির্দেশিকা সংবাদ',
            numberOfItems: MEDICAL_NEWS.length,
            itemListElement: MEDICAL_NEWS.map((item, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              item: {
                '@type': 'NewsArticle',
                headline: item.titleBn,
                description: item.summaryBn,
                articleSection: item.topicBn,
                inLanguage: 'bn',
                url: item.sourceUrl,
                publisher: {
                  '@type': 'Organization',
                  name: item.sourceName,
                },
              },
            })),
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'হোম', item: `${origin}/` },
              { '@type': 'ListItem', position: 2, name: 'চিকিৎসা সংবাদ', item: `${origin}/news` },
            ],
          },
        ]}
      />
      <Breadcrumb items={[{ label: 'হোম', path: '/' }, { label: 'চিকিৎসা সংবাদ' }]} onNavigate={onNavigate} />

    <header className="space-y-2 pb-6 border-b border-slate-200">
      <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 font-display">
        চিকিৎসা সংবাদ ও জনস্বাস্থ্য আপডেট
      </h1>
      <p className="text-slate-600">
        আন্তর্জাতিক ও জাতীয় স্বাস্থ্য সংস্থার সাম্প্রতিক নির্দেশিকা এবং রোগ প্রতিরোধমূলক আপডেট।
      </p>
    </header>

    <div className="space-y-5">
      {MEDICAL_NEWS.map((item) => (
        <article
          key={item.id}
          className="p-6 bg-white border border-slate-200 rounded-xl space-y-2.5"
        >
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span className="font-semibold text-sky-700">{item.topicBn}</span>
            <span aria-hidden="true">·</span>
            <span>{item.dateBn}</span>
            <span aria-hidden="true">·</span>
            <span>উৎস: {item.sourceName}</span>
          </div>
          <h2 className="text-xl font-bold text-slate-900">{item.titleBn}</h2>
          <p className="text-sm text-slate-600 leading-relaxed">{item.summaryBn}</p>
          <div className="pt-1">
            <a
              href={item.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-sky-700 hover:underline"
            >
              মূল সংস্থা ও নির্দেশিকা দেখুন <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </article>
      ))}
    </div>
  </div>
  );
};

export const FaqPage: React.FC<InfoPageProps> = ({ onNavigate }) => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const origin = getOrigin();
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-8">
      <SeoHead
        title="সচরাচর জিজ্ঞাসিত প্রশ্ন (FAQ) | স্বাস্থ্য দিশা"
        description="স্বাস্থ্য দিশা পোর্টাল, ক্যালকুলেটর নির্ভরযোগ্যতা, চিকিৎসা তথ্যসূত্র এবং জরুরি সতর্কতা সম্পর্কিত সাধারণ প্রশ্নোত্তর।"
        path="/faq"
        schema={[
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            name: 'সচরাচর জিজ্ঞাসিত প্রশ্ন (FAQ) — স্বাস্থ্য দিশা',
            inLanguage: 'bn',
            url: `${origin}/faq`,
            mainEntity: GENERAL_FAQS.map((f) => ({
              '@type': 'Question',
              name: f.question,
              acceptedAnswer: { '@type': 'Answer', text: f.answer },
            })),
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'হোম', item: `${origin}/` },
              { '@type': 'ListItem', position: 2, name: 'জিজ্ঞাসিত প্রশ্ন (FAQ)', item: `${origin}/faq` },
            ],
          },
        ]}
      />
      <Breadcrumb items={[{ label: 'হোম', path: '/' }, { label: 'জিজ্ঞাসিত প্রশ্ন (FAQ)' }]} onNavigate={onNavigate} />

      <header className="space-y-2 pb-6 border-b border-slate-200">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 font-display">
          সচরাচর জিজ্ঞাসিত প্রশ্ন (FAQ)
        </h1>
        <p className="text-slate-600">
          স্বাস্থ্য দিশার প্রবন্ধ, ক্যালকুলেটর ও ব্যবহারবিধি নিয়ে পাঠকদের সাধারণ প্রশ্ন ও উত্তর।
        </p>
      </header>

      <div className="space-y-3">
        {GENERAL_FAQS.map((faq, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={idx} className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-bold text-slate-900 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <span>{faq.question}</span>
                {isOpen ? (
                  <ChevronUp className="w-5 h-5 text-sky-700 shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                )}
              </button>
              {isOpen && (
                <div className="px-5 pb-5 text-sm text-slate-700 leading-relaxed border-t border-slate-100 pt-3">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const EditorialPolicyPage: React.FC<InfoPageProps> = ({ onNavigate }) => {
  const origin = getOrigin();
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-6 text-slate-700 leading-relaxed">
      <SeoHead
        title="সম্পাদকীয় নীতিমালা (Editorial Policy) | স্বাস্থ্য দিশা"
        description="স্বাস্থ্য দিশায় কীভাবে চিকিৎসা বিষয় নির্বাচন, সহজ বাংলায় উপস্থাপন, সংশোধন ও বিজ্ঞাপন থেকে স্বতন্ত্রতা বজায় রাখা হয়।"
        path="/editorial-policy"
        schema={[
          {
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: 'সম্পাদকীয় নীতিমালা (Editorial Policy)',
            description:
              'স্বাস্থ্য দিশার প্রমাণ-ভিত্তিক চিকিৎসা বিষয় নির্বাচন, ভাষার সহজবোধ্যতা, সম্পাদকীয় স্বাধীনতা এবং ত্রুটি সংশোধন নীতি।',
            inLanguage: 'bn',
            url: `${origin}/editorial-policy`,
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
              { '@type': 'ListItem', position: 2, name: 'সম্পাদকীয় নীতিমালা', item: `${origin}/editorial-policy` },
            ],
          },
        ]}
      />
      <Breadcrumb items={[{ label: 'হোম', path: '/' }, { label: 'সম্পাদকীয় নীতিমালা' }]} onNavigate={onNavigate} />

    <h1 className="text-3xl font-bold text-slate-900 font-display pb-4 border-b border-slate-200">
      সম্পাদকীয় নীতিমালা (Editorial Policy)
    </h1>

    <section className="space-y-2">
      <h2 className="text-xl font-bold text-slate-900">১. প্রমাণ-ভিত্তিক বিষয়বস্তু</h2>
      <p>
        স্বাস্থ্য দিশায় প্রকাশিত প্রতিটি নিবন্ধ কেবল স্বীকৃত আন্তর্জাতিক ও জাতীয় চিকিৎসা নির্দেশিকা (WHO, NHS, CDC, PubMed, ICMR, ADA, ACC/AHA, KDIGO) থেকে সংকলিত তথ্যের ওপর ভিত্তি করে লেখা হয়। কোনো অপ্রমাণিত ঘরোয়া টোটকা বা অলৌকিক চিকিৎসার দাবি প্রকাশ করা হয় না।
      </p>
    </section>

    <section className="space-y-2">
      <h2 className="text-xl font-bold text-slate-900">২. ভাষা ও সহজবোধ্যতা</h2>
      <p>
        সাধারণ পাঠক যেন সহজে বুঝতে পারেন সেজন্য মূল ব্যাখ্যা সহজ ও প্রাঞ্জল বাংলায় লেখা হয়, এবং ডাক্তারের প্রেসক্রিপশন বা রিপোর্ট চিনতে সহায়তার জন্য প্রয়োজনীয় ইংরেজি মেডিকেল পরিভাষা বন্ধনীতে রাখা হয়।
      </p>
    </section>

    <section className="space-y-2">
      <h2 className="text-xl font-bold text-slate-900">৩. সম্পাদকীয় স্বাধীনতা</h2>
      <p>
        ভবিষ্যতের বিজ্ঞাপন (Google AdSense) বা স্পনসরশিপ থেকে আমাদের সম্পাদকীয় সিদ্ধান্ত সম্পূর্ণ স্বাধীন থাকবে। কোনো স্পনসর বা অ্যাফিলিয়েট লিঙ্ক আমাদের চিকিৎসা সংক্রান্ত বক্তব্য বা সুপারিশকে প্রভাবিত করতে পারবে না।
      </p>
    </section>

    <section className="space-y-2">
      <h2 className="text-xl font-bold text-slate-900">৪. ত্রুটি সংশোধন নীতি</h2>
      <p>
        চিকিৎসা বিজ্ঞানের নতুন নির্দেশিকা প্রকাশিত হলে বা পাঠক কোনো তথ্যে ত্রুটি চিহ্নিত করলে আমরা দ্রুত তা যাচাই করে নিবন্ধ হালনাগাদ করি এবং ‘হালনাগাদের তারিখ’ প্রদর্শন করি।
      </p>
    </section>
  </div>
  );
};

export const MedicalReviewPolicyPage: React.FC<InfoPageProps> = ({ onNavigate }) => {
  const origin = getOrigin();
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-6 text-slate-700 leading-relaxed">
      <SeoHead
        title="চিকিৎসা পর্যালোচনা নীতি (Medical Review Policy) | স্বাস্থ্য দিশা"
        description="স্বাস্থ্য দিশার প্রবন্ধ ও ২৬টি ক্যালকুলেটরের বৈজ্ঞানিক যাচাই প্রক্রিয়া ও উৎস মানদণ্ড।"
        path="/medical-review-policy"
        schema={[
          {
            '@context': 'https://schema.org',
            '@type': 'MedicalWebPage',
            name: 'চিকিৎসা পর্যালোচনা নীতি (Medical Review Policy)',
            description:
              'স্বাস্থ্য দিশার প্রবন্ধ ও ২৬টি ক্যালকুলেটরের বৈজ্ঞানিক যাচাই প্রক্রিয়া, সূত্র নিরীক্ষা ও বিপদচিহ্ন যাচাই মানদণ্ড।',
            inLanguage: 'bn',
            url: `${origin}/medical-review-policy`,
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
                name: 'চিকিৎসা পর্যালোচনা নীতি',
                item: `${origin}/medical-review-policy`,
              },
            ],
          },
        ]}
      />
      <Breadcrumb items={[{ label: 'হোম', path: '/' }, { label: 'চিকিৎসা পর্যালোচনা নীতি' }]} onNavigate={onNavigate} />

    <h1 className="text-3xl font-bold text-slate-900 font-display pb-4 border-b border-slate-200">
      চিকিৎসা পর্যালোচনা নীতি (Medical Review Policy)
    </h1>

    <div className="p-5 bg-sky-50 border border-sky-200 rounded-xl flex items-start gap-3">
      <ShieldCheck className="w-6 h-6 text-sky-700 shrink-0 mt-0.5" />
      <p className="text-sm text-slate-800">
        স্বাস্থ্য দিশা Google-এর YMYL (Your Money Your Life) এবং Healthcare তথ্য-মানদণ্ড অনুসরণ করে। আমরা কখনোই কাল্পনিক ডাক্তার বা ভুয়া যোগ্যতা প্রদর্শন করি না; প্রতিটি প্রবন্ধের নিচে ব্যবহৃত সরকারি ও আন্তর্জাতিক চিকিৎসা উৎসের সরাসরি লিঙ্ক যুক্ত থাকে।
      </p>
    </div>

    <section className="space-y-2">
      <h2 className="text-xl font-bold text-slate-900">যাচাইকরণের ধাপসমূহ</h2>
      <ul className="list-disc pl-5 space-y-2">
        <li>
          <strong>ধাপ ১ — প্রাথমিক উৎস নির্বাচন:</strong> পিয়ার-রিভিউড জার্নাল (PubMed) এবং সরকারি জনস্বাস্থ্য সংস্থা (WHO, NHS, CDC, ICMR)।
        </li>
        <li>
          <strong>ধাপ ২ — ক্যালকুলেটর সূত্র নিরীক্ষা:</strong> কোনো অনুমাননির্ভর সূত্র নয়; প্রতিটি ক্যালকুলেটরে প্রকাশিত ও ক্লিনিক্যালি বৈধ সমীকরণ (যেমন ২০২১ CKD-EPI, Mifflin-St Jeor, Friedewald) এবং তার সীমাবদ্ধতা যুক্ত করা হয়।
        </li>
        <li>
          <strong>ধাপ ৩ — বিপদচিহ্ন ও রেড-ফ্ল্যাগ যাচাই:</strong> প্রতিটি রোগের প্রবন্ধে ‘কখন জরুরি ডাক্তার দেখাবেন’ অংশটি বাধ্যতামূলকভাবে অন্তর্ভুক্ত থাকে।
        </li>
        <li>
          <strong>ধাপ ৪ — পর্যায়ক্রমিক পুনঃপর্যালোচনা:</strong> প্রতি ৬–১২ মাসে মূল নির্দেশিকাগুলোর সাথে প্রবন্ধের তথ্য মিলিয়ে দেখা হয়।
        </li>
      </ul>
    </section>
  </div>
  );
};

export const ReferencesPage: React.FC<InfoPageProps> = ({ onNavigate }) => {
  const origin = getOrigin();
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-8">
      <SeoHead
        title="তথ্যসূত্র ও চিকিৎসা উৎস (References & Sources) | স্বাস্থ্য দিশা"
        description="স্বাস্থ্য দিশার প্রবন্ধ ও স্বাস্থ্য ক্যালকুলেটর তৈরিতে ব্যবহৃত WHO, NHS, CDC, PubMed, ICMR, ADA ও KDIGO-এর তালিকা।"
        path="/references"
        schema={[
          {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: 'তথ্যসূত্র ও প্রামাণ্য চিকিৎসা উৎস',
            description:
              'WHO, NHS, CDC, PubMed, ICMR, ADA ও KDIGO-সহ প্রামাণ্য চিকিৎসা উৎসের তালিকা।',
            inLanguage: 'bn',
            url: `${origin}/references`,
          },
          {
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name: 'প্রামাণ্য চিকিৎসা ও জনস্বাস্থ্য উৎস',
            numberOfItems: MEDICAL_SOURCES_DIRECTORY.length,
            itemListElement: MEDICAL_SOURCES_DIRECTORY.map((src, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              item: {
                '@type': 'MedicalOrganization',
                name: src.name,
                description: src.scope,
                url: src.url,
              },
            })),
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'হোম', item: `${origin}/` },
              { '@type': 'ListItem', position: 2, name: 'তথ্যসূত্র ও উৎস', item: `${origin}/references` },
            ],
          },
        ]}
      />
      <Breadcrumb items={[{ label: 'হোম', path: '/' }, { label: 'তথ্যসূত্র ও উৎস' }]} onNavigate={onNavigate} />

    <header className="space-y-2 pb-6 border-b border-slate-200">
      <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 font-display">
        তথ্যসূত্র ও প্রামাণ্য চিকিৎসা উৎস
      </h1>
      <p className="text-slate-600">
        স্বাস্থ্য দিশায় প্রকাশিত সকল নিবন্ধ এবং ২৬টি ক্যালকুলেটর নিচের স্বীকৃত বৈশ্বিক ও জাতীয় চিকিৎসা প্রতিষ্ঠানের নির্দেশিকার ওপর ভিত্তি করে তৈরি।
      </p>
    </header>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      {MEDICAL_SOURCES_DIRECTORY.map((src) => (
        <div key={src.name} className="p-6 bg-white border border-slate-200 rounded-xl space-y-2.5">
          <div className="flex items-center gap-2 text-sky-800 font-bold text-lg">
            <BookOpen className="w-5 h-5 shrink-0" />
            <h2>{src.name}</h2>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed">{src.scope}</p>
          <a
            href={src.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-semibold text-sky-700 hover:underline"
          >
            অফিশিয়াল ওয়েবসাইট দেখুন <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      ))}
    </div>
  </div>
  );
};
