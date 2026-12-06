import React, { useState } from 'react';
import { Facebook, Youtube, CheckCircle2, Mail } from 'lucide-react';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleLink = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !consent) {
      setStatus('error');
      setMessage('বৈধ ইমেইল দিন এবং গোপনীয়তা নীতিতে সম্মতি দিন।');
      return;
    }
    setStatus('submitting');
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, consent }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'সদস্যতা সম্পন্ন হয়নি');
      setStatus('success');
      setMessage('ধন্যবাদ! স্বাস্থ্য সচেতনতার নিউজলেটারে আপনার ইমেইল যুক্ত হয়েছে।');
      setEmail('');
    } catch {
      setStatus('error');
      setMessage('দুঃখিত, এই মুহূর্তে অনুরোধটি সম্পন্ন করা যায়নি।');
    }
  };

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          {/* Brand & Mission */}
          <div className="space-y-4">
            <div className="text-xl font-bold text-white font-display">
              স্বাস্থ্য দিশা (Swasthya Disha)
            </div>
            <p className="text-sm text-emerald-300 font-medium">সুস্থ থাকুন, সচেতন থাকুন।</p>
            <p className="text-sm text-slate-400 leading-relaxed">
              ভারত, বাংলাদেশ ও বিশ্বব্যাপী বাংলাভাষী মানুষের জন্য সহজ বাংলায় প্রমাণ-ভিত্তিক চিকিৎসা শিক্ষা, রোগ প্রতিরোধ এবং ২৬টি স্বাস্থ্য হিসাব ক্যালকুলেটর।
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-white bg-sky-700 hover:bg-sky-600 rounded-lg transition-colors"
              >
                <Facebook className="w-4 h-4" />
                Facebook পেজ
              </a>
              <a
                href="https://www.youtube.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-slate-100 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg transition-colors"
              >
                <Youtube className="w-4 h-4 text-rose-400" />
                YouTube
              </a>
            </div>
          </div>

          {/* Main & Editorial Pages */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">প্রধান ও সম্পাদকীয় পাতা</h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'হোম (Home)', path: '/' },
                { label: 'আমাদের সম্পর্কে (About Us)', path: '/about' },
                { label: 'স্বাস্থ্য বিভাগসমূহ (১৮টি)', path: '/categories' },
                { label: 'স্বাস্থ্য ক্যালকুলেটর (২৬টি)', path: '/calculators' },
                { label: 'স্বাস্থ্য প্রবন্ধ', path: '/articles' },
                { label: 'চিকিৎসা সংবাদ ও আপডেট', path: '/news' },
                { label: 'জিজ্ঞাসিত প্রশ্ন (FAQ)', path: '/faq' },
                { label: 'যোগাযোগ (Contact Us)', path: '/contact' },
              ].map((link) => (
                <li key={link.path}>
                  <a
                    href={link.path}
                    onClick={(e) => handleLink(e, link.path)}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Policies & Legal Pages */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">আইনি ও সম্পাদকীয় নীতিমালা</h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'চিকিৎসা সংক্রান্ত দাবিত্যাগ (Disclaimer)', path: '/medical-disclaimer' },
                { label: 'গোপনীয়তা নীতি (Privacy Policy)', path: '/privacy-policy' },
                { label: 'ব্যবহারের শর্তাবলী (Terms)', path: '/terms' },
                { label: 'কুকি নীতি (Cookie Policy)', path: '/cookie-policy' },
                { label: 'সম্পাদকীয় নীতিমালা (Editorial Policy)', path: '/editorial-policy' },
                { label: 'চিকিৎসা পর্যালোচনা নীতি (Medical Review)', path: '/medical-review-policy' },
                { label: 'তথ্যসূত্র ও উৎস (References)', path: '/references' },
                { label: 'বিজ্ঞাপন ও অ্যাফিলিয়েট নীতি', path: '/advertising-policy' },
                { label: 'অ্যাফিলিয়েট ডিসক্লোজার', path: '/affiliate-disclosure' },
                { label: 'কপিরাইট নীতি (Copyright)', path: '/copyright-policy' },
              ].map((link) => (
                <li key={link.path}>
                  <a
                    href={link.path}
                    onClick={(e) => handleLink(e, link.path)}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter & CMS / SEO Links */}
          <div className="space-y-5">
            <div>
              <h3 className="text-sm font-semibold text-white mb-2">স্বাস্থ্য বার্তা নিউজলেটার</h3>
              <p className="text-xs text-slate-400 mb-3">
                সাপ্তাহিক বাংলা রোগ-প্রতিরোধ গাইড ও নতুন ক্যালকুলেটর আপডেট পান।
              </p>
              <form onSubmit={handleSubscribe} className="space-y-2.5">
                <div className="flex gap-2">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="আপনার ইমেইল লিখুন"
                    aria-label="নিউজলেটারের জন্য ইমেইল"
                    className="flex-1 min-w-0 px-3 py-2 text-xs bg-slate-800 border border-slate-700 rounded-lg text-white placeholder:text-slate-500 focus:border-sky-500 outline-none"
                  />
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="px-3.5 py-2 text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Mail className="w-4 h-4 inline mr-1" />
                    সাবস্ক্রাইব
                  </button>
                </div>
                <label className="flex items-start gap-2 text-xs text-slate-400 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-0.5 accent-emerald-500"
                  />
                  <span>
                    <a
                      href="/privacy-policy"
                      onClick={(e) => handleLink(e, '/privacy-policy')}
                      className="text-sky-400 underline hover:text-sky-300"
                    >
                      গোপনীয়তা নীতি (Privacy Policy)
                    </a>{' '}
                    অনুযায়ী নিউজলেটার পেতে সম্মত।
                  </span>
                </label>
                {status === 'success' && (
                  <p className="text-xs text-emerald-400 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    {message}
                  </p>
                )}
                {status === 'error' && <p className="text-xs text-rose-400">{message}</p>}
              </form>
            </div>

            <div className="pt-4 border-t border-slate-800 space-y-2 text-xs">
              <div className="font-semibold text-slate-200">প্রশাসন ও প্রযুক্তিগত তথ্য</div>
              <div className="flex flex-wrap gap-x-4 gap-y-1.5">
                <a
                  href="/cms"
                  onClick={(e) => handleLink(e, '/cms')}
                  className="text-sky-400 hover:text-sky-300"
                >
                  প্রবন্ধ প্রকাশনা (CMS)
                </a>
                <a
                  href="/deployment"
                  onClick={(e) => handleLink(e, '/deployment')}
                  className="text-sky-400 hover:text-sky-300"
                >
                  SEO ও ডিপ্লয়মেন্ট গাইড
                </a>
                <a
                  href="/sitemap.xml"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-white"
                >
                  Sitemap XML
                </a>
                <a
                  href="/robots.txt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-white"
                >
                  Robots.txt
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © ২০২৬ স্বাস্থ্য দিশা (Swasthya Disha)। সর্বস্বত্ব সংরক্ষিত। শুধুমাত্র চিকিৎসা শিক্ষার উদ্দেশ্যে প্রকাশিত।
          </p>
          <nav aria-label="ফুটার দ্রুত লিঙ্ক" className="flex flex-wrap items-center gap-4">
            <a href="/about" onClick={(e) => handleLink(e, '/about')} className="hover:text-white transition-colors">
              About
            </a>
            <a href="/contact" onClick={(e) => handleLink(e, '/contact')} className="hover:text-white transition-colors">
              Contact
            </a>
            <a href="/terms" onClick={(e) => handleLink(e, '/terms')} className="hover:text-white transition-colors">
              Terms
            </a>
            <a href="/privacy-policy" onClick={(e) => handleLink(e, '/privacy-policy')} className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="/medical-disclaimer" onClick={(e) => handleLink(e, '/medical-disclaimer')} className="hover:text-white transition-colors">
              Medical Disclaimer
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
};
