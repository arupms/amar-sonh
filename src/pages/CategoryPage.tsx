import React from 'react';
import { Calculator, ArrowRight, BookOpen } from 'lucide-react';
import { CATEGORY_MAP, HEALTH_CATEGORIES } from '../data/categories';
import { CALCULATOR_MAP } from '../data/calculators';
import type { HealthArticle } from '../types/health';
import { CategoryIllustration } from '../components/CategoryIllustration';
import { Breadcrumb } from '../components/Breadcrumb';
import { SeoHead } from '../components/SeoHead';

interface CategoryPageProps {
  slug: string;
  articles: HealthArticle[];
  onNavigate: (path: string) => void;
}

export const CategoryPage: React.FC<CategoryPageProps> = ({
  slug,
  articles,
  onNavigate,
}) => {
  const category = CATEGORY_MAP[slug];

  if (!category) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="text-2xl font-bold text-slate-900">বিভাগটি খুঁজে পাওয়া যায়নি</h1>
        <button
          type="button"
          onClick={() => onNavigate('/categories')}
          className="px-5 py-2.5 text-sm font-semibold text-white bg-sky-700 rounded-lg cursor-pointer"
        >
          সকল স্বাস্থ্য বিভাগ দেখুন
        </button>
      </div>
    );
  }

  const categoryArticles = articles.filter((a) => a.categorySlug === category.slug);
  const relatedArticles = articles
    .filter((a) => a.categorySlug !== category.slug)
    .slice(0, 3);
  const linkedCalcs = category.relatedCalculators
    .map((id) => CALCULATOR_MAP[id])
    .filter(Boolean);

  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  const categorySchemas: Record<string, unknown>[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: `${category.nameBn} (${category.nameEn})`,
      description: category.seoDescription,
      inLanguage: 'bn',
      url: `${origin}/category/${category.slug}`,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: `${category.nameBn} স্বাস্থ্য শিক্ষা ও সচেতনতা`,
      serviceType: `${category.nameEn} Health Education`,
      description: category.introBn,
      provider: {
        '@type': 'MedicalOrganization',
        name: 'স্বাস্থ্য দিশা (Swasthya Disha)',
      },
      areaServed: ['IN', 'BD'],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'হোম', item: `${origin}/` },
        { '@type': 'ListItem', position: 2, name: 'স্বাস্থ্য বিভাগ', item: `${origin}/categories` },
        { '@type': 'ListItem', position: 3, name: category.nameBn, item: `${origin}/category/${category.slug}` },
      ],
    },
  ];

  if (categoryArticles.length > 0) {
    categorySchemas.push({
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: `${category.nameBn} বিষয়ক প্রবন্ধ`,
      itemListElement: categoryArticles.map((art, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        item: {
          '@type': 'Article',
          headline: art.titleBn,
          description: art.shortIntroBn,
          datePublished: art.publishedDate,
          dateModified: art.lastUpdated,
          url: `${origin}/articles/${art.slug}`,
        },
      })),
    });
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      <SeoHead
        title={category.seoTitle}
        description={category.seoDescription}
        path={`/category/${category.slug}`}
        schema={categorySchemas}
      />

      <Breadcrumb
        items={[
          { label: 'হোম', path: '/' },
          { label: 'স্বাস্থ্য বিভাগ', path: '/categories' },
          { label: category.nameBn },
        ]}
        onNavigate={onNavigate}
      />

      {/* Category Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pb-10 border-b border-slate-200 mb-10">
        <div className="lg:col-span-7 flex flex-col justify-center space-y-4">
          <div className="text-xs font-semibold text-sky-700">{category.nameEn}</div>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 font-display">
            {category.nameBn}
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">{category.introBn}</p>
        </div>
        <div className="lg:col-span-5">
          <CategoryIllustration
            slug={category.slug}
            imagePath={category.imagePath}
            alt={`${category.nameBn} – ${category.nameEn}`}
            className="w-full h-64 rounded-2xl border border-slate-200"
          />
        </div>
      </div>

      {/* Category Featured Articles */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-slate-900 mb-6">
          {category.nameBn} বিষয়ক প্রবন্ধসমূহ
        </h2>
        {categoryArticles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categoryArticles.map((art) => (
              <article
                key={art.id}
                onClick={() => onNavigate(`/articles/${art.slug}`)}
                className="p-6 bg-white border border-slate-200 rounded-xl hover:border-sky-400 transition-colors flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="text-xs text-slate-500 mb-2">
                    হালনাগাদ: {art.lastUpdated} · {art.readTimeMinutes} মিনিট পাঠ
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 hover:text-sky-700 mb-2 leading-snug">
                    {art.titleBn}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{art.shortIntroBn}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 text-xs font-semibold text-sky-700 inline-flex items-center gap-1">
                  সম্পূর্ণ প্রবন্ধ পড়ুন <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="p-6 bg-sky-50/60 border border-sky-200 rounded-xl space-y-3">
            <div className="flex items-center gap-2 font-semibold text-sky-900">
              <BookOpen className="w-5 h-5" />
              <span>{category.nameBn} — প্রাথমিক স্বাস্থ্য সচেতনতা সারাংশ</span>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">
              {category.shortDescBn} এই বিভাগের ওপর পূর্ণাঙ্গ বাংলা প্রবন্ধ প্রকাশনার কাজ চলমান রয়েছে। নিচে প্রদত্ত সংশ্লিষ্ট স্বাস্থ্য ক্যালকুলেটর এবং প্রতিরোধমূলক প্রবন্ধগুলো থেকে আপনি এখনই নির্ভরযোগ্য তথ্য পেতে পারেন—অথবা আমাদের{' '}
              <button
                type="button"
                onClick={() => onNavigate('/cms')}
                className="text-sky-700 underline font-medium cursor-pointer"
              >
                CMS প্রকাশনা প্যানেল
              </button>{' '}
              ব্যবহার করে এই বিভাগে নতুন প্রবন্ধ যোগ করতে পারেন।
            </p>
          </div>
        )}
      </section>

      {/* Related Calculators */}
      {linkedCalcs.length > 0 && (
        <section className="mb-12 p-6 bg-slate-50 border border-slate-200 rounded-2xl">
          <div className="flex items-center gap-2 text-lg font-bold text-slate-900 mb-4">
            <Calculator className="w-5 h-5 text-sky-700" />
            <h2>সংশ্লিষ্ট স্বাস্থ্য ক্যালকুলেটর</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {linkedCalcs.map((calc) => (
              <button
                key={calc.id}
                type="button"
                onClick={() => onNavigate(`/calculators/${calc.id}`)}
                className="text-left p-4 bg-white border border-slate-200 rounded-xl hover:border-sky-400 transition-colors cursor-pointer"
              >
                <div className="text-xs text-slate-500 mb-1">{calc.titleEn}</div>
                <div className="text-sm font-bold text-slate-900">{calc.titleBn}</div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Related Articles & Other Categories */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8 border-t border-slate-200">
        <div className="lg:col-span-7">
          <h2 className="text-xl font-bold text-slate-900 mb-4">অন্যান্য গুরুত্বপূর্ণ প্রবন্ধ</h2>
          <div className="space-y-3">
            {relatedArticles.map((art) => (
              <button
                key={art.id}
                type="button"
                onClick={() => onNavigate(`/articles/${art.slug}`)}
                className="w-full text-left p-4 bg-white border border-slate-200 rounded-xl hover:border-sky-300 transition-colors cursor-pointer"
              >
                <div className="text-xs text-sky-700 mb-1">
                  {CATEGORY_MAP[art.categorySlug]?.nameBn}
                </div>
                <div className="text-sm font-bold text-slate-900">{art.titleBn}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <h2 className="text-xl font-bold text-slate-900 mb-4">অন্যান্য স্বাস্থ্য বিভাগ</h2>
          <div className="flex flex-wrap gap-2">
            {HEALTH_CATEGORIES.filter((c) => c.slug !== category.slug)
              .slice(0, 10)
              .map((c) => (
                <button
                  key={c.slug}
                  type="button"
                  onClick={() => onNavigate(`/category/${c.slug}`)}
                  className="px-3 py-1.5 text-xs font-medium bg-white border border-slate-200 rounded-lg hover:border-sky-400 hover:text-sky-700 transition-colors cursor-pointer"
                >
                  {c.nameBn}
                </button>
              ))}
          </div>
        </div>
      </section>
    </div>
  );
};
