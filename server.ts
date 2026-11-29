import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.resolve(__dirname, 'data');
const ARTICLES_FILE = path.join(DATA_DIR, 'cms-articles.json');
const SUBMISSIONS_FILE = path.join(DATA_DIR, 'submissions.json');

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function readJsonFile<T>(filePath: string, fallback: T): T {
  try {
    if (fs.existsSync(filePath)) {
      return JSON.parse(fs.readFileSync(filePath, 'utf-8')) as T;
    }
  } catch {
    // ignore corrupt read and return fallback
  }
  return fallback;
}

const CATEGORY_SLUGS = [
  'general-health',
  'surgery',
  'hernia',
  'gallbladder',
  'appendix',
  'liver',
  'kidney',
  'heart-health',
  'diabetes',
  'womens-health',
  'mens-health',
  'breast-health',
  'digestive-health',
  'skin-diseases',
  'child-health',
  'nutrition-diet',
  'mental-wellness',
  'preventive-healthcare',
];

const CALCULATOR_IDS = [
  'bmi',
  'ibw',
  'bmr',
  'daily-calories',
  'water-intake',
  'body-fat',
  'whtr',
  'blood-sugar-converter',
  'hba1c-eag',
  'diabetes-risk',
  'blood-pressure',
  'resting-heart-rate',
  'heart-rate-zone',
  'ldl-cholesterol',
  'cholesterol-converter',
  'pregnancy-due-date',
  'pregnancy-week',
  'ovulation',
  'menstrual-cycle',
  'gestational-age',
  'egfr',
  'creatinine-converter',
  'daily-protein',
  'calorie-deficit',
  'macronutrient',
  'energy-converter',
];

const BUILTIN_ARTICLE_SLUGS = [
  'type-2-diabetes-bengali-guide',
  'hypertension-silent-killer-bengali',
  'gallstones-symptoms-laparoscopic-surgery',
  'pregnancy-care-trimester-guide-bengali',
  'balanced-bengali-diet-nutrition',
  'kidney-care-ckd-prevention',
  'appendicitis-emergency-signs-bengali',
  'hernia-causes-treatment-bengali',
  'fatty-liver-masld-bengali',
  'breast-health-awareness-screening',
  'gerd-acidity-gastritis-bengali',
  'child-ors-hydration-vaccination-bengali',
  'sleep-hygiene-mental-stress-bengali',
  'fungal-infection-steroid-cream-warning',
  'annual-preventive-health-checkup-guide',
];

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  // Health Check
  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 'Swasthya Disha' });
  });

  // CMS Articles API
  app.get('/api/articles', (_req, res) => {
    const customArticles = readJsonFile<Record<string, unknown>[]>(ARTICLES_FILE, []);
    res.json(customArticles);
  });

  app.post('/api/articles', (req, res) => {
    const article = req.body;
    if (!article || !article.titleBn || !article.slug || !article.categorySlug) {
      res.status(400).json({ error: 'শিরোনাম, স্লাগ ও বিভাগ প্রয়োজন।' });
      return;
    }
    ensureDataDir();
    const existing = readJsonFile<Record<string, unknown>[]>(ARTICLES_FILE, []);
    existing.unshift(article);
    fs.writeFileSync(ARTICLES_FILE, JSON.stringify(existing, null, 2), 'utf-8');
    res.status(201).json(article);
  });

  // Contact Us API with spam honeypot + arithmetic verification
  app.post('/api/contact', (req, res) => {
    const { name, email, topic, message, honeypot, captchaAns } = req.body || {};
    if (honeypot) {
      res.status(400).json({ error: 'Spam rejected' });
      return;
    }
    if (String(captchaAns).trim() !== '8') {
      res.status(400).json({ error: 'স্প্যাম যাচাই ব্যর্থ হয়েছে' });
      return;
    }
    if (!name || !email || !message || String(message).trim().length < 10) {
      res.status(400).json({ error: 'সঠিক নাম, ইমেইল ও বার্তা দিন।' });
      return;
    }
    ensureDataDir();
    const data = readJsonFile<{ contacts: unknown[]; subscribers: unknown[] }>(SUBMISSIONS_FILE, {
      contacts: [],
      subscribers: [],
    });
    data.contacts.push({
      id: Date.now(),
      name: String(name).slice(0, 120),
      email: String(email).slice(0, 160),
      topic: String(topic || 'General').slice(0, 120),
      message: String(message).slice(0, 2000),
      submittedAt: new Date().toISOString(),
    });
    fs.writeFileSync(SUBMISSIONS_FILE, JSON.stringify(data, null, 2), 'utf-8');
    res.json({ ok: true });
  });

  // Newsletter Subscription API
  app.post('/api/newsletter', (req, res) => {
    const { email, consent } = req.body || {};
    if (!email || !String(email).includes('@') || !consent) {
      res.status(400).json({ error: 'বৈধ ইমেইল এবং গোপনীয়তা নীতিতে সম্মতি প্রয়োজন।' });
      return;
    }
    ensureDataDir();
    const data = readJsonFile<{ contacts: unknown[]; subscribers: { email: string; date: string }[] }>(
      SUBMISSIONS_FILE,
      { contacts: [], subscribers: [] }
    );
    const cleanEmail = String(email).trim().toLowerCase();
    if (!data.subscribers.some((s) => s.email === cleanEmail)) {
      data.subscribers.push({ email: cleanEmail, date: new Date().toISOString() });
      fs.writeFileSync(SUBMISSIONS_FILE, JSON.stringify(data, null, 2), 'utf-8');
    }
    res.json({ ok: true });
  });

  // Dynamic XML Sitemap
  app.get('/sitemap.xml', (req, res) => {
    const baseUrl =
      process.env.APP_URL && process.env.APP_URL !== 'MY_APP_URL'
        ? process.env.APP_URL.replace(/\/+$/, '')
        : `${req.protocol}://${req.get('host')}`;

    const staticPaths = [
      '/',
      '/about',
      '/contact',
      '/articles',
      '/news',
      '/faq',
      '/editorial-policy',
      '/medical-review-policy',
      '/references',
      '/categories',
      '/calculators',
      '/medical-disclaimer',
      '/privacy-policy',
      '/terms',
      '/cookie-policy',
      '/affiliate-disclosure',
      '/advertising-policy',
      '/copyright-policy',
    ];

    const customArticles = readJsonFile<{ slug: string; lastUpdated?: string }[]>(
      ARTICLES_FILE,
      []
    );
    const allPaths = [
      ...staticPaths,
      ...CATEGORY_SLUGS.map((s) => `/category/${s}`),
      ...CALCULATOR_IDS.map((id) => `/calculators/${id}`),
      ...BUILTIN_ARTICLE_SLUGS.map((s) => `/articles/${s}`),
      ...customArticles.map((a) => `/articles/${a.slug}`),
    ];

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allPaths
  .map(
    (p) => `  <url>
    <loc>${baseUrl}${p}</loc>
    <changefreq>${p === '/' ? 'daily' : 'weekly'}</changefreq>
    <priority>${p === '/' ? '1.0' : p.startsWith('/calculators') || p.startsWith('/articles') ? '0.8' : '0.6'}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

    res.header('Content-Type', 'application/xml');
    res.send(xml);
  });

  // Robots.txt
  app.get('/robots.txt', (req, res) => {
    const baseUrl =
      process.env.APP_URL && process.env.APP_URL !== 'MY_APP_URL'
        ? process.env.APP_URL.replace(/\/+$/, '')
        : `${req.protocol}://${req.get('host')}`;

    res.header('Content-Type', 'text/plain');
    res.send(`User-agent: *
Allow: /
Disallow: /cms

Sitemap: ${baseUrl}/sitemap.xml
`);
  });

  // Vite middleware in dev, static dist in production
  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`Swasthya Disha server running on http://0.0.0.0:${port}`);
  });
}

startServer();
