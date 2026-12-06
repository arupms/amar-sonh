import React, { useState, useMemo } from 'react';
import { Search, Calculator, AlertTriangle } from 'lucide-react';
import { CALCULATORS, CALCULATOR_GROUPS, CALCULATOR_MAP } from '../data/calculators';
import type { CalculatorGroup, HealthArticle } from '../types/health';
import { CalculatorEngine } from '../components/CalculatorEngine';
import { Breadcrumb } from '../components/Breadcrumb';
import { SeoHead } from '../components/SeoHead';

interface CalculatorCentrePageProps {
  selectedId?: string;
  articles: HealthArticle[];
  onNavigate: (path: string) => void;
}

export const CalculatorCentrePage: React.FC<CalculatorCentrePageProps> = ({
  selectedId,
  articles,
  onNavigate,
}) => {
  const isUnknownId = Boolean(selectedId && !CALCULATOR_MAP[selectedId]);
  const activeCalc = (selectedId && CALCULATOR_MAP[selectedId]) || CALCULATORS[0];
  const [groupFilter, setGroupFilter] = useState<'all' | CalculatorGroup>('all');
  const [query, setQuery] = useState('');

  const filteredCalcs = useMemo(() => {
    return CALCULATORS.filter((c) => {
      const matchGroup = groupFilter === 'all' || c.group === groupFilter;
      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        c.titleBn.toLowerCase().includes(q) ||
        c.titleEn.toLowerCase().includes(q) ||
        c.shortExplanationBn.toLowerCase().includes(q);
      return matchGroup && matchQuery;
    });
  }, [groupFilter, query]);

  if (isUnknownId) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
        <SeoHead
          title="ক্যালকুলেটরটি খুঁজে পাওয়া যায়নি | স্বাস্থ্য দিশা"
          description="অনুরোধকৃত স্বাস্থ্য ক্যালকুলেটরটি পাওয়া যায়নি।"
          path={`/calculators/${selectedId}`}
        />
        <h1 className="text-2xl font-bold text-slate-900 font-display">
          ক্যালকুলেটরটি খুঁজে পাওয়া যায়নি
        </h1>
        <button
          type="button"
          onClick={() => onNavigate('/calculators')}
          className="px-5 py-2.5 text-sm font-semibold text-white bg-sky-700 rounded-lg cursor-pointer"
        >
          সব ২৬টি স্বাস্থ্য ক্যালকুলেটর দেখুন
        </button>
      </div>
    );
  }

  const calcSchemas = useMemo(() => {
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: selectedId
          ? `${activeCalc.titleBn} (${activeCalc.titleEn})`
          : 'স্বাস্থ্য হিসাব ক্যালকুলেটর কেন্দ্র (২৬টি স্বাস্থ্য টুল)',
        applicationCategory: 'HealthApplication',
        operatingSystem: 'All',
        isAccessibleForFree: true,
        inLanguage: 'bn',
        url: `${origin}${selectedId ? `/calculators/${activeCalc.id}` : '/calculators'}`,
        description: activeCalc.shortExplanationBn,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'INR',
          availability: 'https://schema.org/InStock',
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: activeCalc.titleBn,
        serviceType: 'Clinical Health Calculation & Educational Interpretation',
        provider: {
          '@type': 'MedicalOrganization',
          name: 'স্বাস্থ্য দিশা (Swasthya Disha)',
        },
        areaServed: ['IN', 'BD'],
        description: activeCalc.shortExplanationBn,
      },
      {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'স্বাস্থ্য দিশা ২৬টি স্বাস্থ্য ক্যালকুলেটর',
        itemListElement: CALCULATORS.map((c, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          item: {
            '@type': 'SoftwareApplication',
            name: `${c.titleBn} (${c.titleEn})`,
            applicationCategory: 'HealthApplication',
            operatingSystem: 'All',
            url: `${origin}/calculators/${c.id}`,
            offers: {
              '@type': 'Offer',
              price: '0',
              priceCurrency: 'INR',
            },
          },
        })),
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'হোম', item: `${origin}/` },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'স্বাস্থ্য হিসাব ক্যালকুলেটর',
            item: `${origin}/calculators`,
          },
          ...(selectedId
            ? [
                {
                  '@type': 'ListItem',
                  position: 3,
                  name: activeCalc.titleBn,
                  item: `${origin}/calculators/${activeCalc.id}`,
                },
              ]
            : []),
        ],
      },
    ];
  }, [activeCalc, selectedId]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      <SeoHead
        title={`${activeCalc.titleBn} | স্বাস্থ্য হিসাব ক্যালকুলেটর – স্বাস্থ্য দিশা`}
        description={`${activeCalc.shortExplanationBn} — স্বাস্থ্য দিশার ২৬টি প্রমাণ-ভিত্তিক বাংলা স্বাস্থ্য ক্যালকুলেটর।`}
        path={selectedId ? `/calculators/${activeCalc.id}` : '/calculators'}
        schema={calcSchemas}
      />

      <Breadcrumb
        items={[
          { label: 'হোম', path: '/' },
          { label: 'স্বাস্থ্য হিসাব ক্যালকুলেটর', path: '/calculators' },
          ...(selectedId ? [{ label: activeCalc.titleBn }] : []),
        ]}
        onNavigate={onNavigate}
      />

      <div className="mb-8 pb-6 border-b border-slate-200">
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-sky-700 mb-2">
          <Calculator className="w-4 h-4" />
          {selectedId
            ? `${activeCalc.titleEn} · স্বাস্থ্য হিসাব ক্যালকুলেটর`
            : 'Health Calculators – স্বাস্থ্য হিসাব ক্যালকুলেটর (২৬টি বৈধ টুল)'}
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-2 font-display">
          {selectedId ? activeCalc.titleBn : 'স্বাস্থ্য হিসাব ক্যালকুলেটর কেন্দ্র'}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
          {selectedId
            ? activeCalc.shortExplanationBn
            : 'আন্তর্জাতিক চিকিৎসাবিজ্ঞানের বৈধতাপ্রাপ্ত সূত্র (WHO, 2021 CKD-EPI, Mifflin-St Jeor, ADAG, Friedewald, Naegele) ব্যবহার করে সহজ বাংলায় তাৎক্ষণিক ফলাফল, ব্যাখ্যা ও সীমাবদ্ধতা জানুন।'}
        </p>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-xl">
          <button
            type="button"
            onClick={() => setGroupFilter('all')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              groupFilter === 'all'
                ? 'bg-white text-sky-800 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            সবগুলো (২৬)
          </button>
          {CALCULATOR_GROUPS.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setGroupFilter(g.id)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                groupFilter === g.id
                  ? 'bg-white text-sky-800 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {g.labelBn}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ক্যালকুলেটর খুঁজুন (যেমন: eGFR, BMI)..."
            aria-label="ক্যালকুলেটর খুঁজুন"
            className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:border-sky-600 outline-none"
          />
        </div>
      </div>

      {/* Two-Column Workspace: Left Selector List + Right Active Calculator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <aside className="lg:col-span-4 space-y-2 max-h-[680px] overflow-y-auto pr-1">
          {filteredCalcs.length === 0 ? (
            <div className="p-6 text-sm text-slate-500 bg-slate-50 border border-slate-200 rounded-xl text-center">
              কোনো ক্যালকুলেটর পাওয়া যায়নি।
            </div>
          ) : (
            filteredCalcs.map((calc, idx) => {
              const isActive = calc.id === activeCalc.id;
              return (
                <button
                  key={calc.id}
                  type="button"
                  onClick={() => onNavigate(`/calculators/${calc.id}`)}
                  className={`w-full text-left p-3.5 rounded-xl border transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-sky-50 border-sky-500 text-sky-950'
                      : 'bg-white border-slate-200 text-slate-800 hover:border-sky-300 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-0.5">
                    <span className="truncate">{calc.titleEn}</span>
                    <span className="font-mono-tabular shrink-0">
                      #{String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <div className="text-sm font-bold leading-snug">{calc.titleBn}</div>
                </button>
              );
            })
          )}
        </aside>

        <div className="lg:col-span-8 space-y-6">
          <CalculatorEngine
            calculator={activeCalc}
            allArticles={articles}
            onNavigate={onNavigate}
            isDetailView={Boolean(selectedId)}
          />

          <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl flex items-start gap-3 text-xs sm:text-sm text-amber-950">
            <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              চিকিৎসাবিজ্ঞান নির্দেশিকা: অনলাইন স্বাস্থ্য ক্যালকুলেটর কেবল আনুমানিক শিক্ষামূলক তথ্য দেয়। কোনো ফলাফলের ভিত্তিতে নিজে থেকে ওষুধ শুরু বা বন্ধ করবেন না—চূড়ান্ত সিদ্ধান্তের জন্য সর্বদা নিবন্ধিত চিকিৎসকের পরামর্শ নিন।
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
