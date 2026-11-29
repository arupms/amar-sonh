import React, { useState } from 'react';
import { Menu, X, Search } from 'lucide-react';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  onOpenSearch: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPath,
  onNavigate,
  onOpenSearch,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { label: 'হোম', path: '/' },
    { label: 'স্বাস্থ্য বিভাগ', path: '/categories' },
    { label: 'ক্যালকুলেটর', path: '/calculators' },
    { label: 'প্রবন্ধ ও খবর', path: '/articles' },
    { label: 'আমাদের সম্পর্কে', path: '/about' },
  ];

  const handleNav = (path: string) => {
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNav('/');
          }}
          className="inline-flex items-center gap-2.5 text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 font-display"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 32 32"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect width="32" height="32" rx="8" fill="#0369A1" />
            <path
              d="M16 7V25M7 16H25"
              stroke="#FFFFFF"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <circle cx="24" cy="8" r="3" fill="#34D399" />
          </svg>
          <span>স্বাস্থ্য দিশা</span>
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="প্রধান নেভিগেশন"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-700"
        >
          {navItems.map((item) => {
            const active =
              item.path === '/'
                ? currentPath === '/'
                : currentPath.startsWith(item.path);
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.path);
                }}
                className={`whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 ${
                  active
                    ? 'text-sky-700 border-sky-700 font-semibold'
                    : 'border-transparent hover:text-sky-700 hover:border-sky-300'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action button (+ mobile menu button on small screens) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Search className="w-4 h-4" />
            <span>অনুসন্ধান</span>
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'মেনু বন্ধ করুন' : 'মেনু খুলুন'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 text-slate-700 hover:bg-slate-100 rounded-lg min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-1">
          {navItems.map((item) => (
            <a
              key={item.path}
              href={item.path}
              onClick={(e) => {
                e.preventDefault();
                handleNav(item.path);
              }}
              className={`block px-3 py-2.5 rounded-lg text-sm font-medium ${
                currentPath === item.path
                  ? 'bg-sky-50 text-sky-800 font-semibold'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              {item.label}
            </a>
          ))}
          <div className="pt-2 mt-2 border-t border-slate-100 grid grid-cols-2 gap-2 text-xs">
            <a
              href="/news"
              onClick={(e) => {
                e.preventDefault();
                handleNav('/news');
              }}
              className="px-3 py-2 rounded-lg text-slate-600 hover:bg-slate-50"
            >
              চিকিৎসা সংবাদ
            </a>
            <a
              href="/faq"
              onClick={(e) => {
                e.preventDefault();
                handleNav('/faq');
              }}
              className="px-3 py-2 rounded-lg text-slate-600 hover:bg-slate-50"
            >
              জিজ্ঞাসা (FAQ)
            </a>
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                handleNav('/contact');
              }}
              className="px-3 py-2 rounded-lg text-slate-600 hover:bg-slate-50"
            >
              যোগাযোগ
            </a>
            <a
              href="/medical-disclaimer"
              onClick={(e) => {
                e.preventDefault();
                handleNav('/medical-disclaimer');
              }}
              className="px-3 py-2 rounded-lg text-slate-600 hover:bg-slate-50"
            >
              চিকিৎসা দাবিত্যাগ
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
