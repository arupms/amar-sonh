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
  'stomach-cancer-symptoms-treatment-bengali',
  'breast-cancer-symptoms-treatment-bengali',
  'thyroid-cancer-bangla',
  'colon-cancer-symptoms-treatment-bengali',
  'gerd-symptoms-causes-treatment-bangla',
  'covid-19-pj21-perijove-variant-bangla',
  'laparoscopic-cholecystectomy-bangla',
  'laparoscopic-appendectomy-bangla',
  'prostate-cancer-lakshan-chikitsa',
  'laparoscopic-hernia-surgery-bangla',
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

  // SEP-1649 MCP Server Card Discovery
  app.get('/.well-known/mcp/server-card.json', (req, res) => {
    const baseUrl =
      process.env.APP_URL && process.env.APP_URL !== 'MY_APP_URL'
        ? process.env.APP_URL.replace(/\/+$/, '')
        : `${req.protocol}://${req.get('host')}`;

    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.json({
      $schema: 'https://static.modelcontextprotocol.io/schemas/server-card/v1.json',
      version: '1.0',
      protocolVersion: '2025-11-25',
      serverInfo: {
        name: 'com.swasthyadisha/health-portal-mcp',
        title: 'Swasthya Disha (স্বাস্থ্য দিশা)',
        version: '1.0.0',
        description:
          'Evidence-based Bengali health education portal covering 18 medical categories, clinical articles, and 26 validated health calculators.',
      },
      transport: {
        type: 'streamable-http',
        endpoint: '/mcp',
        url: `${baseUrl}/mcp`,
      },
      capabilities: {
        tools: {
          listChanged: false,
        },
        resources: {
          subscribe: false,
          listChanged: false,
        },
        prompts: {
          listChanged: false,
        },
      },
      tools: [
        {
          name: 'list_health_categories',
          description: 'Return all 18 Bengali and English health category slugs and URLs.',
          inputSchema: { type: 'object', properties: {} },
        },
        {
          name: 'calculate_bmi',
          description:
            'Calculate Body Mass Index (BMI) in kg/m² with WHO global and South Asian / ICMR interpretation.',
          inputSchema: {
            type: 'object',
            properties: {
              weightKg: { type: 'number', description: 'Weight in kilograms' },
              heightCm: { type: 'number', description: 'Height in centimeters' },
            },
            required: ['weightKg', 'heightCm'],
          },
        },
        {
          name: 'calculate_egfr',
          description:
            'Estimate kidney filtration rate (eGFR) using the race-free 2021 CKD-EPI creatinine equation.',
          inputSchema: {
            type: 'object',
            properties: {
              creatinineMgDl: { type: 'number', description: 'Serum creatinine in mg/dL' },
              age: { type: 'number', description: 'Adult age (18-110)' },
              sex: { type: 'string', enum: ['male', 'female'] },
            },
            required: ['creatinineMgDl', 'age', 'sex'],
          },
        },
      ],
      resources: [
        {
          uri: 'swasthyadisha://categories',
          name: 'Health Categories (18)',
          mimeType: 'application/json',
        },
        {
          uri: 'swasthyadisha://calculators',
          name: 'Validated Health Calculators (26)',
          mimeType: 'application/json',
        },
      ],
    });
  });

  // Streamable HTTP MCP JSON-RPC 2.0 Endpoint
  app.post('/mcp', (req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    const { jsonrpc, id = null, method, params = {} } = req.body || {};
    if (jsonrpc !== '2.0' || typeof method !== 'string') {
      res.status(400).json({
        jsonrpc: '2.0',
        id,
        error: { code: -32600, message: 'Invalid JSON-RPC 2.0 request' },
      });
      return;
    }

    if (method === 'initialize') {
      res.json({
        jsonrpc: '2.0',
        id,
        result: {
          protocolVersion: '2025-11-25',
          capabilities: {
            tools: { listChanged: false },
            resources: { subscribe: false, listChanged: false },
            prompts: { listChanged: false },
          },
          serverInfo: {
            name: 'com.swasthyadisha/health-portal-mcp',
            version: '1.0.0',
          },
        },
      });
      return;
    }

    if (method === 'ping') {
      res.json({ jsonrpc: '2.0', id, result: {} });
      return;
    }

    if (method === 'tools/list') {
      res.json({
        jsonrpc: '2.0',
        id,
        result: {
          tools: [
            {
              name: 'list_health_categories',
              description: 'List all 18 Bengali health category paths.',
              inputSchema: { type: 'object', properties: {} },
            },
            {
              name: 'calculate_bmi',
              description: 'Calculate BMI with WHO and South Asian classification.',
              inputSchema: {
                type: 'object',
                properties: {
                  weightKg: { type: 'number' },
                  heightCm: { type: 'number' },
                },
                required: ['weightKg', 'heightCm'],
              },
            },
            {
              name: 'calculate_egfr',
              description: 'Calculate eGFR using 2021 CKD-EPI creatinine equation.',
              inputSchema: {
                type: 'object',
                properties: {
                  creatinineMgDl: { type: 'number' },
                  age: { type: 'number' },
                  sex: { type: 'string', enum: ['male', 'female'] },
                },
                required: ['creatinineMgDl', 'age', 'sex'],
              },
            },
          ],
        },
      });
      return;
    }

    if (method === 'tools/call') {
      const toolName = params?.name;
      const args = params?.arguments || {};
      if (toolName === 'list_health_categories') {
        res.json({
          jsonrpc: '2.0',
          id,
          result: {
            content: [
              {
                type: 'text',
                text: JSON.stringify(CATEGORY_SLUGS.map((s) => `/category/${s}`)),
              },
            ],
          },
        });
        return;
      }
      if (toolName === 'calculate_bmi') {
        const w = Number(args.weightKg);
        const h = Number(args.heightCm);
        if (!(w > 10 && w < 350) || !(h > 60 && h < 250)) {
          res.json({
            jsonrpc: '2.0',
            id,
            error: { code: -32602, message: 'Invalid weightKg or heightCm' },
          });
          return;
        }
        const bmi = w / Math.pow(h / 100, 2);
        res.json({
          jsonrpc: '2.0',
          id,
          result: {
            content: [
              {
                type: 'text',
                text: JSON.stringify({
                  bmi: Number(bmi.toFixed(1)),
                  unit: 'kg/m²',
                  southAsianNormalRange: '18.5-22.9',
                  whoNormalRange: '18.5-24.9',
                  disclaimer: 'Educational estimate only, not a medical diagnosis.',
                }),
              },
            ],
          },
        });
        return;
      }
      if (toolName === 'calculate_egfr') {
        const scr = Number(args.creatinineMgDl);
        const age = Number(args.age);
        const sex = args.sex === 'female' ? 'female' : 'male';
        if (!(scr > 0.1 && scr <= 25) || !(age >= 18 && age <= 110)) {
          res.json({
            jsonrpc: '2.0',
            id,
            error: { code: -32602, message: 'Invalid creatinineMgDl or age' },
          });
          return;
        }
        const kappa = sex === 'female' ? 0.7 : 0.9;
        const alpha = sex === 'female' ? -0.241 : -0.302;
        const ratio = scr / kappa;
        const egfr =
          142 *
          Math.pow(Math.min(ratio, 1), alpha) *
          Math.pow(Math.max(ratio, 1), -1.2) *
          Math.pow(0.9938, age) *
          (sex === 'female' ? 1.012 : 1);
        res.json({
          jsonrpc: '2.0',
          id,
          result: {
            content: [
              {
                type: 'text',
                text: JSON.stringify({
                  egfr: Math.round(egfr),
                  unit: 'mL/min/1.73m²',
                  equation: '2021 CKD-EPI Creatinine (race-free)',
                  disclaimer: 'Educational estimate only, consult a clinician.',
                }),
              },
            ],
          },
        });
        return;
      }
      res.json({
        jsonrpc: '2.0',
        id,
        error: { code: -32601, message: `Unknown tool: ${toolName}` },
      });
      return;
    }

    if (method === 'resources/list') {
      res.json({
        jsonrpc: '2.0',
        id,
        result: {
          resources: [
            {
              uri: 'swasthyadisha://categories',
              name: 'Health Categories (18)',
              mimeType: 'application/json',
            },
            {
              uri: 'swasthyadisha://calculators',
              name: 'Validated Health Calculators (26)',
              mimeType: 'application/json',
            },
          ],
        },
      });
      return;
    }

    if (method === 'resources/read') {
      const uri = params?.uri;
      if (uri === 'swasthyadisha://categories') {
        res.json({
          jsonrpc: '2.0',
          id,
          result: {
            contents: [{ uri, mimeType: 'application/json', text: JSON.stringify(CATEGORY_SLUGS) }],
          },
        });
        return;
      }
      if (uri === 'swasthyadisha://calculators') {
        res.json({
          jsonrpc: '2.0',
          id,
          result: {
            contents: [{ uri, mimeType: 'application/json', text: JSON.stringify(CALCULATOR_IDS) }],
          },
        });
        return;
      }
      res.json({
        jsonrpc: '2.0',
        id,
        error: { code: -32002, message: 'Resource not found' },
      });
      return;
    }

    if (method === 'prompts/list') {
      res.json({ jsonrpc: '2.0', id, result: { prompts: [] } });
      return;
    }

    res.json({
      jsonrpc: '2.0',
      id,
      error: { code: -32601, message: `Method not found: ${method}` },
    });
  });

  const ROUTE_SEO_META: Record<string, { title: string; h1: string; description: string }> = {
    '/': {
      title: 'স্বাস্থ্য দিশা (Swasthya Disha) – সুস্থ থাকুন, সচেতন থাকুন',
      h1: 'স্বাস্থ্য সম্পর্কে সঠিক তথ্য জানুন, সুস্থ থাকুন',
      description:
        'সহজ বাংলায় প্রমাণ-ভিত্তিক চিকিৎসা শিক্ষা, রোগ সচেতনতা, প্রতিরোধমূলক স্বাস্থ্যসেবা এবং ২৬টি নির্ভুল স্বাস্থ্য ক্যালকুলেটর — স্বাস্থ্য দিশা।',
    },
    '/about': {
      title: 'আমাদের সম্পর্কে (About Us) | স্বাস্থ্য দিশা',
      h1: 'আমাদের সম্পর্কে: স্বাস্থ্য দিশা (Swasthya Disha)',
      description:
        'স্বাস্থ্য দিশা (Swasthya Disha) — বাংলাভাষী সাধারণ মানুষ ও রোগীদের জন্য সহজ বাংলায় প্রমাণ-ভিত্তিক চিকিৎসা শিক্ষা ও স্বাস্থ্য ক্যালকুলেটর পোর্টাল।',
    },
    '/about-us': {
      title: 'আমাদের সম্পর্কে (About Us) | স্বাস্থ্য দিশা',
      h1: 'আমাদের সম্পর্কে: স্বাস্থ্য দিশা (Swasthya Disha)',
      description:
        'স্বাস্থ্য দিশা (Swasthya Disha) — বাংলাভাষী সাধারণ মানুষ ও রোগীদের জন্য সহজ বাংলায় প্রমাণ-ভিত্তিক চিকিৎসা শিক্ষা ও স্বাস্থ্য ক্যালকুলেটর পোর্টাল।',
    },
    '/contact': {
      title: 'যোগাযোগ (Contact Us) | স্বাস্থ্য দিশা',
      h1: 'যোগাযোগ করুন',
      description:
        'স্বাস্থ্য দিশা সম্পাদকীয় দলের সাথে যোগাযোগ করুন—মতামত, তথ্য সংশোধন বা শিক্ষামূলক পরামর্শ পাঠান।',
    },
    '/contact-us': {
      title: 'যোগাযোগ (Contact Us) | স্বাস্থ্য দিশা',
      h1: 'যোগাযোগ করুন',
      description:
        'স্বাস্থ্য দিশা সম্পাদকীয় দলের সাথে যোগাযোগ করুন—মতামত, তথ্য সংশোধন বা শিক্ষামূলক পরামর্শ পাঠান।',
    },
    '/terms': {
      title: 'ব্যবহারের শর্তাবলী (Terms and Conditions) | স্বাস্থ্য দিশা',
      h1: 'ব্যবহারের শর্তাবলী (Terms and Conditions)',
      description: 'স্বাস্থ্য দিশা ওয়েবসাইট ব্যবহারের শর্তাবলী, মেধাস্বত্ব এবং সীমাবদ্ধতা।',
    },
    '/privacy-policy': {
      title: 'গোপনীয়তা নীতি (Privacy Policy – DPDP Act 2023) | স্বাস্থ্য দিশা',
      h1: 'গোপনীয়তা নীতি (Privacy Policy)',
      description:
        'স্বাস্থ্য দিশার গোপনীয়তা নীতি (Privacy Policy)—DPDP Act 2023 অনুযায়ী ডেটা সংগ্রহ, Google Analytics (G-KLF6NSBY8P), কুকি ও ব্যবহারকারীর অধিকার।',
    },
    '/privacy': {
      title: 'গোপনীয়তা নীতি (Privacy Policy – DPDP Act 2023) | স্বাস্থ্য দিশা',
      h1: 'গোপনীয়তা নীতি (Privacy Policy)',
      description:
        'স্বাস্থ্য দিশার গোপনীয়তা নীতি (Privacy Policy)—DPDP Act 2023 অনুযায়ী ডেটা সংগ্রহ, Google Analytics (G-KLF6NSBY8P), কুকি ও ব্যবহারকারীর অধিকার।',
    },
    '/medical-disclaimer': {
      title: 'চিকিৎসা সংক্রান্ত দাবিত্যাগ (Medical Disclaimer) | স্বাস্থ্য দিশা',
      h1: 'চিকিৎসা সংক্রান্ত দাবিত্যাগ (Medical Disclaimer)',
      description: 'স্বাস্থ্য দিশা পোর্টালের বাংলা ও ইংরেজি চিকিৎসা সংক্রান্ত দাবিত্যাগ ও জরুরি সতর্কবার্তা।',
    },
    '/categories': {
      title: '১৮টি স্বাস্থ্য ও চিকিৎসা বিভাগ | স্বাস্থ্য দিশা',
      h1: 'সকল স্বাস্থ্য ও চিকিৎসা বিভাগ (১৮টি)',
      description: 'সাধারণ স্বাস্থ্য, সার্জারি, ডায়াবেটিস, হৃদরোগ, কিডনি, নারী ও শিশু স্বাস্থ্যসহ ১৮টি বিভাগ।',
    },
    '/calculators': {
      title: 'স্বাস্থ্য হিসাব ক্যালকুলেটর কেন্দ্র (২৬টি) | স্বাস্থ্য দিশা',
      h1: 'স্বাস্থ্য হিসাব ক্যালকুলেটর কেন্দ্র (Health Calculators)',
      description: 'BMI, BMR, ডায়াবেটিস, হৃদরোগ, কিডনি eGFR ও নারী স্বাস্থ্যসহ ২৬টি বৈধ স্বাস্থ্য ক্যালকুলেটর।',
    },
    '/articles': {
      title: 'সকল স্বাস্থ্য প্রবন্ধ ও চিকিৎসা গাইড | স্বাস্থ্য দিশা',
      h1: 'স্বাস্থ্য প্রবন্ধ ও প্রমাণ-ভিত্তিক চিকিৎসা গাইড',
      description: 'রোগের কারণ, লক্ষণ, পরীক্ষা, চিকিৎসা ও প্রতিরোধ নিয়ে সহজ বাংলায় প্রবন্ধসমূহ।',
    },
    '/articles/stomach-cancer-symptoms-treatment-bengali': {
      title: 'পাকস্থলীর ক্যান্সার: লক্ষণ, কারণ ও চিকিৎসা | স্বাস্থ্য দিশা',
      h1: 'পাকস্থলীর ক্যান্সার: লক্ষণ, কারণ, চিকিৎসা ও প্রতিরোধ',
      description:
        'পাকস্থলীর ক্যান্সারের প্রাথমিক লক্ষণ, কারণ, পরীক্ষা, স্টেজ, চিকিৎসা ও প্রতিরোধের উপায় সহজ বাংলায় জানুন। কখন ডাক্তার দেখাবেন?',
    },
    '/stomach-cancer-symptoms-treatment-bengali': {
      title: 'পাকস্থলীর ক্যান্সার: লক্ষণ, কারণ ও চিকিৎসা | স্বাস্থ্য দিশা',
      h1: 'পাকস্থলীর ক্যান্সার: লক্ষণ, কারণ, চিকিৎসা ও প্রতিরোধ',
      description:
        'পাকস্থলীর ক্যান্সারের প্রাথমিক লক্ষণ, কারণ, পরীক্ষা, স্টেজ, চিকিৎসা ও প্রতিরোধের উপায় সহজ বাংলায় জানুন। কখন ডাক্তার দেখাবেন?',
    },
    '/articles/breast-cancer-symptoms-treatment-bengali': {
      title: 'স্তন ক্যান্সার: লক্ষণ, কারণ, পরীক্ষা ও চিকিৎসা | স্বাস্থ্য দিশা',
      h1: 'স্তন ক্যান্সার: লক্ষণ, কারণ, পরীক্ষা ও চিকিৎসা',
      description:
        'স্তন ক্যান্সারের লক্ষণ, কারণ, ঝুঁকি, নিজে স্তন পরীক্ষা, ম্যামোগ্রাফি ও আধুনিক চিকিৎসা সম্পর্কে সহজ বাংলায় জানুন।',
    },
    '/breast-cancer-symptoms-treatment-bengali': {
      title: 'স্তন ক্যান্সার: লক্ষণ, কারণ, পরীক্ষা ও চিকিৎসা | স্বাস্থ্য দিশা',
      h1: 'স্তন ক্যান্সার: লক্ষণ, কারণ, পরীক্ষা ও চিকিৎসা',
      description:
        'স্তন ক্যান্সারের লক্ষণ, কারণ, ঝুঁকি, নিজে স্তন পরীক্ষা, ম্যামোগ্রাফি ও আধুনিক চিকিৎসা সম্পর্কে সহজ বাংলায় জানুন।',
    },
    '/articles/thyroid-cancer-bangla': {
      title: 'থাইরয়েড ক্যান্সার: লক্ষণ, কারণ ও চিকিৎসা – সম্পূর্ণ গাইড',
      h1: 'থাইরয়েড ক্যান্সার: লক্ষণ, কারণ, চিকিৎসা ও প্রতিরোধ',
      description:
        'থাইরয়েড ক্যান্সারের প্রাথমিক লক্ষণ, কারণ, পরীক্ষা ও আধুনিক চিকিৎসা সম্পর্কে সহজ বাংলায় জানুন। সময়মতো ধরা পড়লে এই ক্যান্সার প্রায় সম্পূর্ণ সেরে যায়।',
    },
    '/thyroid-cancer-bangla': {
      title: 'থাইরয়েড ক্যান্সার: লক্ষণ, কারণ ও চিকিৎসা – সম্পূর্ণ গাইড',
      h1: 'থাইরয়েড ক্যান্সার: লক্ষণ, কারণ, চিকিৎসা ও প্রতিরোধ',
      description:
        'থাইরয়েড ক্যান্সারের প্রাথমিক লক্ষণ, কারণ, পরীক্ষা ও আধুনিক চিকিৎসা সম্পর্কে সহজ বাংলায় জানুন। সময়মতো ধরা পড়লে এই ক্যান্সার প্রায় সম্পূর্ণ সেরে যায়।',
    },
    '/articles/colon-cancer-symptoms-treatment-bengali': {
      title: 'কোলন ক্যান্সার: লক্ষণ, কারণ, চিকিৎসা ও প্রতিরোধ',
      h1: 'কোলন ক্যান্সার: লক্ষণ, কারণ, চিকিৎসা ও প্রতিরোধ',
      description:
        'কোলন ক্যান্সারের লক্ষণ, কারণ, স্ক্রিনিং, স্টেজ, চিকিৎসা ও প্রতিরোধের উপায় সহজ বাংলায় জানুন। কখন ডাক্তার দেখাবেন, তাও জেনে নিন।',
    },
    '/colon-cancer-symptoms-treatment-bengali': {
      title: 'কোলন ক্যান্সার: লক্ষণ, কারণ, চিকিৎসা ও প্রতিরোধ',
      h1: 'কোলন ক্যান্সার: লক্ষণ, কারণ, চিকিৎসা ও প্রতিরোধ',
      description:
        'কোলন ক্যান্সারের লক্ষণ, কারণ, স্ক্রিনিং, স্টেজ, চিকিৎসা ও প্রতিরোধের উপায় সহজ বাংলায় জানুন। কখন ডাক্তার দেখাবেন, তাও জেনে নিন।',
    },
    '/articles/gerd-symptoms-causes-treatment-bangla': {
      title: 'GERD কী? লক্ষণ, কারণ, চিকিৎসা ও খাবার তালিকা',
      h1: 'GERD (গার্ড) কী? লক্ষণ, কারণ, চিকিৎসা ও ঘরোয়া সতর্কতা',
      description:
        'GERD বা অ্যাসিড রিফ্লাক্স রোগের লক্ষণ, কারণ, পরীক্ষা, চিকিৎসা, কী খাবেন না এবং কখন ডাক্তার দেখাবেন, জানুন সহজ বাংলায়।',
    },
    '/gerd-symptoms-causes-treatment-bangla': {
      title: 'GERD কী? লক্ষণ, কারণ, চিকিৎসা ও খাবার তালিকা',
      h1: 'GERD (গার্ড) কী? লক্ষণ, কারণ, চিকিৎসা ও ঘরোয়া সতর্কতা',
      description:
        'GERD বা অ্যাসিড রিফ্লাক্স রোগের লক্ষণ, কারণ, পরীক্ষা, চিকিৎসা, কী খাবেন না এবং কখন ডাক্তার দেখাবেন, জানুন সহজ বাংলায়।',
    },
    '/articles/covid-19-pj21-perijove-variant-bangla': {
      title: 'PJ.2.1 (পেরিজোভ) কোভিড ভ্যারিয়েন্ট: লক্ষণ ও সতর্কতা',
      h1: 'COVID-19 PJ.2.1 ভ্যারিয়েন্ট: লক্ষণ, ঝুঁকি ও সতর্কতা',
      description:
        'নতুন কোভিড-১৯ ভ্যারিয়েন্ট PJ.2.1 বা পেরিজোভ কী? লক্ষণ, ঝুঁকি, টিকা, ভারতের পরিস্থিতি ও প্রতিরোধের উপায় জানুন বাংলায়।',
    },
    '/covid-19-pj21-perijove-variant-bangla': {
      title: 'PJ.2.1 (পেরিজোভ) কোভিড ভ্যারিয়েন্ট: লক্ষণ ও সতর্কতা',
      h1: 'COVID-19 PJ.2.1 ভ্যারিয়েন্ট: লক্ষণ, ঝুঁকি ও সতর্কতা',
      description:
        'নতুন কোভিড-১৯ ভ্যারিয়েন্ট PJ.2.1 বা পেরিজোভ কী? লক্ষণ, ঝুঁকি, টিকা, ভারতের পরিস্থিতি ও প্রতিরোধের উপায় জানুন বাংলায়।',
    },
    '/articles/laparoscopic-cholecystectomy-bangla': {
      title: 'ল্যাপারোস্কোপিক কোলেসিস্টেকটমি: পিত্তথলির পাথরের অপারেশন',
      h1: 'ল্যাপারোস্কোপিক কোলেসিস্টেকটমি: পিত্তথলির পাথরের অপারেশন',
      description:
        'পিত্তথলির পাথরের ল্যাপারোস্কোপিক অপারেশন কীভাবে হয়, প্রস্তুতি, ঝুঁকি, খরচের বিষয়, সুস্থ হওয়ার সময় ও খাবার সম্পর্কে জানুন।',
    },
    '/laparoscopic-cholecystectomy-bangla': {
      title: 'ল্যাপারোস্কোপিক কোলেসিস্টেকটমি: পিত্তথলির পাথরের অপারেশন',
      h1: 'ল্যাপারোস্কোপিক কোলেসিস্টেকটমি: পিত্তথলির পাথরের অপারেশন',
      description:
        'পিত্তথলির পাথরের ল্যাপারোস্কোপিক অপারেশন কীভাবে হয়, প্রস্তুতি, ঝুঁকি, খরচের বিষয়, সুস্থ হওয়ার সময় ও খাবার সম্পর্কে জানুন।',
    },
    '/articles/laparoscopic-appendectomy-bangla': {
      title: 'ল্যাপারোস্কোপিক অ্যাপেনডেক্টমি: অ্যাপেন্ডিক্স অপারেশন',
      h1: 'ল্যাপারোস্কোপিক অ্যাপেন্ডেক্টমি: অ্যাপেন্ডিক্স অপারেশন',
      description:
        'অ্যাপেন্ডিসাইটিসের লক্ষণ, ল্যাপারোস্কোপিক অ্যাপেন্ডিক্স অপারেশন, ঝুঁকি, সুস্থ হওয়ার সময় ও খাবার সম্পর্কে সহজ বাংলায় জানুন।',
    },
    '/laparoscopic-appendectomy-bangla': {
      title: 'ল্যাপারোস্কোপিক অ্যাপেনডেক্টমি: অ্যাপেন্ডিক্স অপারেশন',
      h1: 'ল্যাপারোস্কোপিক অ্যাপেন্ডেক্টমি: অ্যাপেন্ডিক্স অপারেশন',
      description:
        'অ্যাপেন্ডিসাইটিসের লক্ষণ, ল্যাপারোস্কোপিক অ্যাপেন্ডিক্স অপারেশন, ঝুঁকি, সুস্থ হওয়ার সময় ও খাবার সম্পর্কে সহজ বাংলায় জানুন।',
    },
    '/articles/prostate-cancer-lakshan-chikitsa': {
      title: 'প্রস্টেট ক্যানসার: লক্ষণ, কারণ, পরীক্ষা ও চিকিৎসা',
      h1: 'প্রস্টেট ক্যানসার: লক্ষণ, কারণ, পরীক্ষা ও চিকিৎসা',
      description:
        'প্রস্টেট ক্যানসারের প্রাথমিক লক্ষণ কী, কেন হয়, PSA টেস্ট কীভাবে হয় এবং কী কী চিকিৎসা আছে, সহজ বাংলায় জেনে নিন।',
    },
    '/prostate-cancer-lakshan-chikitsa': {
      title: 'প্রস্টেট ক্যানসার: লক্ষণ, কারণ, পরীক্ষা ও চিকিৎসা',
      h1: 'প্রস্টেট ক্যানসার: লক্ষণ, কারণ, পরীক্ষা ও চিকিৎসা',
      description:
        'প্রস্টেট ক্যানসারের প্রাথমিক লক্ষণ কী, কেন হয়, PSA টেস্ট কীভাবে হয় এবং কী কী চিকিৎসা আছে, সহজ বাংলায় জেনে নিন।',
    },
    '/articles/laparoscopic-hernia-surgery-bangla': {
      title: 'ল্যাপারোস্কোপিক হার্নিয়া সার্জারি: হার্নিয়ার অপারেশন',
      h1: 'ল্যাপারোস্কোপিক হার্নিয়া সার্জারি: হার্নিয়ার অপারেশন',
      description:
        'হার্নিয়ার লক্ষণ, ল্যাপারোস্কোপিক হার্নিয়া সার্জারি কীভাবে হয়, ঝুঁকি, সুস্থ হওয়ার সময় ও সতর্কতা সহজ বাংলায় জানুন।',
    },
    '/laparoscopic-hernia-surgery-bangla': {
      title: 'ল্যাপারোস্কোপিক হার্নিয়া সার্জারি: হার্নিয়ার অপারেশন',
      h1: 'ল্যাপারোস্কোপিক হার্নিয়া সার্জারি: হার্নিয়ার অপারেশন',
      description:
        'হার্নিয়ার লক্ষণ, ল্যাপারোস্কোপিক হার্নিয়া সার্জারি কীভাবে হয়, ঝুঁকি, সুস্থ হওয়ার সময় ও সতর্কতা সহজ বাংলায় জানুন।',
    },
    '/news': {
      title: 'চিকিৎসা সংবাদ ও জনস্বাস্থ্য আপডেট | স্বাস্থ্য দিশা',
      h1: 'চিকিৎসা সংবাদ ও জনস্বাস্থ্য আপডেট',
      description: 'WHO, ICMR, KDIGO ও CDC-এর সর্বশেষ জনস্বাস্থ্য নির্দেশিকা এবং চিকিৎসা আপডেট।',
    },
    '/faq': {
      title: 'সচরাচর জিজ্ঞাসিত প্রশ্ন (FAQ) | স্বাস্থ্য দিশা',
      h1: 'সচরাচর জিজ্ঞাসিত প্রশ্ন (FAQ)',
      description: 'স্বাস্থ্য দিশা পোর্টাল, ক্যালকুলেটর ও ব্যবহারবিধি নিয়ে সাধারণ প্রশ্নোত্তর।',
    },
  };

  const escapeHtml = (str: string) =>
    str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const injectRouteHtmlMeta = (html: string, reqPath: string) => {
    const cleanPath = reqPath.replace(/\/+$/, '') || '/';
    const meta = ROUTE_SEO_META[cleanPath] || {
      title: ROUTE_SEO_META['/'].title,
      h1: ROUTE_SEO_META['/'].h1,
      description: ROUTE_SEO_META['/'].description,
    };
    const safeTitle = escapeHtml(meta.title);
    const safeH1 = escapeHtml(meta.h1);
    const safeDesc = escapeHtml(meta.description);

    return html
      .replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`)
      .replace(
        /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/i,
        `<meta name="description" content="${safeDesc}" />`
      )
      .replace(
        /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/>/i,
        `<meta property="og:title" content="${safeTitle}" />`
      )
      .replace(
        /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/i,
        `<meta property="og:description" content="${safeDesc}" />`
      )
      .replace(
        /<meta\s+name="twitter:title"\s+content="[\s\S]*?"\s*\/>/i,
        `<meta name="twitter:title" content="${safeTitle}" />`
      )
      .replace(
        /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/>/i,
        `<meta name="twitter:description" content="${safeDesc}" />`
      )
      .replace(/<h1>[\s\S]*?<\/h1>/i, `<h1>${safeH1}</h1>`);
  };

  // Vite middleware in dev, static dist in production
  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });

    app.get('*', async (req, res, next) => {
      const reqPath = req.path || '/';
      const accept = req.headers.accept || '';
      const isAssetOrApi =
        reqPath.startsWith('/api/') ||
        reqPath.startsWith('/mcp') ||
        reqPath.startsWith('/.well-known/') ||
        reqPath.startsWith('/src/') ||
        reqPath.startsWith('/@') ||
        reqPath.startsWith('/node_modules/') ||
        /\.[a-zA-Z0-9]+$/.test(reqPath);

      const wantsHtml = !accept || accept.includes('text/html') || accept.includes('*/*');
      if (isAssetOrApi || !wantsHtml) {
        next();
        return;
      }

      try {
        const rawHtml = fs.readFileSync(path.resolve(__dirname, 'index.html'), 'utf-8');
        const seoHtml = injectRouteHtmlMeta(rawHtml, reqPath);
        const transformed = await vite.transformIndexHtml(req.originalUrl, seoHtml);
        res.status(200).setHeader('Content-Type', 'text/html; charset=utf-8').send(transformed);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });

    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir, { dotfiles: 'allow', index: false }));
    app.get('*', (req, res) => {
      const reqPath = req.path || '/';
      const isAssetOrApi =
        reqPath.startsWith('/api/') ||
        reqPath.startsWith('/mcp') ||
        reqPath.startsWith('/.well-known/') ||
        reqPath.startsWith('/assets/') ||
        reqPath.startsWith('/src/') ||
        /\.[a-zA-Z0-9]+$/.test(reqPath);
      if (isAssetOrApi) {
        res.status(404).end();
        return;
      }
      const rawHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');
      const seoHtml = injectRouteHtmlMeta(rawHtml, reqPath);
      res.status(200).setHeader('Content-Type', 'text/html; charset=utf-8').send(seoHtml);
    });
  }

  const portFlagIdx = process.argv.indexOf('--port');
  const cliPort =
    portFlagIdx !== -1 && process.argv[portFlagIdx + 1]
      ? Number(process.argv[portFlagIdx + 1])
      : undefined;
  const port = cliPort || (isProd ? Number(process.env.PORT) || 3000 : 3000);
  app.listen(port, '0.0.0.0', () => {
    console.log(`Swasthya Disha server running on http://0.0.0.0:${port}`);
  });
}

startServer();
