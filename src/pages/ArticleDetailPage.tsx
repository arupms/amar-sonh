import React from 'react';
import { ExternalLink, AlertTriangle, Calculator, Calendar, UserCheck } from 'lucide-react';
import { CATEGORY_MAP } from '../data/categories';
import { CALCULATOR_MAP } from '../data/calculators';
import type { HealthArticle } from '../types/health';
import { CategoryIllustration } from '../components/CategoryIllustration';
import { Breadcrumb } from '../components/Breadcrumb';
import { SocialShare } from '../components/SocialShare';
import { AdSlot } from '../components/AdSlot';
import { SeoHead } from '../components/SeoHead';

interface ArticleDetailPageProps {
  slug: string;
  articles: HealthArticle[];
  onNavigate: (path: string) => void;
}

export const ArticleDetailPage: React.FC<ArticleDetailPageProps> = ({
  slug,
  articles,
  onNavigate,
}) => {
  const article = articles.find((a) => a.slug === slug);

  if (!article) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="text-2xl font-bold text-slate-900">প্রবন্ধটি পাওয়া যায়নি</h1>
        <button
          type="button"
          onClick={() => onNavigate('/articles')}
          className="px-5 py-2.5 text-sm font-semibold text-white bg-sky-700 rounded-lg cursor-pointer"
        >
          সকল প্রবন্ধ দেখুন
        </button>
      </div>
    );
  }

  const category = CATEGORY_MAP[article.categorySlug];
  const relatedArticles = articles.filter((a) =>
    article.relatedArticleSlugs.includes(a.slug)
  );
  const relatedCalcs = article.relatedCalculatorIds
    .map((id) => CALCULATOR_MAP[id])
    .filter(Boolean);

  const tocItems = [
    { id: 'what-is-it', label: '১. রোগটি কী?' },
    { id: 'causes', label: '২. কারণসমূহ' },
    { id: 'symptoms', label: '৩. লক্ষণ ও উপসর্গ' },
    { id: 'risk-factors', label: '৪. ঝুঁকির কারণসমূহ' },
    { id: 'diagnosis', label: '৫. রোগ নির্ণয়' },
    { id: 'treatment', label: '৬. চিকিৎসা পদ্ধতি' },
    { id: 'when-doctor', label: '৭. কখন ডাক্তার দেখাবেন?' },
    { id: 'prevention', label: '৮. প্রতিরোধের উপায়' },
    { id: 'faq', label: '৯. সচরাচর জিজ্ঞাসিত প্রশ্ন' },
    { id: 'references', label: '১০. তথ্যসূত্র ও উৎস' },
  ];

  const seoTitle = article.seoTitleBn || article.titleBn;
  const seoDescription = article.seoDescriptionBn || article.shortIntroBn;

  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  const articleSchemas: Record<string, unknown>[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'MedicalWebPage',
      name: seoTitle,
      headline: article.titleBn,
      alternativeHeadline: article.subtitleEn,
      description: seoDescription,
      datePublished: article.publishedDate,
      dateModified: article.lastUpdated,
      inLanguage: 'bn',
      url: `${origin}/articles/${article.slug}`,
      publisher: {
        '@type': 'MedicalOrganization',
        name: 'স্বাস্থ্য দিশা (Swasthya Disha)',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: article.titleBn,
      alternativeHeadline: article.subtitleEn,
      description: seoDescription,
      articleSection: category?.nameBn || 'Health Education',
      keywords: article.keywords.join(', '),
      datePublished: article.publishedDate,
      dateModified: article.lastUpdated,
      inLanguage: 'bn',
      mainEntityOfPage: `${origin}/articles/${article.slug}`,
      ...(article.imagePath ? { image: `${origin}${article.imagePath}` } : {}),
      author: {
        '@type': 'Organization',
        name: article.authorName,
      },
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
          name: category?.nameBn || 'স্বাস্থ্য বিভাগ',
          item: `${origin}/category/${article.categorySlug}`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: article.titleBn,
          item: `${origin}/articles/${article.slug}`,
        },
      ],
    },
  ];

  if (article.faqs.length > 0) {
    articleSchemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: article.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  }

  return (
    <article className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      <SeoHead
        title={article.seoTitleBn || `${article.titleBn} | স্বাস্থ্য দিশা`}
        description={seoDescription}
        path={`/articles/${article.slug}`}
        schema={articleSchemas}
      />

      <Breadcrumb
        items={[
          { label: 'হোম', path: '/' },
          {
            label: category?.nameBn || 'প্রবন্ধ',
            path: `/category/${article.categorySlug}`,
          },
          { label: article.titleBn },
        ]}
        onNavigate={onNavigate}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Main Editorial Reading Column */}
        <div className="lg:col-span-8">
          <header className="space-y-4 pb-6 border-b border-slate-200 mb-6">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <button
                type="button"
                onClick={() => onNavigate(`/category/${article.categorySlug}`)}
                className="font-semibold text-sky-700 hover:underline cursor-pointer"
              >
                {category?.nameBn}
              </button>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                হালনাগাদ: {article.lastUpdated}
              </span>
              <span aria-hidden="true">·</span>
              <span>{article.readTimeMinutes} মিনিট পাঠ</span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-bold text-slate-900 leading-tight font-display">
              {article.titleBn}
            </h1>
            <p className="text-sm font-medium text-slate-500">{article.subtitleEn}</p>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              {article.shortIntroBn}
            </p>

            {/* Author & Medical Source Attribution */}
            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-600 bg-slate-50 border border-slate-200 p-4 rounded-xl">
              <div className="space-y-0.5">
                <div className="font-semibold text-slate-900 flex items-center gap-1.5">
                  <UserCheck className="w-4 h-4 text-emerald-700" />
                  <span>{article.authorName}</span>
                  <span className="font-normal text-slate-500">({article.authorRole})</span>
                </div>
                <div>{article.medicalReviewNote}</div>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/editorial-policy')}
                className="text-sky-700 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                সম্পাদকীয় নীতি দেখুন
              </button>
            </div>

            <SocialShare title={article.titleBn} path={`/articles/${article.slug}`} />
          </header>

          {article.imagePath && (
            <div className="mb-8 rounded-2xl overflow-hidden border border-slate-200">
              <CategoryIllustration
                slug={article.categorySlug}
                imagePath={article.imagePath}
                alt={article.imageAltBn}
                className="w-full h-72 sm:h-96"
              />
            </div>
          )}

          {/* Table of Contents */}
          <nav
            aria-label="বিষয়সূচি"
            className="mb-8 p-5 bg-sky-50/60 border border-sky-200 rounded-xl"
          >
            <h2 className="text-sm font-bold text-slate-900 mb-3">এই প্রবন্ধের সূচিপত্র</h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
              {tocItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-sky-800 hover:underline transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Structured 10-Section Medical Prose */}
          <div className="space-y-8 text-slate-800 leading-relaxed text-[16px]">
            <section id="what-is-it">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">১. রোগটি কী?</h2>
              <div className="space-y-3">
                {article.sections.whatIsIt.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              {article.typesTable && (
                <div className="mt-6 bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3">
                  <h3 className="text-lg font-bold text-slate-900">{article.typesTable.title}</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left border-collapse">
                      <thead>
                        <tr className="border-b border-slate-300 text-slate-900">
                          {article.typesTable.headers.map((hdr, hIdx) => (
                            <th key={hIdx} className="py-2 pr-4 font-semibold">
                              {hdr}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 text-slate-700">
                        {article.typesTable.rows.map((row, rIdx) => (
                          <tr key={rIdx}>
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`py-2.5 pr-4 ${
                                  cIdx === 0 ? 'font-semibold text-sky-900 whitespace-nowrap' : ''
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  {article.typesTable.note && (
                    <p className="text-xs sm:text-sm text-slate-600">{article.typesTable.note}</p>
                  )}
                </div>
              )}
            </section>

            <section id="causes">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">২. কারণসমূহ</h2>
              <ul className="list-disc pl-5 space-y-2">
                {article.sections.causes.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </section>

            <section id="symptoms">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
                ৩. লক্ষণ ও উপসর্গ
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                {article.sections.symptoms.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </section>

            <section id="risk-factors">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
                ৪. ঝুঁকির কারণসমূহ
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                {article.sections.riskFactors.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </section>

            <AdSlot slotName="article-mid-content" />

            <section id="diagnosis">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
                ৫. রোগ নির্ণয় ও পরীক্ষা
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                {article.sections.diagnosis.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>

              {article.screeningTable && (
                <div className="mt-6 bg-sky-50/50 border border-sky-200 rounded-xl p-5 space-y-3">
                  <h3 className="text-lg font-bold text-slate-900">{article.screeningTable.title}</h3>
                  {article.screeningTable.intro && (
                    <p className="text-sm text-slate-700">{article.screeningTable.intro}</p>
                  )}
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left border-collapse">
                      <thead>
                        <tr className="border-b border-sky-300 text-slate-900">
                          {article.screeningTable.headers.map((hdr, hIdx) => (
                            <th key={hIdx} className="py-2 pr-4 font-semibold">
                              {hdr}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-sky-200/70 text-slate-700">
                        {article.screeningTable.rows.map((row, rIdx) => (
                          <tr key={rIdx}>
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`py-2.5 pr-4 ${
                                  cIdx === 0 ? 'font-semibold text-sky-900 whitespace-nowrap' : ''
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  {article.screeningTable.note && (
                    <p className="text-xs sm:text-sm text-slate-600">{article.screeningTable.note}</p>
                  )}
                </div>
              )}

              {article.stageTable && (
                <div className="mt-6 bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3">
                  <h3 className="text-lg font-bold text-slate-900">{article.stageTable.title}</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left border-collapse">
                      <thead>
                        <tr className="border-b border-slate-300 text-slate-900">
                          {article.stageTable.headers.map((hdr, hIdx) => (
                            <th key={hIdx} className="py-2 pr-4 font-semibold">
                              {hdr}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 text-slate-700">
                        {article.stageTable.rows.map((row, idx) => (
                          <tr key={idx}>
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`py-2.5 pr-4 ${
                                  cIdx === 0 ? 'font-semibold text-sky-900 whitespace-nowrap' : ''
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  {article.stageTable.note && (
                    <p className="text-xs sm:text-sm text-slate-600">{article.stageTable.note}</p>
                  )}
                </div>
              )}
            </section>

            <section id="treatment">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
                ৬. চিকিৎসা পদ্ধতি
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                {article.sections.treatmentOptions.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>

              {article.treatmentTable && (
                <div className="mt-6 bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3">
                  <h3 className="text-lg font-bold text-slate-900">{article.treatmentTable.title}</h3>
                  {article.treatmentTable.intro && (
                    <p className="text-sm text-slate-700">{article.treatmentTable.intro}</p>
                  )}
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left border-collapse">
                      <thead>
                        <tr className="border-b border-slate-300 text-slate-900">
                          {article.treatmentTable.headers.map((hdr, hIdx) => (
                            <th key={hIdx} className="py-2 pr-4 font-semibold">
                              {hdr}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 text-slate-700">
                        {article.treatmentTable.rows.map((row, rIdx) => (
                          <tr key={rIdx}>
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`py-2.5 pr-4 ${
                                  cIdx === 0 ? 'font-semibold text-sky-900 whitespace-nowrap' : ''
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  {article.treatmentTable.note && (
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {article.treatmentTable.note}
                    </p>
                  )}
                </div>
              )}
            </section>

            <section
              id="when-doctor"
              className="p-5 bg-rose-50 border border-rose-200 rounded-xl"
            >
              <h2 className="text-xl font-bold text-rose-900 mb-2.5 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 shrink-0" />
                ৭. কখন ডাক্তার দেখাবেন বা জরুরি সেবা নেবেন?
              </h2>
              <ul className="list-disc pl-5 space-y-2 text-rose-950 text-sm sm:text-base">
                {article.sections.whenToSeeDoctor.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </section>

            <section id="prevention">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
                ৮. প্রতিরোধের উপায়
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                {article.sections.prevention.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </section>

            {article.additionalGuidance && article.additionalGuidance.length > 0 && (
              <div className="space-y-6 pt-2">
                {article.additionalGuidance.map((block, idx) => (
                  <section
                    key={idx}
                    className="p-5 sm:p-6 bg-sky-50/50 border border-sky-200 rounded-xl space-y-3"
                  >
                    <h2 className="text-xl font-bold text-slate-900">{block.title}</h2>
                    {block.intro && <p className="text-sm sm:text-base text-slate-700">{block.intro}</p>}
                    <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-slate-800">
                      {block.bullets.map((b, bIdx) => (
                        <li key={bIdx}>{b}</li>
                      ))}
                    </ul>
                    {block.footer && (
                      <p className="text-sm text-slate-700 pt-1 border-t border-sky-200/70">
                        {block.footer}
                      </p>
                    )}
                  </section>
                ))}
              </div>
            )}

            {article.faqs.length > 0 && (
              <section id="faq" className="pt-4 border-t border-slate-200">
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-4">
                  ৯. সচরাচর জিজ্ঞাসিত প্রশ্ন (FAQ)
                </h2>
                <div className="space-y-4">
                  {article.faqs.map((faq, i) => (
                    <div
                      key={i}
                      className="p-4 bg-slate-50 border border-slate-200 rounded-xl"
                    >
                      <h3 className="font-bold text-slate-900 mb-1.5">{faq.question}</h3>
                      <p className="text-sm text-slate-700 leading-relaxed">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            <section id="references" className="pt-4 border-t border-slate-200">
              <h2 className="text-xl font-bold text-slate-900 mb-3">
                ১০. তথ্যসূত্র ও চিকিৎসা উৎস
              </h2>
              <ul className="space-y-2 text-sm">
                {article.references.map((ref, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="font-mono-tabular text-slate-500">[{i + 1}]</span>
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sky-700 hover:underline inline-flex items-center gap-1"
                    >
                      <span>
                        {ref.title} — <strong>{ref.source}</strong>
                      </span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                    </a>
                  </li>
                ))}
              </ul>
            </section>

            {article.closingNoteBn && (
              <section className="p-5 bg-emerald-50 border border-emerald-200 rounded-xl space-y-2">
                <h2 className="text-lg font-bold text-emerald-950">শেষ কথা</h2>
                <p className="text-sm sm:text-base text-emerald-950 leading-relaxed">
                  {article.closingNoteBn}
                </p>
              </section>
            )}

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-600 leading-relaxed">
              সতর্কীকরণ ও চিকিৎসা দাবিত্যাগ: এই লেখাটি শুধুমাত্র সাধারণ স্বাস্থ্য সচেতনতা ও শিক্ষামূলক উদ্দেশ্যে প্রকাশিত। এটি কোনো নিবন্ধিত চিকিৎসকের সরাসরি পরামর্শ, রোগ নির্ণয় বা চিকিৎসার বিকল্প নয়।
            </div>
          </div>
        </div>

        {/* Right Sidebar: Related Calculators & Related Articles */}
        <aside className="lg:col-span-4 space-y-6">
          {relatedCalcs.length > 0 && (
            <div className="p-5 bg-sky-50 border border-sky-200 rounded-xl space-y-3">
              <div className="flex items-center gap-2 font-bold text-slate-900">
                <Calculator className="w-5 h-5 text-sky-700" />
                <h2>সংশ্লিষ্ট ক্যালকুলেটর</h2>
              </div>
              <div className="space-y-2.5">
                {relatedCalcs.map((calc) => (
                  <button
                    key={calc.id}
                    type="button"
                    onClick={() => onNavigate(`/calculators/${calc.id}`)}
                    className="w-full text-left p-3.5 bg-white border border-sky-200 rounded-lg hover:border-sky-500 transition-colors cursor-pointer"
                  >
                    <div className="text-xs text-sky-700">{calc.titleEn}</div>
                    <div className="text-sm font-bold text-slate-900">{calc.titleBn}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {relatedArticles.length > 0 && (
            <div className="p-5 bg-white border border-slate-200 rounded-xl space-y-3">
              <h2 className="font-bold text-slate-900">আরও পড়ুন (সংশ্লিষ্ট প্রবন্ধ)</h2>
              <div className="divide-y divide-slate-200">
                {relatedArticles.map((ra) => (
                  <button
                    key={ra.slug}
                    type="button"
                    onClick={() => onNavigate(`/articles/${ra.slug}`)}
                    className="w-full text-left py-3 first:pt-1 last:pb-1 hover:text-sky-700 transition-colors cursor-pointer"
                  >
                    <div className="text-xs text-slate-500 mb-0.5">
                      {CATEGORY_MAP[ra.categorySlug]?.nameBn}
                    </div>
                    <div className="text-sm font-semibold text-slate-900 hover:text-sky-700 leading-snug">
                      {ra.titleBn}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          <AdSlot slotName="article-sidebar" />
        </aside>
      </div>
    </article>
  );
};
