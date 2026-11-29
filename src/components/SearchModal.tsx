import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Search, X, ArrowRight, Calculator, BookOpen, FolderOpen } from 'lucide-react';
import { HEALTH_CATEGORIES } from '../data/categories';
import { CALCULATORS } from '../data/calculators';
import type { HealthArticle } from '../types/health';

interface SearchModalProps {
  isOpen: boolean;
  initialQuery?: string;
  articles: HealthArticle[];
  onClose: () => void;
  onNavigate: (path: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  initialQuery = '',
  articles,
  onClose,
  onNavigate,
}) => {
  const [query, setQuery] = useState(initialQuery);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        articles: articles.slice(0, 4),
        calculators: CALCULATORS.slice(0, 4),
        categories: HEALTH_CATEGORIES.slice(0, 4),
      };
    }
    return {
      articles: articles
        .filter(
          (a) =>
            a.titleBn.toLowerCase().includes(q) ||
            a.subtitleEn.toLowerCase().includes(q) ||
            a.shortIntroBn.toLowerCase().includes(q) ||
            a.keywords.some((k) => k.toLowerCase().includes(q))
        )
        .slice(0, 6),
      calculators: CALCULATORS.filter(
        (c) =>
          c.titleBn.toLowerCase().includes(q) ||
          c.titleEn.toLowerCase().includes(q) ||
          c.shortExplanationBn.toLowerCase().includes(q)
      ).slice(0, 6),
      categories: HEALTH_CATEGORIES.filter(
        (c) =>
          c.nameBn.toLowerCase().includes(q) ||
          c.nameEn.toLowerCase().includes(q) ||
          c.shortDescBn.toLowerCase().includes(q)
      ).slice(0, 6),
    };
  }, [query, articles]);

  if (!isOpen) return null;

  const go = (path: string) => {
    onClose();
    onNavigate(path);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="স্বাস্থ্য তথ্য অনুসন্ধান"
      className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-start justify-center p-4 sm:pt-20 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200">
          <Search className="w-5 h-5 text-sky-700 shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="রোগ, প্রবন্ধ, ১৮টি বিভাগ বা ২৬টি ক্যালকুলেটর খুঁজুন..."
            className="flex-1 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="বন্ধ করুন"
            className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="max-h-[70vh] overflow-y-auto p-4 sm:p-5 space-y-6">
          {/* Calculators */}
          {results.calculators.length > 0 && (
            <div>
              <div className="flex items-center gap-1.5 text-xs font-semibold text-sky-800 mb-2">
                <Calculator className="w-4 h-4" />
                <span>স্বাস্থ্য ক্যালকুলেটর</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {results.calculators.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => go(`/calculators/${c.id}`)}
                    className="text-left p-3 rounded-lg border border-slate-200 hover:border-sky-400 hover:bg-sky-50/50 transition-colors cursor-pointer"
                  >
                    <div className="text-sm font-semibold text-slate-900">{c.titleBn}</div>
                    <div className="text-xs text-slate-500 truncate">{c.titleEn}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Articles */}
          {results.articles.length > 0 && (
            <div>
              <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-800 mb-2">
                <BookOpen className="w-4 h-4" />
                <span>স্বাস্থ্য প্রবন্ধ</span>
              </div>
              <div className="space-y-1.5">
                {results.articles.map((a) => (
                  <button
                    key={a.slug}
                    type="button"
                    onClick={() => go(`/articles/${a.slug}`)}
                    className="w-full text-left p-3 rounded-lg border border-slate-200 hover:border-sky-400 hover:bg-slate-50 flex items-center justify-between gap-3 cursor-pointer"
                  >
                    <span className="text-sm font-medium text-slate-900">{a.titleBn}</span>
                    <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Categories */}
          {results.categories.length > 0 && (
            <div>
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 mb-2">
                <FolderOpen className="w-4 h-4" />
                <span>স্বাস্থ্য বিভাগ</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {results.categories.map((cat) => (
                  <button
                    key={cat.slug}
                    type="button"
                    onClick={() => go(`/category/${cat.slug}`)}
                    className="px-3 py-1.5 text-xs font-medium bg-slate-100 hover:bg-sky-100 hover:text-sky-900 rounded-lg transition-colors cursor-pointer"
                  >
                    {cat.nameBn}
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.articles.length === 0 &&
            results.calculators.length === 0 &&
            results.categories.length === 0 && (
              <div className="py-8 text-center text-sm text-slate-500">
                দুঃখিত, “{query}” সম্পর্কিত কোনো তথ্য পাওয়া যায়নি। অন্য কীওয়ার্ড দিয়ে চেষ্টা করুন।
              </div>
            )}
        </div>
      </div>
    </div>
  );
};
