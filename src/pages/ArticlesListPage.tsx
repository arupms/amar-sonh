import React, { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import { HEALTH_CATEGORIES, CATEGORY_MAP } from '../data/categories';
import type { HealthArticle } from '../types/health';
import { CategoryIllustration } from '../components/CategoryIllustration';
import { Breadcrumb } from '../components/Breadcrumb';
import { SeoHead } from '../components/SeoHead';

interface ArticlesListPageProps {
  articles: HealthArticle[];
  onNavigate: (path: string) => void;
}

export const ArticlesListPage: React.FC<ArticlesListPageProps> = ({
  articles,
  onNavigate,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    return articles.filter((a) => {
      const catOk = selectedCategory === 'all' || a.categorySlug === selectedCategory;
      const q = query.trim().toLowerCase();
      const qOk =
        !q ||
        a.titleBn.toLowerCase().includes(q) ||
        a.subtitleEn.toLowerCase().includes(q) ||
        a.shortIntroBn.toLowerCase().includes(q) ||
        a.keywords.some((k) => k.toLowerCase().includes(q));
      return catOk && qOk;
    });
  }, [articles, selectedCategory, query]);

  const articlesListSchemas = useMemo(() => {
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'বাংলা স্বাস্থ্য প্রবন্ধ সংকলন',
        description:
          'ডায়াবেটিস, হৃদরোগ, সার্জারি, পিত্তপাথরি, কিডনি, নারী ও শিশু স্বাস্থ্য বিষয়ক প্রমাণ-ভিত্তিক বাংলা প্রবন্ধ।',
        inLanguage: 'bn',
        url: `${origin}/articles`,
      },
      {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'প্রমাণ-ভিত্তিক বাংলা স্বাস্থ্য প্রবন্ধসমূহ',
        itemListElement: filtered.map((art, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          item: {
            '@type': 'Article',
            headline: art.titleBn,
            alternativeHeadline: art.subtitleEn,
            description: art.shortIntroBn,
            datePublished: art.publishedDate,
            dateModified: art.lastUpdated,
            url: `${origin}/articles/${art.slug}`,
            author: { '@type': 'Organization', name: art.authorName },
          },
        })),
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'হোম', item: `${origin}/` },
          { '@type': 'ListItem', position: 2, name: 'স্বাস্থ্য প্রবন্ধ', item: `${origin}/articles` },
        ],
      },
    ];
  }, [filtered]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      <SeoHead
        title="বাংলা স্বাস্থ্য প্রবন্ধ সংকলন | স্বাস্থ্য দিশা (Swasthya Disha)"
        description="ডায়াবেটিস, হৃদরোগ, সার্জারি, পিত্তপাথরি, কিডনি, নারী ও শিশু স্বাস্থ্য বিষয়ক প্রমাণ-ভিত্তিক বাংলা প্রবন্ধ পড়ুন।"
        path="/articles"
        schema={articlesListSchemas}
      />

      <Breadcrumb
        items={[
          { label: 'হোম', path: '/' },
          { label: 'স্বাস্থ্য প্রবন্ধ' },
        ]}
        onNavigate={onNavigate}
      />

      <div className="mb-8 pb-6 border-b border-slate-200 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-2 font-display">
            স্বাস্থ্য প্রবন্ধ ও চিকিৎসা শিক্ষা
          </h1>
          <p className="text-sm sm:text-base text-slate-600">
            প্রতিটি প্রবন্ধ প্রমাণ-ভিত্তিক চিকিৎসা নির্দেশিকা ও বিশ্বস্ত তথ্যসূত্র অনুযায়ী রচিত।
          </p>
        </div>

        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="প্রবন্ধ খুঁজুন..."
            aria-label="প্রবন্ধ খুঁজুন"
            className="w-full pl-9 pr-3 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:border-sky-600 outline-none"
          />
        </div>
      </div>

      {/* Category Filter */}
      <div className="mb-8 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setSelectedCategory('all')}
          className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
            selectedCategory === 'all'
              ? 'bg-sky-700 text-white border-sky-700'
              : 'bg-white text-slate-700 border-slate-200 hover:border-sky-300'
          }`}
        >
          সব বিভাগ ({articles.length})
        </button>
        {HEALTH_CATEGORIES.filter((c) => articles.some((a) => a.categorySlug === c.slug)).map(
          (cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => setSelectedCategory(cat.slug)}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                selectedCategory === cat.slug
                  ? 'bg-sky-700 text-white border-sky-700'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-sky-300'
              }`}
            >
              {cat.nameBn}
            </button>
          )
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="p-10 text-center bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-600">
          আপনার অনুসন্ধানের সাথে মিলে এমন কোনো প্রবন্ধ পাওয়া যায়নি।
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((art) => (
            <article
              key={art.id}
              onClick={() => onNavigate(`/articles/${art.slug}`)}
              className="group bg-white border border-slate-200 rounded-xl overflow-hidden hover:border-sky-400 transition-colors flex flex-col cursor-pointer"
            >
              <CategoryIllustration
                slug={art.categorySlug}
                imagePath={art.imagePath}
                alt={art.imageAltBn}
                className="w-full h-44"
              />
              <div className="p-5 flex-1 flex flex-col">
                <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                  <span className="font-medium text-sky-700">
                    {CATEGORY_MAP[art.categorySlug]?.nameBn}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{art.lastUpdated}</span>
                  <span aria-hidden="true">·</span>
                  <span>{art.readTimeMinutes} মিনিট</span>
                </div>
                <h2 className="text-lg font-bold text-slate-900 group-hover:text-sky-700 leading-snug mb-2">
                  {art.titleBn}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed flex-1">
                  {art.shortIntroBn}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
