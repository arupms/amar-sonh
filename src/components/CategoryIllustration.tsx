import React, { useState } from 'react';
import type { CategorySlug } from '../types/health';
import {
  Activity,
  HeartPulse,
  Droplets,
  Baby,
  Apple,
  ShieldCheck,
  Stethoscope,
  Brain,
  Sparkles,
  Scale,
} from 'lucide-react';

interface CategoryIllustrationProps {
  slug: CategorySlug;
  imagePath?: string;
  alt: string;
  className?: string;
}

const SVG_ICON_BY_CATEGORY: Record<CategorySlug, React.ReactNode> = {
  'general-health': <Stethoscope className="w-10 h-10 text-sky-700" strokeWidth={1.5} />,
  surgery: <Activity className="w-10 h-10 text-sky-700" strokeWidth={1.5} />,
  hernia: <ShieldCheck className="w-10 h-10 text-sky-700" strokeWidth={1.5} />,
  gallbladder: <Activity className="w-10 h-10 text-emerald-700" strokeWidth={1.5} />,
  appendix: <Activity className="w-10 h-10 text-sky-700" strokeWidth={1.5} />,
  liver: <Droplets className="w-10 h-10 text-emerald-700" strokeWidth={1.5} />,
  kidney: <Droplets className="w-10 h-10 text-sky-700" strokeWidth={1.5} />,
  'heart-health': <HeartPulse className="w-10 h-10 text-sky-700" strokeWidth={1.5} />,
  diabetes: <Droplets className="w-10 h-10 text-sky-700" strokeWidth={1.5} />,
  'womens-health': <Baby className="w-10 h-10 text-emerald-700" strokeWidth={1.5} />,
  'mens-health': <Scale className="w-10 h-10 text-sky-700" strokeWidth={1.5} />,
  'breast-health': <ShieldCheck className="w-10 h-10 text-emerald-700" strokeWidth={1.5} />,
  'digestive-health': <Apple className="w-10 h-10 text-emerald-700" strokeWidth={1.5} />,
  'skin-diseases': <Sparkles className="w-10 h-10 text-sky-700" strokeWidth={1.5} />,
  'child-health': <Baby className="w-10 h-10 text-sky-700" strokeWidth={1.5} />,
  'nutrition-diet': <Apple className="w-10 h-10 text-emerald-700" strokeWidth={1.5} />,
  'mental-wellness': <Brain className="w-10 h-10 text-sky-700" strokeWidth={1.5} />,
  'preventive-healthcare': <ShieldCheck className="w-10 h-10 text-emerald-700" strokeWidth={1.5} />,
};

export const CategoryIllustration: React.FC<CategoryIllustrationProps> = ({
  slug,
  imagePath,
  alt,
  className = 'w-full h-48',
}) => {
  const [imgError, setImgError] = useState(false);

  if (imagePath && !imgError) {
    return (
      <div className={`relative overflow-hidden bg-slate-100 ${className}`}>
        <img
          src={imagePath}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br from-sky-50 via-white to-emerald-50 border-b border-slate-200 flex items-center justify-center ${className}`}
      role="img"
      aria-label={alt}
    >
      <svg
        className="absolute inset-0 w-full h-full opacity-35 pointer-events-none"
        viewBox="0 0 400 240"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="340" cy="40" r="90" stroke="#BAE6FD" strokeWidth="1" />
        <circle cx="340" cy="40" r="56" stroke="#A7F3D0" strokeWidth="1" />
        <path
          d="M0 185 Q 90 155 180 185 T 400 175"
          stroke="#CBD5E1"
          strokeWidth="1"
          fill="none"
        />
        <path
          d="M24 24 H64 M44 4 V44"
          stroke="#7DD3FC"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
      <div className="relative z-10 flex flex-col items-center gap-2 p-4">
        <div className="w-16 h-16 rounded-2xl bg-white border border-slate-200 flex items-center justify-center shadow-xs">
          {SVG_ICON_BY_CATEGORY[slug]}
        </div>
      </div>
    </div>
  );
};
