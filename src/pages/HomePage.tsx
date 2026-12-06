import React, { useState, useMemo } from 'react';
import {
  Search,
  ArrowRight,
  Calculator,
  ShieldCheck,
  BookOpen,
  Facebook,
  Youtube,
  AlertTriangle,
  CheckCircle2,
  Mail,
} from 'lucide-react';
import { HEALTH_CATEGORIES, CATEGORY_MAP } from '../data/categories';
import { CALCULATORS } from '../data/calculators';
import { GENERAL_FAQS } from '../data/siteContent';
import type { HealthArticle } from '../types/health';
import { CategoryIllustration } from '../components/CategoryIllustration';
import { AdSlot } from '../components/AdSlot';
import { SeoHead } from '../components/SeoHead';

interface HomePageProps {
  articles: HealthArticle[];
  onNavigate: (path: string) => void;
  onOpenSearch: (initialQuery?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  articles,
  onNavigate,
  onOpenSearch,
}) => {
  const [heroSearch, setHeroSearch] = useState('');
  const [showAllCategories, setShowAllCategories] = useState(false);
  const [nlEmail, setNlEmail] = useState('');
  const [nlConsent, setNlConsent] = useState(false);
  const [nlStatus, setNlStatus] = useState<'idle' | 'ok' | 'err'>('idle');
  const [nlMsg, setNlMsg] = useState('');

  const featuredArticles = articles.filter((a) => a.featured).slice(0, 4);
  const latestArticles = [...articles]
    .sort((a, b) => b.publishedDate.localeCompare(a.publishedDate))
    .slice(0, 6);
  const popularArticles = articles.filter((a) => a.popular).slice(0, 5);
  const visibleCategories = showAllCategories
    ? HEALTH_CATEGORIES
    : HEALTH_CATEGORIES.slice(0, 9);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onOpenSearch(heroSearch.trim());
  };

  const handleNewsletter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nlEmail.trim() || !nlConsent) {
      setNlStatus('err');
      setNlMsg('সঠিক ইমেইল লিখুন এবং গোপনীয়তা নীতিতে সম্মতি দিন।');
      return;
    }
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: nlEmail, consent: nlConsent }),
      });
      if (!res.ok) throw new Error('failed');
      setNlStatus('ok');
      setNlMsg('সফলভাবে সাবস্ক্রাইব হয়েছে! প্রতি সপ্তাহে প্রমাণ-ভিত্তিক বাংলা স্বাস্থ্য টিপস পাবেন।');
      setNlEmail('');
    } catch {
      setNlStatus('err');
      setNlMsg('অনুরোধটি সম্পন্ন করা যায়নি, অনুগ্রহ করে পরে আবার চেষ্টা করুন।');
    }
  };

  const homeSchemas = useMemo(() => {
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'স্বাস্থ্য দিশা (Swasthya Disha)',
        alternateName: 'Swasthya Disha',
        url: `${origin}/`,
        inLanguage: 'bn',
        description:
          'সহজ বাংলায় প্রমাণ-ভিত্তিক চিকিৎসা শিক্ষা, ১৮টি স্বাস্থ্য বিভাগ ও ২৬টি স্বাস্থ্য হিসাব ক্যালকুলেটর।',
        potentialAction: {
          '@type': 'SearchAction',
          target: `${origin}/articles?q={search_term_string}`,
          'query-input': 'required name=search_term_string',
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'স্বাস্থ্য দিশা বাংলা চিকিৎসা শিক্ষা ও প্রতিরোধমূলক স্বাস্থ্যসেবা তথ্য',
        serviceType: 'Preventive Healthcare Education & Clinical Health Calculators',
        provider: {
          '@type': 'MedicalOrganization',
          name: 'Swasthya Disha (স্বাস্থ্য দিশা)',
        },
        areaServed: ['IN', 'BD'],
        availableChannel: {
          '@type': 'ServiceChannel',
          serviceUrl: `${origin}/calculators`,
          availableLanguage: ['Bengali', 'English'],
        },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'স্বাস্থ্য শিক্ষা বিভাগ ও ২৬টি স্বাস্থ্য ক্যালকুলেটর',
          itemListElement: HEALTH_CATEGORIES.slice(0, 8).map((cat) => ({
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'INR',
            itemOffered: {
              '@type': 'Service',
              name: `${cat.nameBn} (${cat.nameEn})`,
              description: cat.shortDescBn,
              url: `${origin}/category/${cat.slug}`,
            },
          })),
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: 'স্বাস্থ্য হিসাব ক্যালকুলেটর কেন্দ্র (Health Calculator Centre – 26 Tools)',
        applicationCategory: 'HealthApplication',
        operatingSystem: 'All',
        isAccessibleForFree: true,
        url: `${origin}/calculators`,
        description:
          'WHO BMI, Mifflin-St Jeor BMR, 2021 CKD-EPI eGFR, HbA1c-eAG, Friedewald LDL ও গর্ভাবস্থার তারিখসহ ২৬টি বাংলা স্বাস্থ্য ক্যালকুলেটর।',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'INR',
          availability: 'https://schema.org/InStock',
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'বিশেষ ও সর্বশেষ বাংলা স্বাস্থ্য প্রবন্ধ',
        itemListElement: articles.slice(0, 8).map((art, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'Article',
            headline: art.titleBn,
            alternativeHeadline: art.subtitleEn,
            description: art.shortIntroBn,
            datePublished: art.publishedDate,
            dateModified: art.lastUpdated,
            inLanguage: 'bn',
            url: `${origin}/articles/${art.slug}`,
            author: {
              '@type': 'Organization',
              name: art.authorName,
            },
            publisher: {
              '@type': 'MedicalOrganization',
              name: 'স্বাস্থ্য দিশা (Swasthya Disha)',
            },
          },
        })),
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: GENERAL_FAQS.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.answer,
          },
        })),
      },
    ];
  }, [articles]);

  return (
    <div>
      <SeoHead
        title="স্বাস্থ্য দিশা (Swasthya Disha) – সুস্থ থাকুন, সচেতন থাকুন"
        description="সহজ বাংলায় প্রমাণ-ভিত্তিক চিকিৎসা শিক্ষা, ১৮টি স্বাস্থ্য বিভাগ এবং ২৬টি নির্ভুল স্বাস্থ্য ক্যালকুলেটর।"
        path="/"
        schema={homeSchemas}
      />

      {/* 3. Hero Section */}
      <section className="bg-gradient-to-b from-sky-50/70 via-white to-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              <div className="text-xs font-medium text-sky-800 tracking-wide">
                স্বাস্থ্য দিশা · সুস্থ থাকুন, সচেতন থাকুন
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-slate-900 leading-[1.2] font-display">
                স্বাস্থ্য সম্পর্কে সঠিক তথ্য জানুন, সুস্থ থাকুন
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                ডায়াবেটিস, হৃদরোগ, সার্জারি, কিডনি, নারী স্বাস্থ্য ও পুষ্টি বিষয়ক প্রমাণ-ভিত্তিক চিকিৎসা শিক্ষা সহজ বাংলায়—WHO, NHS, CDC ও PubMed নির্দেশিকার আলোকে।
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('/calculators')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Calculator className="w-4 h-4" />
                  ২৬টি স্বাস্থ্য ক্যালকুলেটর ব্যবহার করুন
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/articles')}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <BookOpen className="w-4 h-4 text-emerald-700" />
                  স্বাস্থ্য প্রবন্ধ পড়ুন
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="h-full min-h-[260px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
                <img
                  src="/src/assets/images/hero_swasthya_disha_1795982490633.jpg"
                  alt="স্বাস্থ্য দিশা: প্রমাণ-ভিত্তিক বাংলা স্বাস্থ্য শিক্ষা ও প্রতিরোধমূলক চিকিৎসা কেন্দ্র"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* 4. Search Bar */}
          <div className="mt-10 max-w-3xl mx-auto">
            <form
              onSubmit={handleSearchSubmit}
              className="flex flex-col sm:flex-row gap-2.5 p-2 bg-white border border-slate-300 rounded-xl shadow-xs focus-within:border-sky-600 focus-within:ring-2 focus-within:ring-sky-100"
            >
              <div className="relative flex-1 flex items-center">
                <Search className="w-5 h-5 text-slate-400 ml-3 shrink-0" />
                <input
                  type="search"
                  value={heroSearch}
                  onChange={(e) => setHeroSearch(e.target.value)}
                  placeholder="রোগ, লক্ষণ, স্বাস্থ্য বিভাগ বা ক্যালকুলেটর খুঁজুন (যেমন: ডায়াবেটিস, BMI, পিত্তপাথরি, eGFR)..."
                  aria-label="স্বাস্থ্য তথ্য অনুসন্ধান"
                  className="w-full px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 bg-transparent outline-none"
                />
              </div>
              <button
                type="submit"
                className="px-6 py-2.5 text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                খুঁজুন
              </button>
            </form>
            <div className="mt-2.5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-slate-500">
              <span>জনপ্রিয় অনুসন্ধান:</span>
              {[
                { label: 'BMI হিসাব', path: '/calculators/bmi' },
                { label: 'ডায়াবেটিস ও HbA1c', path: '/articles/type-2-diabetes-bengali-guide' },
                { label: 'পিত্তথলিতে পাথর', path: '/articles/gallstones-symptoms-laparoscopic-surgery' },
                { label: 'eGFR কিডনি পরীক্ষা', path: '/calculators/egfr' },
              ].map((q) => (
                <button
                  key={q.path}
                  type="button"
                  onClick={() => onNavigate(q.path)}
                  className="text-sky-700 hover:underline cursor-pointer"
                >
                  {q.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Featured Health Articles */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 border-b border-slate-200">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">বিশেষ স্বাস্থ্য প্রবন্ধসমূহ</h2>
            <p className="text-sm text-slate-600 mt-1">
              রোগের কারণ, প্রাথমিক লক্ষণ, চিকিৎসা ও প্রতিরোধের প্রমাণ-ভিত্তিক বাংলা গাইড
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/articles')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 hover:text-sky-800 cursor-pointer"
          >
            সব প্রবন্ধ দেখুন
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredArticles.map((article) => {
            const cat = CATEGORY_MAP[article.categorySlug];
            return (
              <article
                key={article.id}
                onClick={() => onNavigate(`/articles/${article.slug}`)}
                className="group bg-white border border-slate-200 rounded-xl overflow-hidden hover:border-sky-300 transition-colors flex flex-col cursor-pointer"
              >
                <CategoryIllustration
                  slug={article.categorySlug}
                  imagePath={article.imagePath}
                  alt={article.imageAltBn}
                  className="w-full h-44"
                />
                <div className="p-5 flex flex-col flex-1">
                  <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                    <span className="font-medium text-sky-700">{cat?.nameBn}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTimeMinutes} মিনিট পাঠ</span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-sky-700 transition-colors leading-snug mb-2">
                    {article.titleBn}
                  </h3>
                  <p className="text-sm text-slate-600 line-clamp-3 leading-relaxed flex-1">
                    {article.shortIntroBn}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 6. Popular Health Categories */}
      <section className="bg-slate-50/70 border-b border-slate-200 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                জনপ্রিয় স্বাস্থ্য বিভাগসমূহ (১৮টি বিষয়)
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                সার্জারি, ডায়াবেটিস, হৃদরোগ, নারী-পুরুষ ও শিশু স্বাস্থ্যসহ সম্পূর্ণ চিকিৎসা বিভাগ
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowAllCategories(!showAllCategories)}
              className="text-sm font-semibold text-sky-700 hover:underline cursor-pointer"
            >
              {showAllCategories ? 'সংক্ষিপ্ত তালিকা দেখুন' : 'সব ১৮টি বিভাগ দেখুন'}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {visibleCategories.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => onNavigate(`/category/${cat.slug}`)}
                className="text-left p-5 bg-white border border-slate-200 rounded-xl hover:border-sky-400 hover:bg-sky-50/30 transition-colors flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <h3 className="text-base font-bold text-slate-900">{cat.nameBn}</h3>
                    <span className="text-xs text-slate-500 shrink-0">{cat.nameEn}</span>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">{cat.shortDescBn}</p>
                </div>
                <div className="mt-4 text-xs font-semibold text-sky-700 inline-flex items-center gap-1">
                  বিভাগ দেখুন <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Health Calculator Centre */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 border-b border-slate-200">
        <div className="bg-gradient-to-br from-sky-900 via-sky-800 to-emerald-900 text-white rounded-2xl p-6 sm:p-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-white/15">
            <div className="max-w-2xl">
              <div className="text-xs font-medium text-emerald-300 mb-2">
                Health Calculator Centre · বৈধ ক্লিনিক্যাল সূত্র
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold mb-2 font-display">
                স্বাস্থ্য হিসাব ক্যালকুলেটর কেন্দ্র (২৬টি টুল)
              </h2>
              <p className="text-sm sm:text-base text-sky-100 leading-relaxed">
                WHO BMI, Mifflin-St Jeor BMR, ২০২১ CKD-EPI eGFR, HbA1c-eAG, Friedewald LDL, ও গর্ভাবস্থার তারিখসহ ২৬টি প্রমাণ-ভিত্তিক বাংলা ক্যালকুলেটর।
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/calculators')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-sky-950 bg-emerald-300 hover:bg-emerald-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Calculator className="w-4 h-4" />
              সব ২৬টি ক্যালকুলেটর খুলুন
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-8">
            {CALCULATORS.slice(0, 8).map((calc) => (
              <button
                key={calc.id}
                type="button"
                onClick={() => onNavigate(`/calculators/${calc.id}`)}
                className="text-left p-4 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 transition-colors cursor-pointer"
              >
                <div className="text-xs text-emerald-200 mb-1">{calc.titleEn}</div>
                <div className="text-sm font-semibold text-white">{calc.titleBn}</div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Latest Bengali Health Articles & 9. Most Popular Articles */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 border-b border-slate-200">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* 8. Latest Articles (8 cols) */}
          <div className="lg:col-span-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">সর্বশেষ বাংলা স্বাস্থ্য প্রবন্ধ</h2>
            <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
              {latestArticles.map((art) => {
                const cat = CATEGORY_MAP[art.categorySlug];
                return (
                  <article
                    key={art.id}
                    onClick={() => onNavigate(`/articles/${art.slug}`)}
                    className="py-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4 hover:bg-slate-50/70 px-2 -mx-2 rounded-lg transition-colors cursor-pointer"
                  >
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        <span className="font-medium text-sky-700">{cat?.nameBn}</span>
                        <span aria-hidden="true">·</span>
                        <span>হালনাগাদ: {art.lastUpdated}</span>
                        <span aria-hidden="true">·</span>
                        <span>{art.readTimeMinutes} মিনিট</span>
                      </div>
                      <h3 className="text-lg font-bold text-slate-900 hover:text-sky-700">
                        {art.titleBn}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed line-clamp-2">
                        {art.shortIntroBn}
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-sky-700 whitespace-nowrap shrink-0 mt-1">
                      পড়ুন →
                    </span>
                  </article>
                );
              })}
            </div>
          </div>

          {/* 9. Most Popular Articles (4 cols) */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-6">
              <h2 className="text-xl font-bold text-slate-900 mb-4">সর্বাধিক পঠিত প্রবন্ধ</h2>
              <ol className="space-y-4 divide-y divide-slate-200">
                {popularArticles.map((art, index) => (
                  <li key={art.id} className={index > 0 ? 'pt-4' : ''}>
                    <button
                      type="button"
                      onClick={() => onNavigate(`/articles/${art.slug}`)}
                      className="text-left group flex items-start gap-3 cursor-pointer"
                    >
                      <span className="font-mono-tabular text-sm font-bold text-sky-700 mt-0.5 shrink-0">
                        0{index + 1}.
                      </span>
                      <div>
                        <div className="text-sm font-semibold text-slate-900 group-hover:text-sky-700 leading-snug">
                          {art.titleBn}
                        </div>
                        <div className="text-xs text-slate-500 mt-1">
                          {CATEGORY_MAP[art.categorySlug]?.nameBn} · {art.readTimeMinutes} মিনিট
                        </div>
                      </div>
                    </button>
                  </li>
                ))}
              </ol>
            </div>

            <AdSlot slotName="home-sidebar-ethical" />
          </aside>
        </div>
      </section>

      {/* 10. Medical Awareness Section */}
      <section className="bg-emerald-50/50 border-b border-slate-200 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <div className="bg-white border border-rose-200 rounded-xl p-6">
              <div className="flex items-center gap-2.5 text-rose-800 font-bold text-lg mb-3">
                <AlertTriangle className="w-5 h-5 shrink-0" />
                <h3>জরুরি চিকিৎসা সতর্কতা: কখন দেরি করবেন না</h3>
              </div>
              <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
                <li>• বুকে চাপ বা ব্যথা যা বাম হাত, চোয়াল বা পিঠে ছড়িয়ে পড়ছে এবং ঘাম হচ্ছে।</li>
                <li>• হঠাৎ মুখ বেঁকে যাওয়া, এক পাশের হাত-পা অবশ হওয়া বা কথা জড়িয়ে যাওয়া (স্ট্রোকের লক্ষণ)।</li>
                <li>• শ্বাসকষ্ট, অজ্ঞান হয়ে যাওয়া বা রক্তচাপ ১৮০/১২০ mmHg-এর উপরে ওঠা।</li>
                <li>• পেটের নিচের ডান দিকে তীব্র ব্যথা ও জ্বর (অ্যাপেনডিসাইটিস সন্দেহ)।</li>
              </ul>
              <p className="mt-4 text-xs font-semibold text-rose-800">
                উপরোক্ত যেকোনো উপসর্গে অনলাইনে তথ্য না খুঁজে অবিলম্বে নিকটস্থ হাসপাতালের জরুরি বিভাগে যান।
              </p>
            </div>

            <div className="bg-white border border-emerald-200 rounded-xl p-6">
              <div className="flex items-center gap-2.5 text-emerald-800 font-bold text-lg mb-3">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <h3>দৈনন্দিন রোগ প্রতিরোধের ৫টি প্রমাণিত স্তম্ভ</h3>
              </div>
              <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
                <li>• প্রতি সপ্তাহে অন্তত ১৫০ মিনিট মাঝারি তীব্রতার হাঁটা বা ব্যায়াম।</li>
                <li>• থালার অর্ধেক শাকসবজি, পর্যাপ্ত প্রোটিন এবং দৈনিক লবণ ৫ গ্রামের নিচে রাখা।</li>
                <li>• ৩০ বছর পর বছরে অন্তত একবার রক্তচাপ, ব্লাড সুগার, লিপিড ও eGFR পরীক্ষা।</li>
                <li>• ধূমপান ও তামাক বর্জন এবং প্রতিদিন ৭–৯ ঘণ্টা নিয়মিত ঘুম।</li>
                <li>• চিকিৎসকের পরামর্শ ছাড়া অ্যান্টিবায়োটিক, স্টেরয়েড ক্রিম বা পেইনকিলার না খাওয়া।</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 11. About Swasthya Disha */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 border-b border-slate-200">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-sky-800">
              <ShieldCheck className="w-4 h-4 text-emerald-700" />
              প্রমাণ-ভিত্তিক চিকিৎসা শিক্ষা ও নৈতিক মানদণ্ড
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              স্বাস্থ্য দিশা সম্পর্কে: আমাদের লক্ষ্য ও বিশ্বাসযোগ্যতা
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              ইন্টারনেটে বাংলা ভাষায় অনেক সময় যাচাইবিহীন বা বিভ্রান্তিকর স্বাস্থ্য তথ্য দেখা যায়। স্বাস্থ্য দিশা (Swasthya Disha) তৈরি হয়েছে সাধারণ মানুষ ও রোগীদের জন্য সহজ, প্রাঞ্জল বাংলায় বিশ্বস্ত চিকিৎসা-শিক্ষা পৌঁছে দিতে—যেখানে প্রতিটি প্রবন্ধ WHO, NHS, CDC, PubMed এবং ICMR-এর মতো প্রতিষ্ঠিত নির্দেশিকার ওপর ভিত্তি করে রচিত।
            </p>
            <div className="flex flex-wrap gap-x-5 gap-y-2 pt-2 text-sm">
              <a
                href="/about"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/about');
                }}
                className="font-semibold text-sky-700 hover:underline"
              >
                আমাদের সম্পর্কে (About) →
              </a>
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/contact');
                }}
                className="font-semibold text-sky-700 hover:underline"
              >
                যোগাযোগ (Contact)
              </a>
              <a
                href="/terms"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/terms');
                }}
                className="font-semibold text-slate-700 hover:underline"
              >
                ব্যবহারের শর্তাবলী (Terms)
              </a>
              <a
                href="/privacy-policy"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/privacy-policy');
                }}
                className="font-semibold text-slate-700 hover:underline"
              >
                গোপনীয়তা নীতি (Privacy Policy)
              </a>
              <a
                href="/editorial-policy"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/editorial-policy');
                }}
                className="font-semibold text-slate-700 hover:underline"
              >
                সম্পাদকীয় নীতিমালা
              </a>
              <a
                href="/medical-review-policy"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/medical-review-policy');
                }}
                className="font-semibold text-slate-700 hover:underline"
              >
                চিকিৎসা পর্যালোচনা নীতি
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <div className="p-5 bg-slate-50 border border-slate-200 rounded-xl">
              <div className="text-2xl font-bold font-mono-tabular text-sky-800">১৮টি</div>
              <div className="text-xs text-slate-600 mt-1">স্বতন্ত্র চিকিৎসা ও স্বাস্থ্য বিভাগ</div>
            </div>
            <div className="p-5 bg-slate-50 border border-slate-200 rounded-xl">
              <div className="text-2xl font-bold font-mono-tabular text-emerald-700">২৬টি</div>
              <div className="text-xs text-slate-600 mt-1">বৈধ ক্লিনিক্যাল স্বাস্থ্য ক্যালকুলেটর</div>
            </div>
            <div className="p-5 bg-slate-50 border border-slate-200 rounded-xl">
              <div className="text-2xl font-bold font-mono-tabular text-sky-800">১০০%</div>
              <div className="text-xs text-slate-600 mt-1">WHO / NHS / CDC / PubMed তথ্যসূত্র</div>
            </div>
            <div className="p-5 bg-slate-50 border border-slate-200 rounded-xl">
              <div className="text-2xl font-bold font-mono-tabular text-emerald-700">বাংলা</div>
              <div className="text-xs text-slate-600 mt-1">প্রাঞ্জল বাংলা ও ইংরেজি চিকিৎসা পরিভাষা</div>
            </div>
          </div>
        </div>
      </section>

      {/* 12. Facebook Follow Section & 13. Newsletter Subscription */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* 12. Facebook & YouTube CTA */}
          <div className="p-6 sm:p-8 bg-sky-50 border border-sky-200 rounded-2xl flex flex-col justify-between space-y-5">
            <div className="space-y-2.5">
              <div className="text-xs font-semibold text-sky-800">সামাজিক যোগাযোগ মাধ্যম</div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                আমাদের সাথে যুক্ত থাকুন
              </h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                স্বাস্থ্য সচেতনতা ও নতুন স্বাস্থ্য বিষয়ক তথ্য পেতে আমাদের Facebook পেজ Swasthya Disha Follow করুন।
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors"
              >
                <Facebook className="w-4 h-4" />
                Swasthya Disha Follow করুন
              </a>
              <a
                href="https://www.youtube.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors"
              >
                <Youtube className="w-4 h-4 text-rose-600" />
                YouTube চ্যানেল দেখুন
              </a>
            </div>
          </div>

          {/* 13. Newsletter Subscription */}
          <div className="p-6 sm:p-8 bg-white border border-slate-200 rounded-2xl flex flex-col justify-between space-y-5">
            <div className="space-y-2">
              <div className="text-xs font-semibold text-emerald-700">সাপ্তাহিক স্বাস্থ্য বার্তা</div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                নিউজলেটার সাবস্ক্রিপশন
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                নতুন বাংলা স্বাস্থ্য প্রবন্ধ, মৌসুমি রোগ প্রতিরোধ টিপস এবং আপডেট সরাসরি আপনার ইমেইলে পান।
              </p>
            </div>

            <form onSubmit={handleNewsletter} className="space-y-3">
              <div className="flex flex-col sm:flex-row gap-2.5">
                <input
                  type="email"
                  value={nlEmail}
                  onChange={(e) => setNlEmail(e.target.value)}
                  placeholder="আপনার ইমেইল ঠিকানা (যেমন: name@example.com)"
                  aria-label="ইমেইল ঠিকানা"
                  className="flex-1 px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:border-sky-600 outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Mail className="w-4 h-4" />
                  সাবস্ক্রাইব করুন
                </button>
              </div>
              <label className="flex items-start gap-2 text-xs text-slate-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={nlConsent}
                  onChange={(e) => setNlConsent(e.target.checked)}
                  className="mt-0.5 accent-emerald-700"
                />
                <span>
                  আমি স্বাস্থ্য দিশার{' '}
                  <a
                    href="/privacy-policy"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/privacy-policy');
                    }}
                    className="text-sky-700 underline"
                  >
                    গোপনীয়তা নীতি (Privacy Policy)
                  </a>{' '}
                  অনুযায়ী ইমেইল পেতে সম্মত।
                </span>
              </label>
              {nlStatus === 'ok' && <p className="text-xs font-medium text-emerald-700">{nlMsg}</p>}
              {nlStatus === 'err' && <p className="text-xs font-medium text-rose-700">{nlMsg}</p>}
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};
