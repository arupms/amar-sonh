import React, { useState } from 'react';
import { Facebook, Share2, Check, MessageCircle } from 'lucide-react';

interface SocialShareProps {
  title: string;
  path: string;
}

export const SocialShare: React.FC<SocialShareProps> = ({ title, path }) => {
  const [copied, setCopied] = useState(false);
  const fullUrl =
    typeof window !== 'undefined' ? `${window.location.origin}${path}` : path;
  const encodedUrl = encodeURIComponent(fullUrl);
  const encodedTitle = encodeURIComponent(`${title} — স্বাস্থ্য দিশা`);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(fullUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored safely
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2.5 py-3">
      <span className="text-xs font-semibold text-slate-600 mr-1">শেয়ার করুন:</span>
      <a
        href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
      >
        <Facebook className="w-3.5 h-3.5" />
        Facebook
      </a>
      <a
        href={`https://api.whatsapp.com/send?text=${encodedTitle}%20${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors whitespace-nowrap shrink-0"
      >
        <MessageCircle className="w-3.5 h-3.5" />
        WhatsApp
      </a>
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
      >
        {copied ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Share2 className="w-3.5 h-3.5" />}
        {copied ? 'লিঙ্ক কপি হয়েছে' : 'লিঙ্ক কপি করুন'}
      </button>
    </div>
  );
};
