export type CategorySlug =
  | 'general-health'
  | 'surgery'
  | 'hernia'
  | 'gallbladder'
  | 'appendix'
  | 'liver'
  | 'kidney'
  | 'heart-health'
  | 'diabetes'
  | 'womens-health'
  | 'mens-health'
  | 'breast-health'
  | 'digestive-health'
  | 'skin-diseases'
  | 'child-health'
  | 'nutrition-diet'
  | 'mental-wellness'
  | 'preventive-healthcare';

export interface HealthCategory {
  slug: CategorySlug;
  nameBn: string;
  nameEn: string;
  shortDescBn: string;
  introBn: string;
  seoTitle: string;
  seoDescription: string;
  imagePath?: string;
  illustrationKey: CategorySlug;
  relatedCalculators: string[];
}

export interface ArticleFaq {
  question: string;
  answer: string;
}

export interface ArticleReference {
  title: string;
  source: string;
  url: string;
}

export interface HealthArticle {
  id: string;
  slug: string;
  titleBn: string;
  subtitleEn: string;
  seoTitleBn?: string;
  seoDescriptionBn?: string;
  categorySlug: CategorySlug;
  shortIntroBn: string;
  imagePath?: string;
  imageAltBn: string;
  featured?: boolean;
  popular?: boolean;
  readTimeMinutes: number;
  publishedDate: string;
  lastUpdated: string;
  authorName: string;
  authorRole: string;
  medicalReviewNote: string;
  keywords: string[];
  sections: {
    whatIsIt: string[];
    causes: string[];
    symptoms: string[];
    riskFactors: string[];
    diagnosis: string[];
    treatmentOptions: string[];
    whenToSeeDoctor: string[];
    prevention: string[];
  };
  typesTable?: {
    title: string;
    headers: string[];
    rows: string[][];
    note?: string;
  };
  screeningTable?: {
    title: string;
    intro?: string;
    headers: string[];
    rows: string[][];
    note?: string;
  };
  stageTable?: {
    title: string;
    headers: string[];
    rows: string[][];
    note?: string;
  };
  treatmentTable?: {
    title: string;
    intro?: string;
    headers: string[];
    rows: string[][];
    note?: string;
  };
  additionalGuidance?: {
    title: string;
    intro?: string;
    bullets: string[];
    footer?: string;
  }[];
  closingNoteBn?: string;
  faqs: ArticleFaq[];
  references: ArticleReference[];
  relatedArticleSlugs: string[];
  relatedCalculatorIds: string[];
}

export type CalculatorGroup =
  | 'general'
  | 'diabetes'
  | 'heart'
  | 'womens'
  | 'kidney'
  | 'nutrition';

export interface CalculatorMeta {
  id: string;
  group: CalculatorGroup;
  titleBn: string;
  titleEn: string;
  shortExplanationBn: string;
  formulaSummary: string;
  populationNoteBn: string;
  limitationsBn: string[];
  referenceTitle: string;
  referenceUrl: string;
  relatedArticleSlugs: string[];
}

export interface NewsItem {
  id: string;
  titleBn: string;
  summaryBn: string;
  sourceName: string;
  sourceUrl: string;
  dateBn: string;
  topicBn: string;
}
