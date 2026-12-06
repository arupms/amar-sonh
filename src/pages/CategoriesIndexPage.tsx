import React from 'react';
import { ArrowRight } from 'lucide-react';
import { HEALTH_CATEGORIES } from '../data/categories';
import type { HealthArticle } from '../types/health';
import { CategoryIllustration } from '../components/CategoryIllustration';
import { Breadcrumb } from '../components/Breadcrumb';
import { SeoHead } from '../components/SeoHead';

interface CategoriesIndexPageProps {
  articles: HealthArticle[];
  onNavigate: (path: string) => void;
}

export const CategoriesIndexPage: React.FC<CategoriesIndexPageProps> = ({
  articles,
  onNavigate,
}) => {
  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  const categoryIndexSchemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: '১৮টি স্বাস্থ্য ও চিকিৎসা বিভাগ (Health Categories)',
      description:
        'সাধারণ স্বাস্থ্য, সার্জারি, হার্নিয়া, পিত্তপাথরি, ডায়াবেটিস, হৃদরোগ, কিডনি, নারী ও শিশু স্বাস্থ্যসহ ১৮টি স্বাস্থ্য বিভাগের বাংলা নির্দেশিকা।',
      inLanguage: 'bn',
      url: `${origin}/categories`,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'স্বাস্থ্য দিশা ১৮টি চিকিৎসা শিক্ষা বিভাগ',
      itemListElement: HEALTH_CATEGORIES.map((cat, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        item: {
          '@type': 'Service',
          name: `${cat.nameBn} (${cat.nameEn})`,
          description: cat.shortDescBn,
          serviceType: 'Preventive Health Education',
          url: `${origin}/category/${cat.slug}`,
        },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'হোম', item: `${origin}/` },
        { '@type': 'ListItem', position: 2, name: 'স্বাস্থ্য বিভাগসমূহ', item: `${origin}/categories` },
      ],
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      <SeoHead
        title="১৮টি স্বাস্থ্য ও চিকিৎসা বিভাগ | স্বাস্থ্য দিশা (Swasthya Disha)"
        description="সাধারণ স্বাস্থ্য, সার্জারি, হার্নিয়া, পিত্তপাথরি, ডায়াবেটিস, হৃদরোগ, কিডনি, নারী ও শিশু স্বাস্থ্যসহ ১৮টি স্বাস্থ্য বিভাগের বাংলা নির্দেশিকা।"
        path="/categories"
        schema={categoryIndexSchemas}
      />

      <Breadcrumb
        items={[
          { label: 'হোম', path: '/' },
          { label: 'স্বাস্থ্য বিভাগসমূহ' },
        ]}
        onNavigate={onNavigate}
      />

      <div className="mb-10 pb-6 border-b border-slate-200">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-2 font-display">
          সকল স্বাস্থ্য ও চিকিৎসা বিভাগ (১৮টি)
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
          আপনার প্রয়োজনীয় স্বাস্থ্য বিষয় নির্বাচন করুন—প্রতিটি বিভাগে সহজ বাংলায় রোগ পরিচিতি, সংশ্লিষ্ট প্রবন্ধ এবং বৈধ স্বাস্থ্য ক্যালকুলেটর যুক্ত করা হয়েছে।
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {HEALTH_CATEGORIES.map((cat) => {
          const count = articles.filter((a) => a.categorySlug === cat.slug).length;
          return (
            <article
              key={cat.slug}
              onClick={() => onNavigate(`/category/${cat.slug}`)}
              className="group bg-white border border-slate-200 rounded-xl overflow-hidden hover:border-sky-400 transition-colors flex flex-col cursor-pointer"
            >
              <CategoryIllustration
                slug={cat.slug}
                imagePath={cat.imagePath}
                alt={`${cat.nameBn} (${cat.nameEn}) চিকিৎসা শিক্ষা চিত্র`}
                className="w-full h-40"
              />
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-1.5">
                    <span>{cat.nameEn}</span>
                    <span>{count > 0 ? `${count}টি প্রবন্ধ` : 'প্রাথমিক নির্দেশিকা'}</span>
                  </div>
                  <h2 className="text-lg font-bold text-slate-900 group-hover:text-sky-700 mb-2">
                    {cat.nameBn}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">{cat.shortDescBn}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 text-xs font-semibold text-sky-700 inline-flex items-center gap-1">
                  বিভাগে প্রবেশ করুন <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
