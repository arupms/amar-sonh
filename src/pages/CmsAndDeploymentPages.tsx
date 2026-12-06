import React, { useState } from 'react';
import { PlusCircle, CheckCircle2, Globe, FileCode2, BarChart3, ShieldCheck } from 'lucide-react';
import { HEALTH_CATEGORIES } from '../data/categories';
import { CALCULATORS } from '../data/calculators';
import type { CategorySlug, HealthArticle } from '../types/health';
import { Breadcrumb } from '../components/Breadcrumb';
import { SeoHead } from '../components/SeoHead';

interface CmsPageProps {
  articles: HealthArticle[];
  onArticleCreated: (article: HealthArticle) => void;
  onNavigate: (path: string) => void;
}

export const CmsPage: React.FC<CmsPageProps> = ({
  articles,
  onArticleCreated,
  onNavigate,
}) => {
  const [titleBn, setTitleBn] = useState('');
  const [subtitleEn, setSubtitleEn] = useState('');
  const [categorySlug, setCategorySlug] = useState<CategorySlug>('general-health');
  const [shortIntroBn, setShortIntroBn] = useState('');
  const [whatIsIt, setWhatIsIt] = useState('');
  const [causes, setCauses] = useState('');
  const [symptoms, setSymptoms] = useState('');
  const [riskFactors, setRiskFactors] = useState('');
  const [diagnosis, setDiagnosis] = useState('');
  const [treatmentOptions, setTreatmentOptions] = useState('');
  const [whenToSeeDoctor, setWhenToSeeDoctor] = useState('');
  const [prevention, setPrevention] = useState('');
  const [refTitle, setRefTitle] = useState('WHO Health Topics');
  const [refSource, setRefSource] = useState('World Health Organization (WHO)');
  const [refUrl, setRefUrl] = useState('https://www.who.int/');
  const [selectedCalcId, setSelectedCalcId] = useState('bmi');
  const [status, setStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const [msg, setMsg] = useState('');

  const splitLines = (s: string) =>
    s
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!titleBn.trim() || !shortIntroBn.trim() || !whatIsIt.trim()) {
      setStatus('error');
      setMsg('শিরোনাম, সংক্ষিপ্ত পরিচিতি এবং "রোগটি কী?" অংশ পূরণ করুন।');
      return;
    }

    const slugBase = (subtitleEn || titleBn)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    const slug = slugBase ? `${slugBase}-${Date.now().toString().slice(-4)}` : `article-${Date.now()}`;
    const today = new Date().toISOString().split('T')[0];

    const newArticle: HealthArticle = {
      id: `art-${Date.now()}`,
      slug,
      titleBn: titleBn.trim(),
      subtitleEn: subtitleEn.trim() || 'Evidence-Based Bengali Health Article',
      categorySlug,
      shortIntroBn: shortIntroBn.trim(),
      imageAltBn: titleBn.trim(),
      featured: false,
      popular: false,
      readTimeMinutes: 5,
      publishedDate: today,
      lastUpdated: today,
      authorName: 'স্বাস্থ্য দিশা সম্পাদকীয় দল',
      authorRole: 'প্রমাণ-ভিত্তিক চিকিৎসা তথ্য সংকলন',
      medicalReviewNote: `${refSource} নির্দেশিকার ভিত্তিতে সংকলিত।`,
      keywords: [categorySlug, titleBn.trim()],
      sections: {
        whatIsIt: splitLines(whatIsIt),
        causes: splitLines(causes || 'বিশেষজ্ঞ চিকিৎসকের মূল্যায়ন অনুযায়ী কারণ ভিন্ন হতে পারে।'),
        symptoms: splitLines(symptoms || 'প্রাথমিক উপসর্গ দেখা দিলে চিকিৎসকের পরামর্শ নিন।'),
        riskFactors: splitLines(riskFactors || 'জীবনধারা ও পারিবারিক ইতিহাস।'),
        diagnosis: splitLines(diagnosis || 'চিকিৎসকের শারীরিক পরীক্ষা ও ল্যাবরেটরি টেস্ট।'),
        treatmentOptions: splitLines(treatmentOptions || 'চিকিৎসকের নির্ধারিত ওষুধ ও জীবনযাত্রার পরিবর্তন।'),
        whenToSeeDoctor: splitLines(whenToSeeDoctor || 'তীব্র ব্যথা, জ্বর বা শ্বাসকষ্ট হলে অবিলম্বে ডাক্তার দেখান।'),
        prevention: splitLines(prevention || 'সুষম খাদ্য, ব্যায়াম ও নিয়মিত স্বাস্থ্য পরীক্ষা।'),
      },
      faqs: [],
      references: [{ title: refTitle, source: refSource, url: refUrl }],
      relatedArticleSlugs: articles.slice(0, 2).map((a) => a.slug),
      relatedCalculatorIds: [selectedCalcId],
    };

    setStatus('saving');
    try {
      const res = await fetch('/api/articles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newArticle),
      });
      if (!res.ok) throw new Error('Save failed');
      const saved: HealthArticle = await res.json();
      onArticleCreated(saved);
      setStatus('saved');
      setMsg(`প্রবন্ধটি প্রকাশিত হয়েছে! (${saved.titleBn})`);
      setTitleBn('');
      setSubtitleEn('');
      setShortIntroBn('');
      setWhatIsIt('');
      setCauses('');
      setSymptoms('');
      setRiskFactors('');
      setDiagnosis('');
      setTreatmentOptions('');
      setWhenToSeeDoctor('');
      setPrevention('');
    } catch {
      setStatus('error');
      setMsg('প্রবন্ধ সংরক্ষণে ত্রুটি হয়েছে।');
    }
  };

  const inputClass =
    'w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:border-sky-600 outline-none';

  const origin = typeof window !== 'undefined' ? window.location.origin : '';

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-8">
      <SeoHead
        title="সম্পাদকীয় CMS — নতুন বাংলা স্বাস্থ্য প্রবন্ধ প্রকাশ | স্বাস্থ্য দিশা"
        description="স্বাস্থ্য দিশা সম্পাদকীয় CMS প্যানেল থেকে সহজ ১০-ধাপ মেডিকেল টেমপ্লেটে নতুন বাংলা প্রবন্ধ প্রকাশ করুন।"
        path="/cms"
        schema={[
          {
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'প্রবন্ধ প্রকাশনা প্যানেল (Editorial CMS) — স্বাস্থ্য দিশা',
            applicationCategory: 'HealthApplication',
            operatingSystem: 'All',
            isAccessibleForFree: true,
            inLanguage: 'bn',
            url: `${origin}/cms`,
            description:
              '১০-অংশের প্রমাণ-ভিত্তিক চিকিৎসা প্রবন্ধ টেমপ্লেট ভিত্তিক বাংলা সম্পাদকীয় প্রকাশনা টুল।',
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'হোম', item: `${origin}/` },
              { '@type': 'ListItem', position: 2, name: 'CMS প্রকাশনা', item: `${origin}/cms` },
            ],
          },
        ]}
      />
      <Breadcrumb items={[{ label: 'হোম', path: '/' }, { label: 'CMS প্রকাশনা' }]} onNavigate={onNavigate} />

      <header className="pb-6 border-b border-slate-200">
        <h1 className="text-3xl font-bold text-slate-900 font-display mb-2">
          প্রবন্ধ প্রকাশনা প্যানেল (Editorial CMS)
        </h1>
        <p className="text-sm text-slate-600">
          ১০-অংশের প্রমাণ-ভিত্তিক চিকিৎসা প্রবন্ধ টেমপ্লেট ব্যবহার করে সরাসরি নতুন বাংলা প্রবন্ধ প্রকাশ করুন। প্রকাশিত প্রবন্ধ স্বয়ংক্রিয়ভাবে বিভাগ পাতা ও XML সাইটম্যাপে যুক্ত হবে।
        </p>
      </header>

      <form onSubmit={handlePublish} className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-800 mb-1">বাংলা শিরোনাম (SEO Headline) *</label>
            <input type="text" value={titleBn} onChange={(e) => setTitleBn(e.target.value)} className={inputClass} required />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-800 mb-1">ইংরেজি উপ-শিরোনাম (English Medical Subtitle)</label>
            <input type="text" value={subtitleEn} onChange={(e) => setSubtitleEn(e.target.value)} className={inputClass} />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-800 mb-1">স্বাস্থ্য বিভাগ (১৮টি)</label>
            <select value={categorySlug} onChange={(e) => setCategorySlug(e.target.value as CategorySlug)} className={inputClass}>
              {HEALTH_CATEGORIES.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.nameBn} ({c.nameEn})
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-800 mb-1">সংশ্লিষ্ট ক্যালকুলেটর</label>
            <select value={selectedCalcId} onChange={(e) => setSelectedCalcId(e.target.value)} className={inputClass}>
              {CALCULATORS.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.titleBn}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-800 mb-1">সংক্ষিপ্ত ভূমিকা *</label>
          <textarea rows={2} value={shortIntroBn} onChange={(e) => setShortIntroBn(e.target.value)} className={inputClass} required />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-800 mb-1">১. রোগটি কী? *</label>
            <textarea rows={3} value={whatIsIt} onChange={(e) => setWhatIsIt(e.target.value)} className={inputClass} required />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-800 mb-1">২. কারণসমূহ (প্রতি লাইনে একটি)</label>
            <textarea rows={3} value={causes} onChange={(e) => setCauses(e.target.value)} className={inputClass} />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-800 mb-1">৩. লক্ষণ ও উপসর্গ (প্রতি লাইনে একটি)</label>
            <textarea rows={3} value={symptoms} onChange={(e) => setSymptoms(e.target.value)} className={inputClass} />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-800 mb-1">৪. ঝুঁকির কারণসমূহ</label>
            <textarea rows={3} value={riskFactors} onChange={(e) => setRiskFactors(e.target.value)} className={inputClass} />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-800 mb-1">৫. রোগ নির্ণয় ও পরীক্ষা</label>
            <textarea rows={3} value={diagnosis} onChange={(e) => setDiagnosis(e.target.value)} className={inputClass} />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-800 mb-1">৬. চিকিৎসা পদ্ধতি</label>
            <textarea rows={3} value={treatmentOptions} onChange={(e) => setTreatmentOptions(e.target.value)} className={inputClass} />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-800 mb-1">৭. কখন ডাক্তার দেখাবেন?</label>
            <textarea rows={3} value={whenToSeeDoctor} onChange={(e) => setWhenToSeeDoctor(e.target.value)} className={inputClass} />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-800 mb-1">৮. প্রতিরোধের উপায়</label>
            <textarea rows={3} value={prevention} onChange={(e) => setPrevention(e.target.value)} className={inputClass} />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-800 mb-1">তথ্যসূত্রের শিরোনাম</label>
            <input type="text" value={refTitle} onChange={(e) => setRefTitle(e.target.value)} className={inputClass} />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-800 mb-1">সংস্থার নাম (WHO/NHS/CDC/ICMR)</label>
            <input type="text" value={refSource} onChange={(e) => setRefSource(e.target.value)} className={inputClass} />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-800 mb-1">রেফারেন্স URL</label>
            <input type="url" value={refUrl} onChange={(e) => setRefUrl(e.target.value)} className={inputClass} />
          </div>
        </div>

        {status === 'saved' && (
          <div className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-lg text-sm flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{msg}</span>
          </div>
        )}
        {status === 'error' && (
          <div className="p-3.5 bg-rose-50 border border-rose-200 text-rose-900 rounded-lg text-sm">{msg}</div>
        )}

        <button
          type="submit"
          disabled={status === 'saving'}
          className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors cursor-pointer"
        >
          <PlusCircle className="w-4 h-4" />
          প্রবন্ধ প্রকাশ করুন
        </button>
      </form>
    </div>
  );
};

export const DeploymentGuidePage: React.FC<{ onNavigate: (path: string) => void }> = ({
  onNavigate,
}) => {
  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-8 text-slate-700 leading-relaxed">
      <SeoHead
        title="SEO, Google Search Console ও ডিপ্লয়মেন্ট নির্দেশিকা | স্বাস্থ্য দিশা"
        description="স্বাস্থ্য দিশার ডিপ্লয়মেন্ট, XML Sitemap, Robots.txt, Google Search Console ও Analytics সেটআপ গাইড।"
        path="/deployment"
        schema={[
          {
            '@context': 'https://schema.org',
            '@type': 'TechArticle',
            headline: 'SEO, Analytics ও ডিপ্লয়মেন্ট নির্দেশিকা — স্বাস্থ্য দিশা',
            description:
              'স্বাস্থ্য দিশার ডিপ্লয়মেন্ট, XML Sitemap, Robots.txt, Google Search Console ও Analytics সেটআপ গাইড।',
            inLanguage: 'bn',
            url: `${origin}/deployment`,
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
              { '@type': 'ListItem', position: 2, name: 'SEO ও ডিপ্লয়মেন্ট গাইড', item: `${origin}/deployment` },
            ],
          },
        ]}
      />
      <Breadcrumb items={[{ label: 'হোম', path: '/' }, { label: 'SEO ও ডিপ্লয়মেন্ট গাইড' }]} onNavigate={onNavigate} />

    <h1 className="text-3xl font-bold text-slate-900 font-display pb-4 border-b border-slate-200">
      SEO, Analytics ও ডিপ্লয়মেন্ট নির্দেশিকা
    </h1>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      <div className="p-5 bg-white border border-slate-200 rounded-xl space-y-2">
        <div className="flex items-center gap-2 font-bold text-slate-900">
          <Globe className="w-5 h-5 text-sky-700" />
          <h2>১. XML Sitemap ও Robots.txt</h2>
        </div>
        <p className="text-sm">
          এক্সপ্রেস সার্ভার থেকে ডায়নামিকভাবে{' '}
          <a href="/sitemap.xml" target="_blank" rel="noopener noreferrer" className="text-sky-700 underline">
            /sitemap.xml
          </a>{' '}
          এবং{' '}
          <a href="/robots.txt" target="_blank" rel="noopener noreferrer" className="text-sky-700 underline">
            /robots.txt
          </a>{' '}
          পরিবেশন করা হয়, যেখানে ১৮টি বিভাগ, ২৬টি ক্যালকুলেটর, সকল প্রবন্ধ এবং আইনি পাতা অন্তর্ভুক্ত রয়েছে।
        </p>
      </div>

      <div className="p-5 bg-white border border-slate-200 rounded-xl space-y-2">
        <div className="flex items-center gap-2 font-bold text-slate-900">
          <FileCode2 className="w-5 h-5 text-emerald-700" />
          <h2>২. Google Search Console প্রস্তুতি</h2>
        </div>
        <p className="text-sm">
          প্রোডাকশন ডোমেইনে HTTPS-সহ ডিপ্লয় করার পর Google Search Console-এ DNS TXT বা HTML meta tag দিয়ে মালিকানা যাচাই করুন এবং `/sitemap.xml` জমা দিন।
        </p>
      </div>

      <div className="p-5 bg-white border border-slate-200 rounded-xl space-y-2">
        <div className="flex items-center gap-2 font-bold text-slate-900">
          <BarChart3 className="w-5 h-5 text-sky-700" />
          <h2>৩. গোপনীয়তা-বান্ধব Analytics ও AdSense</h2>
        </div>
        <p className="text-sm">
          DPDP Act 2023 মেনে কুকি-সম্মতি সহ GA4 বা Plausible/Umami অ্যানালিটিক্স এবং নৈতিক AdSense জোন (`AdSlot` কম্পোনেন্ট) সহজেই যুক্ত করা যাবে।
        </p>
      </div>

      <div className="p-5 bg-white border border-slate-200 rounded-xl space-y-2">
        <div className="flex items-center gap-2 font-bold text-slate-900">
          <ShieldCheck className="w-5 h-5 text-emerald-700" />
          <h2>৪. WordPress থিম ও প্লাগইন রূপান্তর নির্দেশিকা</h2>
        </div>
        <p className="text-sm">
          আপনি যদি পরবর্তীতে এই আর্কিটেকচারটি WordPress-এ স্থানান্তর করতে চান: GeneratePress/Kadence-এর মতো হালকা মেডিকেল রেসপন্সিভ থিম, Rank Math/Yoast (MedicalWebPage Schema), WPForms (স্প্যাম সুরক্ষা), এবং ২৬টি ক্যালকুলেটর কাস্টম প্লাগইন বা শর্টকোড হিসেবে ব্যবহার করতে পারবেন।
        </p>
      </div>
    </div>
  </div>
  );
};
