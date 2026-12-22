/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { INITIAL_ARTICLES } from './data/articles';
import { ADDITIONAL_ARTICLES } from './data/moreArticles';
import type { HealthArticle } from './types/health';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { SearchModal } from './components/SearchModal';
import { HomePage } from './pages/HomePage';
import { CalculatorCentrePage } from './pages/CalculatorCentrePage';
import { CategoriesIndexPage } from './pages/CategoriesIndexPage';
import { CategoryPage } from './pages/CategoryPage';
import { ArticlesListPage } from './pages/ArticlesListPage';
import { ArticleDetailPage } from './pages/ArticleDetailPage';
import {
  AboutPage,
  ContactPage,
  NewsPage,
  FaqPage,
  EditorialPolicyPage,
  MedicalReviewPolicyPage,
  ReferencesPage,
} from './pages/InfoPages';
import {
  MedicalDisclaimerPage,
  PrivacyPolicyPage,
  TermsPage,
  CookiePolicyPage,
  AffiliateDisclosurePage,
  AdvertisingPolicyPage,
  CopyrightPolicyPage,
} from './pages/LegalPages';
import { CmsPage, DeploymentGuidePage } from './pages/CmsAndDeploymentPages';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

const GA_MEASUREMENT_ID = 'G-KLF6NSBY8P';
const DEFAULT_ARTICLES: HealthArticle[] = [...INITIAL_ARTICLES, ...ADDITIONAL_ARTICLES];

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    return typeof window !== 'undefined' ? window.location.pathname || '/' : '/';
  });
  const [articles, setArticles] = useState<HealthArticle[]>(DEFAULT_ARTICLES);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const isInitialRoute = useRef(true);

  // Send GA4 page_view on client-side route transitions (initial load handled by gtag config)
  useEffect(() => {
    if (isInitialRoute.current) {
      isInitialRoute.current = false;
      return;
    }
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      window.gtag('event', 'page_view', {
        send_to: GA_MEASUREMENT_ID,
        page_path: currentPath,
        page_location: window.location.href,
        page_title: document.title,
      });
    }
  }, [currentPath]);

  // Load any CMS-published articles from backend API
  useEffect(() => {
    let active = true;
    fetch('/api/articles')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: HealthArticle[] | null) => {
        if (active && Array.isArray(data) && data.length > 0) {
          const existingSlugs = new Set(DEFAULT_ARTICLES.map((a) => a.slug));
          const custom = data.filter((a) => !existingSlugs.has(a.slug));
          setArticles([...custom, ...DEFAULT_ARTICLES]);
        }
      })
      .catch(() => {
        // Silently keep built-in evidence-based articles if offline
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(window.location.pathname || '/');
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((path: string) => {
    if (path !== window.location.pathname) {
      window.history.pushState({}, '', path);
    }
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openSearch = useCallback((initialQuery = '') => {
    setSearchQuery(initialQuery);
    setSearchOpen(true);
  }, []);

  const handleArticleCreated = useCallback((article: HealthArticle) => {
    setArticles((prev) => [article, ...prev]);
  }, []);

  const renderPage = () => {
    const cleanPath = currentPath.replace(/\/+$/, '') || '/';

    if (cleanPath === '/') {
      return (
        <HomePage
          articles={articles}
          onNavigate={navigate}
          onOpenSearch={openSearch}
        />
      );
    }
    if (cleanPath === '/categories') {
      return <CategoriesIndexPage articles={articles} onNavigate={navigate} />;
    }
    if (cleanPath.startsWith('/category/')) {
      const slug = cleanPath.replace('/category/', '');
      return <CategoryPage slug={slug} articles={articles} onNavigate={navigate} />;
    }
    if (cleanPath === '/calculators') {
      return <CalculatorCentrePage articles={articles} onNavigate={navigate} />;
    }
    if (cleanPath.startsWith('/calculators/')) {
      const id = cleanPath.replace('/calculators/', '');
      return (
        <CalculatorCentrePage
          selectedId={id}
          articles={articles}
          onNavigate={navigate}
        />
      );
    }
    if (cleanPath === '/articles') {
      return <ArticlesListPage articles={articles} onNavigate={navigate} />;
    }
    if (cleanPath === '/stomach-cancer-symptoms-treatment-bengali') {
      return (
        <ArticleDetailPage
          slug="stomach-cancer-symptoms-treatment-bengali"
          articles={articles}
          onNavigate={navigate}
        />
      );
    }
    if (cleanPath === '/breast-cancer-symptoms-treatment-bengali') {
      return (
        <ArticleDetailPage
          slug="breast-cancer-symptoms-treatment-bengali"
          articles={articles}
          onNavigate={navigate}
        />
      );
    }
    if (cleanPath === '/thyroid-cancer-bangla') {
      return (
        <ArticleDetailPage
          slug="thyroid-cancer-bangla"
          articles={articles}
          onNavigate={navigate}
        />
      );
    }
    if (cleanPath === '/colon-cancer-symptoms-treatment-bengali') {
      return (
        <ArticleDetailPage
          slug="colon-cancer-symptoms-treatment-bengali"
          articles={articles}
          onNavigate={navigate}
        />
      );
    }
    if (cleanPath === '/gerd-symptoms-causes-treatment-bangla') {
      return (
        <ArticleDetailPage
          slug="gerd-symptoms-causes-treatment-bangla"
          articles={articles}
          onNavigate={navigate}
        />
      );
    }
    if (cleanPath === '/covid-19-pj21-perijove-variant-bangla') {
      return (
        <ArticleDetailPage
          slug="covid-19-pj21-perijove-variant-bangla"
          articles={articles}
          onNavigate={navigate}
        />
      );
    }
    if (cleanPath === '/laparoscopic-cholecystectomy-bangla') {
      return (
        <ArticleDetailPage
          slug="laparoscopic-cholecystectomy-bangla"
          articles={articles}
          onNavigate={navigate}
        />
      );
    }
    if (cleanPath === '/laparoscopic-appendectomy-bangla') {
      return (
        <ArticleDetailPage
          slug="laparoscopic-appendectomy-bangla"
          articles={articles}
          onNavigate={navigate}
        />
      );
    }
    if (cleanPath === '/prostate-cancer-lakshan-chikitsa') {
      return (
        <ArticleDetailPage
          slug="prostate-cancer-lakshan-chikitsa"
          articles={articles}
          onNavigate={navigate}
        />
      );
    }
    if (cleanPath === '/laparoscopic-hernia-surgery-bangla') {
      return (
        <ArticleDetailPage
          slug="laparoscopic-hernia-surgery-bangla"
          articles={articles}
          onNavigate={navigate}
        />
      );
    }
    if (cleanPath.startsWith('/articles/')) {
      const slug = cleanPath.replace('/articles/', '');
      return (
        <ArticleDetailPage
          slug={slug}
          articles={articles}
          onNavigate={navigate}
        />
      );
    }
    if (cleanPath === '/about' || cleanPath === '/about-us') return <AboutPage onNavigate={navigate} />;
    if (cleanPath === '/contact' || cleanPath === '/contact-us') return <ContactPage onNavigate={navigate} />;
    if (cleanPath === '/news') return <NewsPage onNavigate={navigate} />;
    if (cleanPath === '/faq') return <FaqPage onNavigate={navigate} />;
    if (cleanPath === '/editorial-policy') return <EditorialPolicyPage onNavigate={navigate} />;
    if (cleanPath === '/medical-review-policy') return <MedicalReviewPolicyPage onNavigate={navigate} />;
    if (cleanPath === '/references') return <ReferencesPage onNavigate={navigate} />;
    if (cleanPath === '/medical-disclaimer' || cleanPath === '/disclaimer') {
      return <MedicalDisclaimerPage onNavigate={navigate} />;
    }
    if (cleanPath === '/privacy-policy' || cleanPath === '/privacy') return <PrivacyPolicyPage onNavigate={navigate} />;
    if (
      cleanPath === '/terms' ||
      cleanPath === '/terms-and-conditions' ||
      cleanPath === '/terms-of-service'
    ) {
      return <TermsPage onNavigate={navigate} />;
    }
    if (cleanPath === '/cookie-policy') return <CookiePolicyPage onNavigate={navigate} />;
    if (cleanPath === '/affiliate-disclosure') return <AffiliateDisclosurePage onNavigate={navigate} />;
    if (cleanPath === '/advertising-policy') return <AdvertisingPolicyPage onNavigate={navigate} />;
    if (cleanPath === '/copyright-policy') return <CopyrightPolicyPage onNavigate={navigate} />;
    if (cleanPath === '/cms') {
      return (
        <CmsPage
          articles={articles}
          onArticleCreated={handleArticleCreated}
          onNavigate={navigate}
        />
      );
    }
    if (cleanPath === '/deployment') return <DeploymentGuidePage onNavigate={navigate} />;

    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="text-3xl font-bold text-slate-900 font-display">পাতাটি খুঁজে পাওয়া যায়নি (৪০৪)</h1>
        <p className="text-slate-600">আপনার অনুরোধকৃত ঠিকানাটি সঠিক নয় বা সরানো হয়েছে।</p>
        <button
          type="button"
          onClick={() => navigate('/')}
          className="px-6 py-2.5 text-sm font-semibold text-white bg-sky-700 rounded-lg cursor-pointer"
        >
          হোম পেজে ফিরে যান
        </button>
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Header
        currentPath={currentPath}
        onNavigate={navigate}
        onOpenSearch={() => openSearch('')}
      />
      <main className="flex-1">{renderPage()}</main>
      <Footer onNavigate={navigate} />
      <SearchModal
        isOpen={searchOpen}
        initialQuery={searchQuery}
        articles={articles}
        onClose={() => setSearchOpen(false)}
        onNavigate={navigate}
      />
    </div>
  );
}
