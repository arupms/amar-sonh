import React, { useState, useEffect } from 'react';
import { AlertTriangle, CheckCircle2, Info, ExternalLink, RotateCcw, Calculator } from 'lucide-react';
import type { CalculatorMeta, HealthArticle } from '../types/health';

interface CalculatorEngineProps {
  calculator: CalculatorMeta;
  allArticles: HealthArticle[];
  onNavigate: (path: string) => void;
  isDetailView?: boolean;
}

interface CalcResult {
  primaryValue: string;
  primaryLabel: string;
  statusLevel: 'normal' | 'caution' | 'warning' | 'info';
  statusText: string;
  interpretationBn: string;
  breakdown?: { label: string; value: string }[];
}

function formatDateBn(date: Date): string {
  return date.toLocaleDateString('bn-BD', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

function addDays(dateStr: string, days: number): Date {
  const d = new Date(dateStr + 'T00:00:00');
  d.setDate(d.getDate() + days);
  return d;
}

export const CalculatorEngine: React.FC<CalculatorEngineProps> = ({
  calculator,
  allArticles,
  onNavigate,
  isDetailView = false,
}) => {
  // Shared flexible form state
  const [sex, setSex] = useState<'male' | 'female'>('male');
  const [age, setAge] = useState<string>('32');
  const [weight, setWeight] = useState<string>('68');
  const [height, setHeight] = useState<string>('170');
  const [waist, setWaist] = useState<string>('84');
  const [neck, setNeck] = useState<string>('37');
  const [hip, setHip] = useState<string>('95');
  const [activity, setActivity] = useState<string>('1.375');
  const [exerciseMin, setExerciseMin] = useState<string>('30');
  const [climateHot, setClimateHot] = useState<boolean>(true);

  // Diabetes & Metabolic
  const [sugarVal, setSugarVal] = useState<string>('110');
  const [sugarDir, setSugarDir] = useState<'mg_to_mmol' | 'mmol_to_mg'>('mg_to_mmol');
  const [hba1cVal, setHba1cVal] = useState<string>('6.2');
  const [idrsAge, setIdrsAge] = useState<string>('20');
  const [idrsWaist, setIdrsWaist] = useState<string>('10');
  const [idrsActivity, setIdrsActivity] = useState<string>('20');
  const [idrsFamily, setIdrsFamily] = useState<string>('10');

  // Heart
  const [sbp, setSbp] = useState<string>('122');
  const [dbp, setDbp] = useState<string>('78');
  const [rhr, setRhr] = useState<string>('72');
  const [tc, setTc] = useState<string>('190');
  const [hdl, setHdl] = useState<string>('48');
  const [tg, setTg] = useState<string>('140');
  const [cholVal, setCholVal] = useState<string>('200');
  const [cholType, setCholType] = useState<'chol' | 'tg'>('chol');
  const [cholDir, setCholDir] = useState<'mg_to_mmol' | 'mmol_to_mg'>('mg_to_mmol');

  // Women's Health
  const todayStr = new Date().toISOString().split('T')[0];
  const defaultLmp = new Date(Date.now() - 56 * 86400000).toISOString().split('T')[0];
  const [lmpDate, setLmpDate] = useState<string>(defaultLmp);
  const [cycleLen, setCycleLen] = useState<string>('28');
  const [scanDate, setScanDate] = useState<string>(defaultLmp);
  const [scanWeeks, setScanWeeks] = useState<string>('8');
  const [scanDays, setScanDays] = useState<string>('0');

  // Kidney
  const [creatinine, setCreatinine] = useState<string>('0.95');
  const [creatDir, setCreatDir] = useState<'mg_to_umol' | 'umol_to_mg'>('mg_to_umol');

  // Nutrition
  const [proteinGoal, setProteinGoal] = useState<string>('1.0');
  const [deficitAmount, setDeficitAmount] = useState<string>('500');
  const [calTarget, setCalTarget] = useState<string>('2000');
  const [macroPreset, setMacroPreset] = useState<'balanced' | 'diabetes' | 'high_protein'>('balanced');
  const [energyVal, setEnergyVal] = useState<string>('500');
  const [energyDir, setEnergyDir] = useState<'kcal_to_kj' | 'kj_to_kcal'>('kcal_to_kj');

  const [error, setError] = useState<string>('');
  const [result, setResult] = useState<CalcResult | null>(null);

  useEffect(() => {
    setError('');
    setResult(null);
  }, [calculator.id]);

  const handleReset = () => {
    setError('');
    setResult(null);
  };

  const calculate = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const num = (v: string) => parseFloat(v);

    switch (calculator.id) {
      case 'bmi': {
        const w = num(weight);
        const h = num(height);
        if (!(w > 10 && w < 350) || !(h > 60 && h < 250)) {
          return setError('অনুগ্রহ করে সঠিক ওজন (১০–৩৫০ কেজি) এবং উচ্চতা (৬০–২৫০ সেমি) লিখুন।');
        }
        const bmi = w / Math.pow(h / 100, 2);
        let statusLevel: CalcResult['statusLevel'] = 'normal';
        let statusText = 'স্বাভাবিক ওজন (এশীয় ও WHO মানদণ্ড)';
        let interp =
          'আপনার বিএমআই এশীয় ও বৈশ্বিক স্বাভাবিক সীমার মধ্যে রয়েছে। সুষম খাদ্য ও নিয়মিত হাঁটা বজায় রাখুন।';
        if (bmi < 18.5) {
          statusLevel = 'caution';
          statusText = 'কম ওজন (Underweight)';
          interp =
            'আপনার ওজন স্বাভাবিকের তুলনায় কম। পুষ্টিকর প্রোটিনযুক্ত খাবার ও চিকিৎসকের পরামর্শ নেওয়া যেতে পারে।';
        } else if (bmi >= 23 && bmi < 25) {
          statusLevel = 'caution';
          statusText = 'অতিরিক্ত ওজন (এশীয় মানদণ্ড অনুযায়ী ঝুঁকি)';
          interp =
            'WHO বৈশ্বিক মানদণ্ডে ১৮.৫–২৪.৯ স্বাভাবিক হলেও দক্ষিণ এশীয় (ICMR/Asia-Pacific) মানদণ্ডে ২৩.০–২৪.৯ অতিরিক্ত ওজন হিসেবে ধরা হয় এবং ডায়াবেটিস/হৃদরোগের ঝুঁকি কিছুটা বাড়ে।';
        } else if (bmi >= 25 && bmi < 30) {
          statusLevel = 'warning';
          statusText = 'স্থূলতা গ্রেড-১ (এশীয়) / অতিরিক্ত ওজন (WHO)';
          interp =
            'দক্ষিণ এশীয় মানদণ্ড অনুযায়ী ২৫ বা তার বেশি BMI স্থূলতা নির্দেশ করে। খাদ্য নিয়ন্ত্রণ ও দৈনিক শারীরিক পরিশ্রম বাড়ানো প্রয়োজন।';
        } else if (bmi >= 30) {
          statusLevel = 'warning';
          statusText = 'উচ্চ স্থূলতা (Obesity)';
          interp =
            'উচ্চ BMI বিপাকীয় রোগ, ডায়াবেটিস ও উচ্চ রক্তচাপের ঝুঁকি বাড়ায়। চিকিৎসক ও পুষ্টিবিদের সাথে নিরাপদ ওজন কমানোর পরিকল্পনা করুন।';
        }
        setResult({
          primaryValue: `${bmi.toFixed(1)} kg/m²`,
          primaryLabel: 'আপনার বিএমআই (BMI)',
          statusLevel,
          statusText,
          interpretationBn: interp,
          breakdown: [
            { label: 'এশীয়-ভারতীয় স্বাভাবিক সীমা', value: '18.5 – 22.9 kg/m²' },
            { label: 'WHO বৈশ্বিক স্বাভাবিক সীমা', value: '18.5 – 24.9 kg/m²' },
          ],
        });
        break;
      }

      case 'ibw': {
        const h = num(height);
        if (!(h >= 120 && h <= 230)) {
          return setError('অনুগ্রহ করে উচ্চতা ১২০ থেকে ২৩০ সেমি-র মধ্যে লিখুন।');
        }
        const inches = h / 2.54;
        const base = sex === 'male' ? 50 : 45.5;
        const ibw = base + 2.3 * (inches - 60);
        const healthyLow = 18.5 * Math.pow(h / 100, 2);
        const healthyHigh = 22.9 * Math.pow(h / 100, 2);
        setResult({
          primaryValue: `${ibw.toFixed(1)} kg`,
          primaryLabel: 'Devine সূত্র অনুযায়ী আদর্শ ওজন',
          statusLevel: 'info',
          statusText: 'ক্লিনিক্যাল রেফারেন্স হিসাব',
          interpretationBn: `আপনার উচ্চতা অনুযায়ী Devine সূত্রে আদর্শ ওজন ${ibw.toFixed(
            1
          )} কেজি। দক্ষিণ এশীয় BMI (১৮.৫–২২.৯) অনুযায়ী সুস্থ ওজনের পরিসর ${healthyLow.toFixed(
            1
          )} থেকে ${healthyHigh.toFixed(1)} কেজি।`,
          breakdown: [
            { label: 'সুস্থ BMI পরিসর (এশীয়)', value: `${healthyLow.toFixed(1)} – ${healthyHigh.toFixed(1)} kg` },
          ],
        });
        break;
      }

      case 'bmr': {
        const w = num(weight);
        const h = num(height);
        const a = num(age);
        if (!(w > 20 && w < 300) || !(h > 90 && h < 240) || !(a >= 18 && a <= 110)) {
          return setError('সঠিক ওজন, উচ্চতা ও বয়স (১৮–১১০ বছর) লিখুন।');
        }
        const bmr =
          10 * w + 6.25 * h - 5 * a + (sex === 'male' ? 5 : -161);
        setResult({
          primaryValue: `${Math.round(bmr)} kcal/দিন`,
          primaryLabel: 'বেসাল মেটাবলিক রেট (BMR)',
          statusLevel: 'info',
          statusText: 'Mifflin-St Jeor সমীকরণ',
          interpretationBn: `সম্পূর্ণ বিশ্রামে থাকা অবস্থায়ও আপনার শরীরের মৌলিক জৈবিক কাজ চালাতে প্রতিদিন প্রায় ${Math.round(
            bmr
          )} কিলোক্যালোরি শক্তির প্রয়োজন হয়।`,
          breakdown: [
            { label: 'বসে থাকা জীবনযাত্রা (×1.2)', value: `${Math.round(bmr * 1.2)} kcal/দিন` },
            { label: 'হালকা সক্রিয় (×1.375)', value: `${Math.round(bmr * 1.375)} kcal/দিন` },
          ],
        });
        break;
      }

      case 'daily-calories': {
        const w = num(weight);
        const h = num(height);
        const a = num(age);
        const pal = num(activity);
        if (!(w > 20 && w < 300) || !(h > 90 && h < 240) || !(a >= 18 && a <= 110)) {
          return setError('সঠিক ওজন, উচ্চতা ও বয়স (১৮–১১০ বছর) লিখুন।');
        }
        const bmr = 10 * w + 6.25 * h - 5 * a + (sex === 'male' ? 5 : -161);
        const tdee = bmr * pal;
        setResult({
          primaryValue: `${Math.round(tdee)} kcal/দিন`,
          primaryLabel: 'দৈনিক মোট ক্যালোরি চাহিদা (TDEE)',
          statusLevel: 'normal',
          statusText: 'ওজন স্থির রাখার ক্যালোরি',
          interpretationBn: `আপনার বর্তমান ওজন ধরে রাখতে প্রতিদিন প্রায় ${Math.round(
            tdee
          )} ক্যালোরি প্রয়োজন। ধীরে ওজন কমাতে হলে প্রতিদিন ৩০০–৫০০ ক্যালোরি কম গ্রহণ করা যেতে পারে।`,
          breakdown: [
            { label: 'বিশ্রামকালীন BMR', value: `${Math.round(bmr)} kcal/দিন` },
            { label: 'হালকা ওজন কমাতে (−400 kcal)', value: `${Math.max(1200, Math.round(tdee - 400))} kcal/দিন` },
          ],
        });
        break;
      }

      case 'water-intake': {
        const w = num(weight);
        const ex = num(exerciseMin);
        if (!(w > 10 && w < 250) || ex < 0 || ex > 300) {
          return setError('সঠিক ওজন (১০–২৫০ কেজি) এবং ব্যায়ামের সময় (০–৩০০ মিনিট) লিখুন।');
        }
        let ml = w * 33 + (ex / 30) * 350;
        if (climateHot) ml += 300;
        const liters = ml / 1000;
        const glasses = Math.round(ml / 250);
        setResult({
          primaryValue: `${liters.toFixed(1)} লিটার/দিন`,
          primaryLabel: 'আনুমানিক দৈনিক জলের চাহিদা',
          statusLevel: 'info',
          statusText: `প্রায় ${glasses} গ্লাস (২৫০ মিলি প্রতিটি)`,
          interpretationBn: `ওজন, ব্যায়াম ও আবহাওয়া অনুযায়ী দিনে প্রায় ${liters.toFixed(
            1
          )} লিটার জল ও তরল (ডাল, স্যুপ, দুধসহ) গ্রহণ করা উপযোগী। প্রস্রাবের রং হালকা খড়ের মতো হওয়া পর্যাপ্ত হাইড্রেশনের লক্ষণ।`,
          breakdown: [
            { label: 'মিলিলিটারে পরিমাণ', value: `${Math.round(ml)} mL` },
            { label: 'বিশেষ সতর্কতা', value: 'কিডনি বা হার্ট ফেইলিওর থাকলে চিকিৎসকের নির্দেশ মানুন' },
          ],
        });
        break;
      }

      case 'body-fat': {
        const h = num(height);
        const w = num(waist);
        const n = num(neck);
        const hp = num(hip);
        if (!(h > 100 && h < 230) || !(w > 40 && w < 200) || !(n > 20 && n < 80)) {
          return setError('সঠিক উচ্চতা, কোমর ও গলার মাপ (সেমি) লিখুন।');
        }
        if (sex === 'male' && w <= n) {
          return setError('কোমরের মাপ গলার মাপের চেয়ে বেশি হতে হবে।');
        }
        if (sex === 'female' && (!(hp > 50 && hp < 200) || w + hp <= n)) {
          return setError('সঠিক নিতম্বের (Hip) মাপ লিখুন।');
        }
        let bf = 0;
        if (sex === 'male') {
          bf = 495 / (1.0324 - 0.19077 * Math.log10(w - n) + 0.15456 * Math.log10(h)) - 450;
        } else {
          bf = 495 / (1.29579 - 0.35004 * Math.log10(w + hp - n) + 0.221 * Math.log10(h)) - 450;
        }
        bf = Math.max(3, Math.min(60, bf));
        const highLimit = sex === 'male' ? 25 : 32;
        const level: CalcResult['statusLevel'] = bf >= highLimit ? 'warning' : 'normal';
        setResult({
          primaryValue: `${bf.toFixed(1)}%`,
          primaryLabel: 'আনুমানিক দেহ-চর্বির হার (U.S. Navy)',
          statusLevel: level,
          statusText: bf >= highLimit ? 'অতিরিক্ত দেহ-চর্বি সীমা' : 'গ্রহণযোগ্য ফিটনেস সীমা',
          interpretationBn:
            sex === 'male'
              ? 'পুরুষদের জন্য সাধারণ ফিটনেস/স্বাভাবিক চর্বির হার সাধারণত ১৪–২৪% এবং ২৫%-এর বেশি হলে ঝুঁকি বাড়ে।'
              : 'নারীদের জন্য স্বাভাবিক চর্বির হার সাধারণত ২১–৩১% এবং ৩২%-এর বেশি হলে বিপাকীয় ঝুঁকি বাড়ে।',
        });
        break;
      }

      case 'whtr': {
        const w = num(waist);
        const h = num(height);
        if (!(w > 40 && w < 200) || !(h > 90 && h < 230)) {
          return setError('সঠিক কোমরের পরিধি ও উচ্চতা (সেমি) লিখুন।');
        }
        const ratio = w / h;
        let statusLevel: CalcResult['statusLevel'] = 'normal';
        let statusText = 'স্বাস্থ্যকর কোমর-উচ্চতা অনুপাত (< 0.50)';
        let interp =
          'আপনার কোমরের মাপ উচ্চতার অর্ধেকের কম, যা পেটের ভেতরের চর্বি (Visceral Fat) কম থাকার ভালো ইঙ্গিত।';
        if (ratio >= 0.5 && ratio < 0.6) {
          statusLevel = 'caution';
          statusText = 'কেন্দ্রীয় স্থূলতা / বর্ধিত ঝুঁকি (0.50 – 0.59)';
          interp =
            'কোমরের মাপ উচ্চতার অর্ধেকের বেশি। পেটের মেদ কমাতে নিয়মিত হাঁটা ও পরিশোধিত শর্করা কমানো জরুরি।';
        } else if (ratio >= 0.6) {
          statusLevel = 'warning';
          statusText = 'উচ্চ বিপাকীয় ঝুঁকি (≥ 0.60)';
          interp =
            'ডায়াবেটিস, ফ্যাটি লিভার ও হৃদরোগের ঝুঁকি উল্লেখযোগ্যভাবে বেশি। চিকিৎসকের পরামর্শে রক্তচাপ, শর্করা ও লিপিড প্রোফাইল পরীক্ষা করান।';
        }
        setResult({
          primaryValue: ratio.toFixed(2),
          primaryLabel: 'কোমর ও উচ্চতার অনুপাত (WHtR)',
          statusLevel,
          statusText,
          interpretationBn: interp,
          breakdown: [
            { label: 'আপনার আদর্শ সর্বোচ্চ কোমরের মাপ', value: `< ${(h * 0.5).toFixed(1)} cm` },
          ],
        });
        break;
      }

      case 'blood-sugar-converter': {
        const v = num(sugarVal);
        if (!(v > 0 && v < 1500)) {
          return setError('অনুগ্রহ করে শূন্যের চেয়ে বড় বৈধ রক্তের শর্করার মান লিখুন।');
        }
        const converted = sugarDir === 'mg_to_mmol' ? v / 18.0182 : v * 18.0182;
        const mgdl = sugarDir === 'mg_to_mmol' ? v : converted;
        let statusLevel: CalcResult['statusLevel'] = 'info';
        let statusText = 'একক রূপান্তর সম্পন্ন';
        if (mgdl < 70) {
          statusLevel = 'warning';
          statusText = 'হাইপোগ্লাইসেমিয়া সীমা (< 70 mg/dL)';
        } else if (mgdl >= 126) {
          statusLevel = 'caution';
          statusText = 'উচ্চ শর্করা (খালি পেটে হলে ডায়াবেটিস সীমা)';
        }
        setResult({
          primaryValue:
            sugarDir === 'mg_to_mmol'
              ? `${converted.toFixed(2)} mmol/L`
              : `${Math.round(converted)} mg/dL`,
          primaryLabel: sugarDir === 'mg_to_mmol' ? 'mmol/L এককে মান' : 'mg/dL এককে মান',
          statusLevel,
          statusText,
          interpretationBn:
            'স্বাভাবিক খালি পেটে (Fasting) শর্করা ৭০–৯৯ mg/dL (৩.৯–৫.৫ mmol/L) এবং খাওয়ার ২ ঘণ্টা পর সাধারণত < ১৪০ mg/dL (< ৭.৮ mmol/L)।',
          breakdown: [
            { label: 'mg/dL', value: `${mgdl.toFixed(0)} mg/dL` },
            { label: 'mmol/L', value: `${(mgdl / 18.0182).toFixed(2)} mmol/L` },
          ],
        });
        break;
      }

      case 'hba1c-eag': {
        const a1c = num(hba1cVal);
        if (!(a1c >= 3.5 && a1c <= 20)) {
          return setError('HbA1c এর মান ৩.৫% থেকে ২০% এর মধ্যে লিখুন।');
        }
        const eagMg = 28.7 * a1c - 46.7;
        const eagMmol = eagMg / 18.0182;
        let statusLevel: CalcResult['statusLevel'] = 'normal';
        let statusText = 'স্বাভাবিক পরিসর (< 5.7%)';
        if (a1c >= 5.7 && a1c < 6.5) {
          statusLevel = 'caution';
          statusText = 'প্রি-ডায়াবেটিস সীমা (5.7% – 6.4%)';
        } else if (a1c >= 6.5) {
          statusLevel = 'warning';
          statusText = 'ডায়াবেটিস পরিসর (≥ 6.5%)';
        }
        setResult({
          primaryValue: `${Math.round(eagMg)} mg/dL (${eagMmol.toFixed(1)} mmol/L)`,
          primaryLabel: 'আনুমানিক গড় রক্তের শর্করা (eAG)',
          statusLevel,
          statusText,
          interpretationBn: `গত ২–৩ মাসে আপনার রক্তে গড় গ্লুকোজের মাত্রা প্রায় ${Math.round(
            eagMg
          )} mg/dL ছিল। অধিকাংশ প্রাপ্তবয়স্ক ডায়াবেটিস রোগীর ক্ষেত্রে চিকিৎসক HbA1c ৭.০%-এর নিচে রাখার লক্ষ্য দেন।`,
        });
        break;
      }

      case 'diabetes-risk': {
        const score = num(idrsAge) + num(idrsWaist) + num(idrsActivity) + num(idrsFamily);
        let statusLevel: CalcResult['statusLevel'] = 'normal';
        let statusText = `কম ঝুঁকি (IDRS স্কোর: ${score}/100)`;
        let interp =
          'আপনার প্রাথমিক ঝুঁকি তুলনামূলক কম। তবুও স্বাস্থ্যকর ওজন ও সক্রিয় জীবনধারা বজায় রাখুন।';
        if (score >= 30 && score < 60) {
          statusLevel = 'caution';
          statusText = `মাঝারি ঝুঁকি (IDRS স্কোর: ${score}/100)`;
          interp =
            'মাঝারি ঝুঁকি নির্দেশ করছে। বছরে অন্তত একবার খালি পেটে রক্তের শর্করা (FBG) এবং HbA1c পরীক্ষা করানো উচিত।';
        } else if (score >= 60) {
          statusLevel = 'warning';
          statusText = `উচ্চ ঝুঁকি (IDRS স্কোর: ${score}/100)`;
          interp =
            'টাইপ-২ ডায়াবেটিসের উচ্চ ঝুঁকি রয়েছে। অবিলম্বে চিকিৎসকের পরামর্শে Fasting Glucose ও HbA1c পরীক্ষা করান।';
        }
        setResult({
          primaryValue: `${score} / 100`,
          primaryLabel: 'Indian Diabetes Risk Score (IDRS)',
          statusLevel,
          statusText,
          interpretationBn: interp,
        });
        break;
      }

      case 'blood-pressure': {
        const s = num(sbp);
        const d = num(dbp);
        if (!(s >= 50 && s <= 280) || !(d >= 30 && d <= 180)) {
          return setError('সঠিক সিস্টোলিক (৫০–২৮০) এবং ডায়াস্টোলিক (৩০–১৮০) মান লিখুন।');
        }
        let statusLevel: CalcResult['statusLevel'] = 'normal';
        let statusText = 'স্বাভাবিক রক্তচাপ';
        let interp = 'আপনার রক্তচাপ আদর্শ সীমার মধ্যে রয়েছে (< 120 এবং < 80 mmHg)।';
        if (s > 180 || d > 120) {
          statusLevel = 'warning';
          statusText = 'হাইপারটেনসিভ ক্রাইসিস (অত্যন্ত উচ্চ)';
          interp =
            'বিপজ্জনকভাবে উচ্চ রক্তচাপ! বুকে ব্যথা, শ্বাসকষ্ট, মাথা ঘোরা বা দুর্বলতা থাকলে অবিলম্বে জরুরি বিভাগে যান।';
        } else if (s >= 140 || d >= 90) {
          statusLevel = 'warning';
          statusText = 'উচ্চ রক্তচাপ স্টেজ-২ (WHO ও ACC/AHA অনুযায়ী হাইপারটেনশন)';
          interp =
            'একাধিক দিনে এই মান থাকলে চিকিৎসকের পরামর্শ ও নিয়মিত ওষুধ/জীবনযাত্রার পরিবর্তন অপরিহার্য।';
        } else if (s >= 130 || d >= 80) {
          statusLevel = 'caution';
          statusText = 'স্টেজ-১ উচ্চ রক্তচাপ (ACC/AHA) / উচ্চ-স্বাভাবিক (WHO)';
          interp =
            'লবণ কমানো, ওজন নিয়ন্ত্রণ ও নিয়মিত হাঁটার পাশাপাশি চিকিৎসকের পরামর্শ নিন।';
        } else if (s >= 120 && d < 80) {
          statusLevel = 'caution';
          statusText = 'বর্ধিত রক্তচাপ (Elevated)';
          interp =
            'এখনই সতর্ক না হলে ভবিষ্যতে উচ্চ রক্তচাপ হতে পারে। খাবারে কাঁচা লবণ বর্জন করুন।';
        } else if (s < 90 || d < 60) {
          statusLevel = 'caution';
          statusText = 'নিম্ন রক্তচাপ (Hypotension সীমা)';
          interp =
            'যদি মাথা ঘোরা বা দুর্বলতা থাকে তবে চিকিৎসককে দেখান; উপসর্গ না থাকলে অনেকের ক্ষেত্রে এটি স্বাভাবিক হতে পারে।';
        }
        setResult({
          primaryValue: `${Math.round(s)} / ${Math.round(d)} mmHg`,
          primaryLabel: 'পরিমাপকৃত রক্তচাপ',
          statusLevel,
          statusText,
          interpretationBn: interp,
        });
        break;
      }

      case 'resting-heart-rate': {
        const hr = num(rhr);
        if (!(hr >= 25 && hr <= 220)) {
          return setError('বিশ্রামকালীন হৃদস্পন্দন ২৫ থেকে ২২০ bpm-এর মধ্যে লিখুন।');
        }
        let statusLevel: CalcResult['statusLevel'] = 'normal';
        let statusText = 'স্বাভাবিক বিশ্রামকালীন হৃদস্পন্দন (৬০–১০০ bpm)';
        let interp =
          'সুস্থ প্রাপ্তবয়স্কদের স্বাভাবিক বিশ্রামকালীন হৃদস্পন্দন প্রতি মিনিটে ৬০ থেকে ১০০ বিট। সাধারণত ৬০–৭৫ এর মধ্যে থাকা ভালো কার্ডিওভাসকুলার ফিটনেস বোঝায়।';
        if (hr < 60) {
          statusLevel = 'caution';
          statusText = 'ব্র্যাডিকার্ডিয়া সীমা (< ৬০ bpm)';
          interp =
            'নিয়মিত ব্যায়ামকারীদের ক্ষেত্রে এটি স্বাভাবিক হতে পারে, তবে মাথা ঘোরা, ক্লান্তি বা বিটা-ব্লকার ওষুধ না খেলে চিকিৎসকের পরামর্শ নিন।';
        } else if (hr > 100) {
          statusLevel = 'warning';
          statusText = 'ট্যাকিকার্ডিয়া সীমা (> ১০০ bpm)';
          interp =
            'সম্পূর্ণ বিশ্রামেও ১০০-এর বেশি থাকলে জ্বর, রক্তস্বল্পতা, থাইরয়েড বা হৃদরোগের পরীক্ষা করার জন্য চিকিৎসকের পরামর্শ নিন।';
        }
        setResult({
          primaryValue: `${Math.round(hr)} bpm`,
          primaryLabel: 'বিশ্রামকালীন হৃদস্পন্দন',
          statusLevel,
          statusText,
          interpretationBn: interp,
        });
        break;
      }

      case 'heart-rate-zone': {
        const a = num(age);
        const hr = num(rhr);
        if (!(a >= 15 && a <= 100) || !(hr >= 35 && hr <= 130)) {
          return setError('সঠিক বয়স (১৫–১০০) এবং বিশ্রামকালীন হৃদস্পন্দন (৩৫–১৩০ bpm) লিখুন।');
        }
        const hrmax = Math.round(208 - 0.7 * a);
        const hrr = hrmax - hr;
        const zone = (low: number, high: number) =>
          `${Math.round(hrr * low + hr)} – ${Math.round(hrr * high + hr)} bpm`;
        setResult({
          primaryValue: `${hrmax} bpm`,
          primaryLabel: 'আনুমানিক সর্বোচ্চ হার্ট রেট (Tanaka)',
          statusLevel: 'info',
          statusText: 'Karvonen হার্ট রেট রিজার্ভ জোন',
          interpretationBn:
            'হৃদযন্ত্র সুস্থ রাখতে সপ্তাহে অন্তত ১৫০ মিনিট মাঝারি তীব্রতার (Zone 2–3) ব্যায়াম যেমন দ্রুত হাঁটা বা সাইক্লিং অত্যন্ত উপকারী।',
          breakdown: [
            { label: 'হালকা ওয়ার্ম-আপ (৫০–৬০%)', value: zone(0.5, 0.6) },
            { label: 'চর্বি ও স্ট্যামিনা জোন (৬০–৭০%)', value: zone(0.6, 0.7) },
            { label: 'অ্যারোবিক/কার্ডিও জোন (৭০–৮০%)', value: zone(0.7, 0.8) },
            { label: 'উচ্চ তীব্রতা জোন (৮০–৯০%)', value: zone(0.8, 0.9) },
          ],
        });
        break;
      }

      case 'ldl-cholesterol': {
        const t = num(tc);
        const h = num(hdl);
        const g = num(tg);
        if (!(t > 50 && t < 800) || !(h > 10 && h < 200) || !(g > 20 && g < 2000)) {
          return setError('লিপিড প্রোফাইলের বৈধ mg/dL মান লিখুন।');
        }
        if (g >= 400) {
          return setError(
            'গুরুত্বপূর্ণ সতর্কতা: Triglycerides ≥ 400 mg/dL হলে Friedewald সূত্র অকার্যকর হয়। ল্যাবে Direct LDL পরীক্ষা করান।'
          );
        }
        const ldl = t - h - g / 5;
        if (ldl < 0) {
          return setError('প্রদত্ত মানগুলো পরস্পর সামঞ্জস্যপূর্ণ নয়, অনুগ্রহ করে রিপোর্ট যাচাই করুন।');
        }
        let statusLevel: CalcResult['statusLevel'] = 'normal';
        let statusText = 'আদর্শ LDL মাত্রা (< ১০০ mg/dL)';
        if (ldl >= 100 && ldl < 130) {
          statusLevel = 'caution';
          statusText = 'স্বাভাবিকের উপরের সীমা (১০০–১২৯ mg/dL)';
        } else if (ldl >= 130 && ldl < 160) {
          statusLevel = 'caution';
          statusText = 'বর্ডারলাইন উচ্চ (১৩০–১৫৯ mg/dL)';
        } else if (ldl >= 160) {
          statusLevel = 'warning';
          statusText = 'উচ্চ LDL কোলেস্টেরল (≥ ১৬০ mg/dL)';
        }
        setResult({
          primaryValue: `${Math.round(ldl)} mg/dL`,
          primaryLabel: 'আনুমানিক LDL কোলেস্টেরল (Friedewald)',
          statusLevel,
          statusText,
          interpretationBn:
            'ডায়াবেটিস বা হৃদরোগ থাকলে চিকিৎসক সাধারণত LDL ৭০ বা ৫৫ mg/dL-এর নিচে রাখার লক্ষ্য নির্ধারণ করেন। Non-HDL কোলেস্টেরল: ' +
            `${Math.round(t - h)} mg/dL।`,
        });
        break;
      }

      case 'cholesterol-converter': {
        const v = num(cholVal);
        if (!(v > 0 && v < 3000)) {
          return setError('বৈধ সংখ্যা লিখুন।');
        }
        const factor = cholType === 'chol' ? 38.67 : 88.57;
        const out = cholDir === 'mg_to_mmol' ? v / factor : v * factor;
        setResult({
          primaryValue:
            cholDir === 'mg_to_mmol' ? `${out.toFixed(2)} mmol/L` : `${Math.round(out)} mg/dL`,
          primaryLabel: cholType === 'chol' ? 'কোলেস্টেরল রূপান্তরিত মান' : 'ট্রাইগ্লিসারাইড রূপান্তরিত মান',
          statusLevel: 'info',
          statusText: `ফ্যাক্টর: ${factor}`,
          interpretationBn:
            'আদর্শ Total Cholesterol সাধারণত < ২০০ mg/dL (< ৫.২ mmol/L) এবং খালি পেটে Triglycerides < ১৫০ mg/dL (< ১.৭ mmol/L)।',
        });
        break;
      }

      case 'pregnancy-due-date': {
        if (!lmpDate) return setError('শেষ মাসিকের প্রথম দিন নির্বাচন করুন।');
        const cLen = num(cycleLen);
        if (!(cLen >= 20 && cLen <= 45)) {
          return setError('মাসিক চক্রের দৈর্ঘ্য ২০ থেকে ৪৫ দিনের মধ্যে দিন।');
        }
        const offset = 280 + (cLen - 28);
        const edd = addDays(lmpDate, offset);
        setResult({
          primaryValue: formatDateBn(edd),
          primaryLabel: 'প্রসবের সম্ভাব্য তারিখ (EDD)',
          statusLevel: 'info',
          statusText: 'Naegele’s Rule অনুযায়ী',
          interpretationBn:
            'সন্তান প্রসব ৩৭ থেকে ৪২ সপ্তাহের মধ্যে হলে তা পূর্ণ-মেয়াদি (Full-term) ধরা হয়। প্রথম ত্রৈমাসিকের আল্ট্রাসাউন্ড স্ক্যানে সবচেয়ে নির্ভুল তারিখ পাওয়া যায়।',
        });
        break;
      }

      case 'pregnancy-week': {
        if (!lmpDate) return setError('শেষ মাসিকের প্রথম দিন নির্বাচন করুন।');
        const lmp = new Date(lmpDate + 'T00:00:00');
        const now = new Date();
        const diffDays = Math.floor((now.getTime() - lmp.getTime()) / 86400000);
        if (diffDays < 0 || diffDays > 305) {
          return setError('LMP তারিখটি আজকের আগে এবং ৪৩ সপ্তাহের মধ্যে হতে হবে।');
        }
        const weeks = Math.floor(diffDays / 7);
        const remDays = diffDays % 7;
        const trimester =
          weeks < 13 ? 'প্রথম ত্রৈমাসিক (১–১২ সপ্তাহ)' : weeks < 28 ? 'দ্বিতীয় ত্রৈমাসিক (১৩–২৭ সপ্তাহ)' : 'তৃতীয় ত্রৈমাসিক (২৮–৪০ সপ্তাহ)';
        setResult({
          primaryValue: `${weeks} সপ্তাহ ${remDays} দিন`,
          primaryLabel: 'বর্তমান গর্ভাবস্থার সময়কাল',
          statusLevel: 'normal',
          statusText: trimester,
          interpretationBn: `আপনি বর্তমানে ${trimester}-এ রয়েছেন। নিয়মিত অ্যান্টিনেটাল চেকআপ, ফলিক অ্যাসিড/আয়রন এবং চিকিৎসকের পরামর্শ মেনে চলুন।`,
        });
        break;
      }

      case 'ovulation': {
        if (!lmpDate) return setError('শেষ মাসিকের প্রথম দিন নির্বাচন করুন।');
        const cLen = num(cycleLen);
        if (!(cLen >= 21 && cLen <= 40)) {
          return setError('মাসিক চক্রের দৈর্ঘ্য ২১ থেকে ৪০ দিনের মধ্যে দিন।');
        }
        const ovuDayOffset = cLen - 14;
        const ovuDate = addDays(lmpDate, ovuDayOffset);
        const fertileStart = addDays(lmpDate, ovuDayOffset - 5);
        const fertileEnd = addDays(lmpDate, ovuDayOffset + 1);
        setResult({
          primaryValue: formatDateBn(ovuDate),
          primaryLabel: 'সম্ভাব্য ডিম্বস্ফোটনের (Ovulation) দিন',
          statusLevel: 'info',
          statusText: `উর্বর সময়কাল: ${formatDateBn(fertileStart)} – ${formatDateBn(fertileEnd)}`,
          interpretationBn:
            'পরবর্তী মাসিকের প্রায় ১৪ দিন আগে সাধারণত ডিম্বস্ফোটন ঘটে। অনিয়মিত মাসিক বা PCOS থাকলে এই অনুমান পরিবর্তিত হতে পারে।',
        });
        break;
      }

      case 'menstrual-cycle': {
        if (!lmpDate) return setError('শেষ মাসিকের প্রথম দিন নির্বাচন করুন।');
        const cLen = num(cycleLen);
        if (!(cLen >= 18 && cLen <= 45)) {
          return setError('মাসিক চক্রের গড় দৈর্ঘ্য ১৮ থেকে ৪৫ দিনের মধ্যে দিন।');
        }
        const next1 = addDays(lmpDate, cLen);
        const next2 = addDays(lmpDate, cLen * 2);
        const next3 = addDays(lmpDate, cLen * 3);
        const normal = cLen >= 21 && cLen <= 35;
        setResult({
          primaryValue: formatDateBn(next1),
          primaryLabel: 'পরবর্তী মাসিকের সম্ভাব্য তারিখ',
          statusLevel: normal ? 'normal' : 'caution',
          statusText: normal ? 'স্বাভাবিক চক্র দৈর্ঘ্য (২১–৩৫ দিন)' : 'অস্বাভাবিক চক্র দৈর্ঘ্য—চিকিৎসক পরামর্শযোগ্য',
          interpretationBn:
            normal
              ? 'আপনার চক্রের দৈর্ঘ্য স্বাভাবিক পরিসরের মধ্যে রয়েছে।'
              : '২১ দিনের কম বা ৩৫ দিনের বেশি চক্র হলে হরমোন, থাইরয়েড বা পিসিওএস মূল্যায়নের জন্য গাইনি চিকিৎসকের পরামর্শ নিন।',
          breakdown: [
            { label: 'দ্বিতীয় পরবর্তী তারিখ', value: formatDateBn(next2) },
            { label: 'তৃতীয় পরবর্তী তারিখ', value: formatDateBn(next3) },
          ],
        });
        break;
      }

      case 'gestational-age': {
        if (!scanDate) return setError('পূর্ববর্তী আল্ট্রাসাউন্ড বা LMP তারিখ নির্বাচন করুন।');
        const sw = num(scanWeeks);
        const sd = num(scanDays);
        if (isNaN(sw) || sw < 0 || sw > 42 || isNaN(sd) || sd < 0 || sd > 6) {
          return setError('সঠিক সপ্তাহ (০–৪২) ও দিন (০–৬) লিখুন।');
        }
        const sDate = new Date(scanDate + 'T00:00:00');
        const now = new Date();
        const elapsed = Math.floor((now.getTime() - sDate.getTime()) / 86400000);
        const totalDays = sw * 7 + sd + elapsed;
        if (totalDays < 0 || totalDays > 305) {
          return setError('তারিখ ও গর্ভকালীন বয়সের সমন্বয় ০ থেকে ৪৩ সপ্তাহের মধ্যে হতে হবে।');
        }
        const curW = Math.floor(totalDays / 7);
        const curD = totalDays % 7;
        const edd = addDays(scanDate, 280 - (sw * 7 + sd));
        setResult({
          primaryValue: `${curW} সপ্তাহ ${curD} দিন`,
          primaryLabel: 'আজকের গর্ভকালীন বয়স (Gestational Age)',
          statusLevel: 'normal',
          statusText: `সমন্বিত EDD: ${formatDateBn(edd)}`,
          interpretationBn: `পূর্ববর্তী রিপোর্টের ভিত্তিতে আজ আপনার গর্ভকালীন বয়স ${curW} সপ্তাহ ${curD} দিন।`,
        });
        break;
      }

      case 'egfr': {
        const scr = num(creatinine);
        const a = num(age);
        if (!(scr > 0.1 && scr <= 25) || !(a >= 18 && a <= 110)) {
          return setError('সঠিক সিরাম ক্রিয়েটিনিন (0.1–25 mg/dL) এবং বয়স (১৮–১১০ বছর) লিখুন।');
        }
        // 2021 CKD-EPI Creatinine Race-Free Equation
        const kappa = sex === 'female' ? 0.7 : 0.9;
        const alpha = sex === 'female' ? -0.241 : -0.302;
        const ratio = scr / kappa;
        const minTerm = Math.pow(Math.min(ratio, 1), alpha);
        const maxTerm = Math.pow(Math.max(ratio, 1), -1.2);
        const ageTerm = Math.pow(0.9938, a);
        const sexFactor = sex === 'female' ? 1.012 : 1;
        const egfr = 142 * minTerm * maxTerm * ageTerm * sexFactor;

        let stage = 'G1 (স্বাভাবিক বা উচ্চ, ≥ 90)';
        let level: CalcResult['statusLevel'] = 'normal';
        let interp =
          'eGFR ≥ 90 mL/min/1.73m² সাধারণত স্বাভাবিক কিডনির ফিল্টারিং ক্ষমতা নির্দেশ করে (যদি প্রস্রাবে অ্যালবুমিন বা কাঠামোগত ক্ষতি না থাকে)।';
        if (egfr >= 60 && egfr < 90) {
          stage = 'G2 (সামান্য হ্রাস, 60–89)';
          level = 'info';
          interp = 'বয়স ও প্রস্রাবের uACR পরীক্ষার সাথে মিলিয়ে চিকিৎসক মূল্যায়ন করবেন।';
        } else if (egfr >= 45 && egfr < 60) {
          stage = 'G3a (মৃদু থেকে মাঝারি হ্রাস, 45–59)';
          level = 'caution';
          interp = 'কিডনির কার্যকারিতা কিছুটা কমেছে। নেফ্রোলজিস্ট দেখানো ও ব্যথানাশক ওষুধ (NSAID) বর্জন করা জরুরি।';
        } else if (egfr >= 30 && egfr < 45) {
          stage = 'G3b (মাঝারি থেকে গুরুতর হ্রাস, 30–44)';
          level = 'warning';
          interp = 'বিশেষজ্ঞ নেফ্রোলজিস্টের নিয়মিত তত্ত্বাবধান, রক্তচাপ ও শর্করা নিয়ন্ত্রণ অপরিহার্য।';
        } else if (egfr >= 15 && egfr < 30) {
          stage = 'G4 (গুরুতর হ্রাস, 15–29)';
          level = 'warning';
          interp = 'অবিলম্বে নেফ্রোলজিস্টের অধীনে চিকিৎসা ও খাদ্যতালিকা অনুসরণ করুন।';
        } else if (egfr < 15) {
          stage = 'G5 (কিডনি বিকল পর্যায়, < 15)';
          level = 'warning';
          interp = 'অবিলম্বে নেফ্রোলজি বিশেষজ্ঞের জরুরি চিকিৎসা ও রেনাল রিপ্লেসমেন্ট মূল্যায়ন প্রয়োজন।';
        }
        setResult({
          primaryValue: `${Math.round(egfr)} mL/min/1.73m²`,
          primaryLabel: 'eGFR (২০২১ CKD-EPI সমীকরণ)',
          statusLevel: level,
          statusText: `KDIGO স্টেজ: ${stage}`,
          interpretationBn: interp,
        });
        break;
      }

      case 'creatinine-converter': {
        const cr = num(creatinine);
        if (!(cr > 0 && cr < 3000)) {
          return setError('বৈধ ক্রিয়েটিনিন মান লিখুন।');
        }
        const out = creatDir === 'mg_to_umol' ? cr * 88.42 : cr / 88.42;
        setResult({
          primaryValue:
            creatDir === 'mg_to_umol' ? `${Math.round(out)} µmol/L` : `${out.toFixed(2)} mg/dL`,
          primaryLabel: 'রূপান্তরিত সিরাম ক্রিয়েটিনিন',
          statusLevel: 'info',
          statusText: 'রূপান্তর ফ্যাক্টর: 88.42',
          interpretationBn:
            'প্রাপ্তবয়স্কদের সাধারণ রেফারেন্স প্রায় ০.৬–১.২ mg/dL (৫৩–১০৬ µmol/L), তবে কিডনি স্বাস্থ্য বুঝতে eGFR হিসাব করা বেশি নির্ভরযোগ্য।',
        });
        break;
      }

      case 'daily-protein': {
        const w = num(weight);
        const factor = num(proteinGoal);
        if (!(w > 15 && w < 250)) {
          return setError('সঠিক ওজন (১৫–২৫০ কেজি) লিখুন।');
        }
        const grams = w * factor;
        setResult({
          primaryValue: `${Math.round(grams)} গ্রাম/দিন`,
          primaryLabel: 'দৈনিক প্রোটিনের চাহিদা',
          statusLevel: 'normal',
          statusText: `${factor} g/kg শরীরের ওজন অনুযায়ী`,
          interpretationBn: `প্রতিদিন প্রায় ${Math.round(
            grams
          )} গ্রাম প্রোটিন পেতে খাদ্যতালিকায় মাছ, ডিম, ডাল, টক দই, ছানা বা মুরগির মাংস ভাগ করে রাখুন। (১টি মাঝারি ডিমে ~৬ গ্রাম ও ১ বাটি ঘন ডালে ~৭ গ্রাম প্রোটিন থাকে)।`,
        });
        break;
      }

      case 'calorie-deficit': {
        const w = num(weight);
        const h = num(height);
        const a = num(age);
        const pal = num(activity);
        const def = num(deficitAmount);
        if (!(w > 30 && w < 300) || !(h > 90 && h < 230) || !(a >= 18 && a <= 100)) {
          return setError('সঠিক ওজন, উচ্চতা ও বয়স (১৮–১০০) লিখুন।');
        }
        const bmr = 10 * w + 6.25 * h - 5 * a + (sex === 'male' ? 5 : -161);
        const tdee = bmr * pal;
        const minSafe = sex === 'male' ? 1500 : 1200;
        const target = Math.max(minSafe, Math.round(tdee - def));
        const actualDeficit = Math.round(tdee - target);
        const weeklyLossKg = (actualDeficit * 7) / 7700;
        setResult({
          primaryValue: `${target} kcal/দিন`,
          primaryLabel: 'ওজন কমানোর দৈনিক ক্যালোরি লক্ষ্য',
          statusLevel: target === minSafe && tdee - def < minSafe ? 'caution' : 'normal',
          statusText: `সপ্তাহে আনুমানিক ${weeklyLossKg.toFixed(2)} কেজি ওজন হ্রাস`,
          interpretationBn: `আপনার রক্ষণাবেক্ষণ ক্যালোরি ${Math.round(
            tdee
          )} kcal। নিরাপদ সীমা (${minSafe} kcal) বজায় রেখে প্রতিদিন প্রায় ${actualDeficit} kcal ঘাটতি রাখা হয়েছে।`,
        });
        break;
      }

      case 'macronutrient': {
        const cal = num(calTarget);
        if (!(cal >= 1000 && cal <= 6000)) {
          return setError('দৈনিক ক্যালোরি লক্ষ্য ১০০০ থেকে ৬০০০ kcal-এর মধ্যে লিখুন।');
        }
        const ratios =
          macroPreset === 'balanced'
            ? { carb: 0.55, protein: 0.18, fat: 0.27 }
            : macroPreset === 'diabetes'
            ? { carb: 0.45, protein: 0.22, fat: 0.33 }
            : { carb: 0.45, protein: 0.28, fat: 0.27 };
        const carbG = Math.round((cal * ratios.carb) / 4);
        const protG = Math.round((cal * ratios.protein) / 4);
        const fatG = Math.round((cal * ratios.fat) / 9);
        setResult({
          primaryValue: `কার্ব ${carbG}g · প্রোটিন ${protG}g · ফ্যাট ${fatG}g`,
          primaryLabel: `${cal} kcal-এর দৈনিক ম্যাক্রো বিভাজন`,
          statusLevel: 'info',
          statusText:
            macroPreset === 'balanced'
              ? 'ICMR সুষম খাদ্য অনুপাত'
              : macroPreset === 'diabetes'
              ? 'নিয়ন্ত্রিত কার্ব অনুপাত'
              : 'উচ্চ প্রোটিন অনুপাত',
          interpretationBn:
            'জটিল শর্করা (ভাত/আটার রুটি/ওটস), পর্যাপ্ত প্রোটিন (মাছ/ডাল/ডিম) এবং স্বাস্থ্যকর চর্বি (বাদাম/সরিষা বা অলিভ অয়েল) থেকে এই চাহিদা পূরণ করুন।',
          breakdown: [
            { label: `শর্করা (${Math.round(ratios.carb * 100)}%)`, value: `${carbG} গ্রাম (${Math.round(cal * ratios.carb)} kcal)` },
            { label: `প্রোটিন (${Math.round(ratios.protein * 100)}%)`, value: `${protG} গ্রাম (${Math.round(cal * ratios.protein)} kcal)` },
            { label: `স্বাস্থ্যকর চর্বি (${Math.round(ratios.fat * 100)}%)`, value: `${fatG} গ্রাম (${Math.round(cal * ratios.fat)} kcal)` },
          ],
        });
        break;
      }

      case 'energy-converter': {
        const ev = num(energyVal);
        if (!(ev >= 0 && ev <= 100000)) {
          return setError('সঠিক সংখ্যা লিখুন।');
        }
        const out = energyDir === 'kcal_to_kj' ? ev * 4.184 : ev / 4.184;
        setResult({
          primaryValue:
            energyDir === 'kcal_to_kj' ? `${out.toFixed(1)} kJ` : `${out.toFixed(1)} kcal`,
          primaryLabel: 'রূপান্তরিত খাদ্যশক্তি',
          statusLevel: 'info',
          statusText: '1 kcal = 4.184 kJ',
          interpretationBn:
            'আন্তর্জাতিক খাবারের প্যাকেটে অনেক সময় কিলোজুল (kJ) লেখা থাকে; ৪.১৮৪ দিয়ে ভাগ করলে সহজে কিলোক্যালোরি (kcal) পাওয়া যায়।',
        });
        break;
      }
    }
  };

  const relatedArticles = allArticles.filter((a) =>
    calculator.relatedArticleSlugs.includes(a.slug)
  );

  const inputClass =
    'w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:border-sky-600 focus:ring-2 focus:ring-sky-100 outline-none font-mono-tabular';
  const labelClass = 'block text-sm font-medium text-slate-800 mb-1.5';

  const statusStyles: Record<CalcResult['statusLevel'], string> = {
    normal: 'bg-emerald-50 border-emerald-200 text-emerald-900',
    caution: 'bg-amber-50 border-amber-200 text-amber-900',
    warning: 'bg-rose-50 border-rose-200 text-rose-900',
    info: 'bg-sky-50 border-sky-200 text-sky-900',
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 lg:p-8">
      {!isDetailView && (
        <div className="border-b border-slate-200 pb-5 mb-6">
          <p className="text-xs font-medium text-sky-700 mb-1">{calculator.titleEn}</p>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">{calculator.titleBn}</h2>
          <p className="text-sm text-slate-600 leading-relaxed">{calculator.shortExplanationBn}</p>
        </div>
      )}

      <form onSubmit={calculate} className="space-y-5">
        {/* Conditional Inputs per calculator ID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {['ibw', 'bmr', 'daily-calories', 'body-fat', 'egfr', 'calorie-deficit'].includes(
            calculator.id
          ) && (
            <div>
              <label className={labelClass}>লিঙ্গ (Biological Sex)</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setSex('male')}
                  className={`py-2.5 px-3 text-sm font-medium rounded-lg border transition-colors ${
                    sex === 'male'
                      ? 'bg-sky-700 text-white border-sky-700'
                      : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  পুরুষ (Male)
                </button>
                <button
                  type="button"
                  onClick={() => setSex('female')}
                  className={`py-2.5 px-3 text-sm font-medium rounded-lg border transition-colors ${
                    sex === 'female'
                      ? 'bg-sky-700 text-white border-sky-700'
                      : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  নারী (Female)
                </button>
              </div>
            </div>
          )}

          {['bmr', 'daily-calories', 'heart-rate-zone', 'egfr', 'calorie-deficit'].includes(
            calculator.id
          ) && (
            <div>
              <label className={labelClass} htmlFor="calc-age">
                বয়স (বছর)
              </label>
              <input
                id="calc-age"
                type="number"
                step="1"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className={inputClass}
              />
            </div>
          )}

          {[
            'bmi',
            'bmr',
            'daily-calories',
            'water-intake',
            'daily-protein',
            'calorie-deficit',
          ].includes(calculator.id) && (
            <div>
              <label className={labelClass} htmlFor="calc-weight">
                ওজন (কেজি / kg)
              </label>
              <input
                id="calc-weight"
                type="number"
                step="0.1"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className={inputClass}
              />
            </div>
          )}

          {[
            'bmi',
            'ibw',
            'bmr',
            'daily-calories',
            'body-fat',
            'whtr',
            'calorie-deficit',
          ].includes(calculator.id) && (
            <div>
              <label className={labelClass} htmlFor="calc-height">
                উচ্চতা (সেমি / cm)
              </label>
              <input
                id="calc-height"
                type="number"
                step="0.5"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                className={inputClass}
              />
            </div>
          )}

          {['body-fat', 'whtr'].includes(calculator.id) && (
            <div>
              <label className={labelClass} htmlFor="calc-waist">
                কোমরের পরিধি (সেমি / cm)
              </label>
              <input
                id="calc-waist"
                type="number"
                step="0.5"
                value={waist}
                onChange={(e) => setWaist(e.target.value)}
                className={inputClass}
              />
            </div>
          )}

          {calculator.id === 'body-fat' && (
            <>
              <div>
                <label className={labelClass} htmlFor="calc-neck">
                  গলার পরিধি (সেমি / cm)
                </label>
                <input
                  id="calc-neck"
                  type="number"
                  step="0.5"
                  value={neck}
                  onChange={(e) => setNeck(e.target.value)}
                  className={inputClass}
                />
              </div>
              {sex === 'female' && (
                <div>
                  <label className={labelClass} htmlFor="calc-hip">
                    নিতম্বের পরিধি (সেমি / cm)
                  </label>
                  <input
                    id="calc-hip"
                    type="number"
                    step="0.5"
                    value={hip}
                    onChange={(e) => setHip(e.target.value)}
                    className={inputClass}
                  />
                </div>
              )}
            </>
          )}

          {['daily-calories', 'calorie-deficit'].includes(calculator.id) && (
            <div className="sm:col-span-2">
              <label className={labelClass} htmlFor="calc-activity">
                দৈনিক শারীরিক পরিশ্রমের মাত্রা
              </label>
              <select
                id="calc-activity"
                value={activity}
                onChange={(e) => setActivity(e.target.value)}
                className={inputClass}
              >
                <option value="1.2">বসে থাকা কাজ / ন্যূনতম ব্যায়াম (Sedentary × 1.2)</option>
                <option value="1.375">হালকা ব্যায়াম — সপ্তাহে ১–৩ দিন (× 1.375)</option>
                <option value="1.55">মাঝারি ব্যায়াম — সপ্তাহে ৩–৫ দিন (× 1.55)</option>
                <option value="1.725">ভারী ব্যায়াম / কায়িক শ্রম (× 1.725)</option>
                <option value="1.9">অত্যন্ত ভারী কায়িক শ্রম (× 1.9)</option>
              </select>
            </div>
          )}

          {calculator.id === 'water-intake' && (
            <>
              <div>
                <label className={labelClass} htmlFor="calc-ex">
                  দৈনিক ব্যায়াম/হাঁটা (মিনিট)
                </label>
                <input
                  id="calc-ex"
                  type="number"
                  value={exerciseMin}
                  onChange={(e) => setExerciseMin(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div className="flex items-end pb-2">
                <label className="flex items-center gap-2.5 text-sm text-slate-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={climateHot}
                    onChange={(e) => setClimateHot(e.target.checked)}
                    className="w-4 h-4 accent-sky-700 rounded"
                  />
                  গরম বা আর্দ্র আবহাওয়া (+৩০০ mL)
                </label>
              </div>
            </>
          )}

          {calculator.id === 'blood-sugar-converter' && (
            <>
              <div>
                <label className={labelClass} htmlFor="calc-sugar">
                  রক্তের শর্করার মান
                </label>
                <input
                  id="calc-sugar"
                  type="number"
                  step="0.1"
                  value={sugarVal}
                  onChange={(e) => setSugarVal(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass} htmlFor="calc-sugar-dir">
                  রূপান্তরের দিক
                </label>
                <select
                  id="calc-sugar-dir"
                  value={sugarDir}
                  onChange={(e) => setSugarDir(e.target.value as 'mg_to_mmol' | 'mmol_to_mg')}
                  className={inputClass}
                >
                  <option value="mg_to_mmol">mg/dL → mmol/L</option>
                  <option value="mmol_to_mg">mmol/L → mg/dL</option>
                </select>
              </div>
            </>
          )}

          {calculator.id === 'hba1c-eag' && (
            <div>
              <label className={labelClass} htmlFor="calc-hba1c">
                HbA1c মান (%)
              </label>
              <input
                id="calc-hba1c"
                type="number"
                step="0.1"
                value={hba1cVal}
                onChange={(e) => setHba1cVal(e.target.value)}
                className={inputClass}
              />
            </div>
          )}

          {calculator.id === 'diabetes-risk' && (
            <>
              <div>
                <label className={labelClass} htmlFor="idrs-age">
                  ১. আপনার বয়স
                </label>
                <select
                  id="idrs-age"
                  value={idrsAge}
                  onChange={(e) => setIdrsAge(e.target.value)}
                  className={inputClass}
                >
                  <option value="0">৩৫ বছরের কম (০ পয়েন্ট)</option>
                  <option value="20">৩৫ থেকে ৪৯ বছর (২০ পয়েন্ট)</option>
                  <option value="30">৫০ বছর বা তার বেশি (৩০ পয়েন্ট)</option>
                </select>
              </div>
              <div>
                <label className={labelClass} htmlFor="idrs-waist">
                  ২. কোমরের পরিধি
                </label>
                <select
                  id="idrs-waist"
                  value={idrsWaist}
                  onChange={(e) => setIdrsWaist(e.target.value)}
                  className={inputClass}
                >
                  <option value="0">নারী &lt;৮০ সেমি / পুরুষ &lt;৯০ সেমি (০ পয়েন্ট)</option>
                  <option value="10">নারী ৮০–৮৯ সেমি / পুরুষ ৯০–৯৯ সেমি (১০ পয়েন্ট)</option>
                  <option value="20">নারী ≥৯০ সেমি / পুরুষ ≥১০০ সেমি (২০ পয়েন্ট)</option>
                </select>
              </div>
              <div>
                <label className={labelClass} htmlFor="idrs-act">
                  ৩. শারীরিক পরিশ্রম
                </label>
                <select
                  id="idrs-act"
                  value={idrsActivity}
                  onChange={(e) => setIdrsActivity(e.target.value)}
                  className={inputClass}
                >
                  <option value="0">নিয়মিত ব্যায়াম ও পরিশ্রমের কাজ (০ পয়েন্ট)</option>
                  <option value="10">নিয়মিত ব্যায়াম অথবা পরিশ্রমের কাজ (১০ পয়েন্ট)</option>
                  <option value="20">হালকা ব্যায়াম, বসে থাকা কাজ (২০ পয়েন্ট)</option>
                  <option value="30">কোনো ব্যায়াম নেই ও বসে থাকা জীবন (৩০ পয়েন্ট)</option>
                </select>
              </div>
              <div>
                <label className={labelClass} htmlFor="idrs-fam">
                  ৪. বাবা-মায়ের ডায়াবেটিস
                </label>
                <select
                  id="idrs-fam"
                  value={idrsFamily}
                  onChange={(e) => setIdrsFamily(e.target.value)}
                  className={inputClass}
                >
                  <option value="0">কারও নেই (০ পয়েন্ট)</option>
                  <option value="10">বাবা অথবা মা একজনের আছে (১০ পয়েন্ট)</option>
                  <option value="20">বাবা ও মা দুজনেরই আছে (২০ পয়েন্ট)</option>
                </select>
              </div>
            </>
          )}

          {calculator.id === 'blood-pressure' && (
            <>
              <div>
                <label className={labelClass} htmlFor="calc-sbp">
                  সিস্টোলিক / উপরের চাপ (mmHg)
                </label>
                <input
                  id="calc-sbp"
                  type="number"
                  value={sbp}
                  onChange={(e) => setSbp(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass} htmlFor="calc-dbp">
                  ডায়াস্টোলিক / নিচের চাপ (mmHg)
                </label>
                <input
                  id="calc-dbp"
                  type="number"
                  value={dbp}
                  onChange={(e) => setDbp(e.target.value)}
                  className={inputClass}
                />
              </div>
            </>
          )}

          {['resting-heart-rate', 'heart-rate-zone'].includes(calculator.id) && (
            <div>
              <label className={labelClass} htmlFor="calc-rhr">
                বিশ্রামকালীন হৃদস্পন্দন (bpm)
              </label>
              <input
                id="calc-rhr"
                type="number"
                value={rhr}
                onChange={(e) => setRhr(e.target.value)}
                className={inputClass}
              />
            </div>
          )}

          {calculator.id === 'ldl-cholesterol' && (
            <>
              <div>
                <label className={labelClass} htmlFor="calc-tc">
                  Total Cholesterol (mg/dL)
                </label>
                <input
                  id="calc-tc"
                  type="number"
                  value={tc}
                  onChange={(e) => setTc(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass} htmlFor="calc-hdl">
                  HDL Cholesterol (mg/dL)
                </label>
                <input
                  id="calc-hdl"
                  type="number"
                  value={hdl}
                  onChange={(e) => setHdl(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass} htmlFor="calc-tg">
                  Triglycerides (mg/dL)
                </label>
                <input
                  id="calc-tg"
                  type="number"
                  value={tg}
                  onChange={(e) => setTg(e.target.value)}
                  className={inputClass}
                />
              </div>
            </>
          )}

          {calculator.id === 'cholesterol-converter' && (
            <>
              <div>
                <label className={labelClass} htmlFor="calc-chol-type">
                  পরিমাপের ধরন
                </label>
                <select
                  id="calc-chol-type"
                  value={cholType}
                  onChange={(e) => setCholType(e.target.value as 'chol' | 'tg')}
                  className={inputClass}
                >
                  <option value="chol">Total / LDL / HDL Cholesterol</option>
                  <option value="tg">Triglycerides</option>
                </select>
              </div>
              <div>
                <label className={labelClass} htmlFor="calc-chol-val">
                  রিপোর্টের মান
                </label>
                <input
                  id="calc-chol-val"
                  type="number"
                  step="0.01"
                  value={cholVal}
                  onChange={(e) => setCholVal(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass} htmlFor="calc-chol-dir">
                  রূপান্তরের দিক
                </label>
                <select
                  id="calc-chol-dir"
                  value={cholDir}
                  onChange={(e) => setCholDir(e.target.value as 'mg_to_mmol' | 'mmol_to_mg')}
                  className={inputClass}
                >
                  <option value="mg_to_mmol">mg/dL → mmol/L</option>
                  <option value="mmol_to_mg">mmol/L → mg/dL</option>
                </select>
              </div>
            </>
          )}

          {['pregnancy-due-date', 'pregnancy-week', 'ovulation', 'menstrual-cycle'].includes(
            calculator.id
          ) && (
            <div>
              <label className={labelClass} htmlFor="calc-lmp">
                শেষ মাসিকের প্রথম দিন (LMP)
              </label>
              <input
                id="calc-lmp"
                type="date"
                max={todayStr}
                value={lmpDate}
                onChange={(e) => setLmpDate(e.target.value)}
                className={inputClass}
              />
            </div>
          )}

          {['pregnancy-due-date', 'ovulation', 'menstrual-cycle'].includes(calculator.id) && (
            <div>
              <label className={labelClass} htmlFor="calc-cycle">
                মাসিক চক্রের গড় দৈর্ঘ্য (দিন)
              </label>
              <input
                id="calc-cycle"
                type="number"
                value={cycleLen}
                onChange={(e) => setCycleLen(e.target.value)}
                className={inputClass}
              />
            </div>
          )}

          {calculator.id === 'gestational-age' && (
            <>
              <div>
                <label className={labelClass} htmlFor="calc-scan-date">
                  পূর্বের আল্ট্রাসাউন্ড / LMP তারিখ
                </label>
                <input
                  id="calc-scan-date"
                  type="date"
                  max={todayStr}
                  value={scanDate}
                  onChange={(e) => setScanDate(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className={labelClass} htmlFor="calc-sw">
                    ঐ তারিখে সপ্তাহ
                  </label>
                  <input
                    id="calc-sw"
                    type="number"
                    value={scanWeeks}
                    onChange={(e) => setScanWeeks(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass} htmlFor="calc-sd">
                    দিন (০–৬)
                  </label>
                  <input
                    id="calc-sd"
                    type="number"
                    value={scanDays}
                    onChange={(e) => setScanDays(e.target.value)}
                    className={inputClass}
                  />
                </div>
              </div>
            </>
          )}

          {['egfr', 'creatinine-converter'].includes(calculator.id) && (
            <div>
              <label className={labelClass} htmlFor="calc-creat">
                সিরাম ক্রিয়েটিনিন ({calculator.id === 'creatinine-converter' && creatDir === 'umol_to_mg' ? 'µmol/L' : 'mg/dL'})
              </label>
              <input
                id="calc-creat"
                type="number"
                step="0.01"
                value={creatinine}
                onChange={(e) => setCreatinine(e.target.value)}
                className={inputClass}
              />
            </div>
          )}

          {calculator.id === 'creatinine-converter' && (
            <div>
              <label className={labelClass} htmlFor="calc-creat-dir">
                রূপান্তরের দিক
              </label>
              <select
                id="calc-creat-dir"
                value={creatDir}
                onChange={(e) => setCreatDir(e.target.value as 'mg_to_umol' | 'umol_to_mg')}
                className={inputClass}
              >
                <option value="mg_to_umol">mg/dL → µmol/L</option>
                <option value="umol_to_mg">µmol/L → mg/dL</option>
              </select>
            </div>
          )}

          {calculator.id === 'daily-protein' && (
            <div>
              <label className={labelClass} htmlFor="calc-prot">
                জীবনযাত্রা ও পরিশ্রমের ধরন
              </label>
              <select
                id="calc-prot"
                value={proteinGoal}
                onChange={(e) => setProteinGoal(e.target.value)}
                className={inputClass}
              >
                <option value="0.83">সাধারণ প্রাপ্তবয়স্ক (0.83 g/kg – ICMR/WHO)</option>
                <option value="1.0">সক্রিয় প্রাপ্তবয়স্ক / ৬০+ বয়স (1.0 g/kg)</option>
                <option value="1.2">নিয়মিত ব্যায়াম ও হাঁটা (1.2 g/kg)</option>
                <option value="1.5">ভারী ব্যায়াম / পেশি গঠন (1.5 g/kg)</option>
              </select>
            </div>
          )}

          {calculator.id === 'calorie-deficit' && (
            <div>
              <label className={labelClass} htmlFor="calc-def">
                দৈনিক ক্যালোরি ঘাটতি লক্ষ্য
              </label>
              <select
                id="calc-def"
                value={deficitAmount}
                onChange={(e) => setDeficitAmount(e.target.value)}
                className={inputClass}
              >
                <option value="300">মৃদু ঘাটতি (−300 kcal/দিন)</option>
                <option value="500">আদর্শ ঘাটতি (−500 kcal/দিন)</option>
              </select>
            </div>
          )}

          {calculator.id === 'macronutrient' && (
            <>
              <div>
                <label className={labelClass} htmlFor="calc-cal-target">
                  দৈনিক ক্যালোরি লক্ষ্য (kcal)
                </label>
                <input
                  id="calc-cal-target"
                  type="number"
                  value={calTarget}
                  onChange={(e) => setCalTarget(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass} htmlFor="calc-macro-preset">
                  খাদ্য অনুপাত পরিকল্পনা
                </label>
                <select
                  id="calc-macro-preset"
                  value={macroPreset}
                  onChange={(e) =>
                    setMacroPreset(e.target.value as 'balanced' | 'diabetes' | 'high_protein')
                  }
                  className={inputClass}
                >
                  <option value="balanced">সুষম বাঙালি খাদ্য (৫৫% কার্ব / ১৮% প্রোটিন / ২৭% ফ্যাট)</option>
                  <option value="diabetes">নিয়ন্ত্রিত কার্ব (৪৫% কার্ব / ২২% প্রোটিন / ৩৩% ফ্যাট)</option>
                  <option value="high_protein">উচ্চ প্রোটিন (৪৫% কার্ব / ২৮% প্রোটিন / ২৭% ফ্যাট)</option>
                </select>
              </div>
            </>
          )}

          {calculator.id === 'energy-converter' && (
            <>
              <div>
                <label className={labelClass} htmlFor="calc-energy-val">
                  খাদ্যশক্তির মান
                </label>
                <input
                  id="calc-energy-val"
                  type="number"
                  step="0.1"
                  value={energyVal}
                  onChange={(e) => setEnergyVal(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass} htmlFor="calc-energy-dir">
                  রূপান্তরের দিক
                </label>
                <select
                  id="calc-energy-dir"
                  value={energyDir}
                  onChange={(e) => setEnergyDir(e.target.value as 'kcal_to_kj' | 'kj_to_kcal')}
                  className={inputClass}
                >
                  <option value="kcal_to_kj">kcal → kJ</option>
                  <option value="kj_to_kcal">kJ → kcal</option>
                </select>
              </div>
            </>
          )}
        </div>

        {error && (
          <div
            role="alert"
            className="flex items-start gap-2.5 p-3.5 text-sm bg-rose-50 border border-rose-200 text-rose-900 rounded-lg"
          >
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-rose-700" />
            <span>{error}</span>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Calculator className="w-4 h-4" />
            হিসাব করুন
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            রিসেট
          </button>
        </div>
      </form>

      {/* Immediate Results Section */}
      {result && (
        <div
          aria-live="polite"
          className={`mt-6 p-5 rounded-xl border ${statusStyles[result.statusLevel]}`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <span className="text-xs font-medium opacity-85">{result.primaryLabel}</span>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold">
              {result.statusLevel === 'normal' && <CheckCircle2 className="w-4 h-4" />}
              {result.statusLevel === 'caution' && <Info className="w-4 h-4" />}
              {result.statusLevel === 'warning' && <AlertTriangle className="w-4 h-4" />}
              {result.statusLevel === 'info' && <Info className="w-4 h-4" />}
              {result.statusText}
            </span>
          </div>
          <div className="text-3xl font-bold font-mono-tabular mb-3">{result.primaryValue}</div>
          <p className="text-sm leading-relaxed">{result.interpretationBn}</p>
          {result.breakdown && result.breakdown.length > 0 && (
            <div className="mt-4 pt-3 border-t border-current/15 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {result.breakdown.map((b, i) => (
                <div key={i} className="text-xs flex items-center justify-between gap-2 bg-white/60 px-3 py-2 rounded-lg">
                  <span className="opacity-85">{b.label}</span>
                  <span className="font-semibold font-mono-tabular">{b.value}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Formula, Population, Limitations, Reference */}
      <div className="mt-8 pt-6 border-t border-slate-200 space-y-5 text-sm">
        <div>
          <h3 className="font-semibold text-slate-900 mb-1">গণনা পদ্ধতি ও সূত্র</h3>
          <p className="font-mono-tabular text-xs bg-slate-50 border border-slate-200 px-3.5 py-2.5 rounded-lg text-slate-800">
            {calculator.formulaSummary}
          </p>
          <p className="text-xs text-slate-600 mt-2">{calculator.populationNoteBn}</p>
        </div>

        <div>
          <h3 className="font-semibold text-slate-900 mb-1.5">সীমাবদ্ধতা ও ক্লিনিক্যাল সতর্কতা</h3>
          <ul className="space-y-1.5 text-slate-600 list-disc pl-5">
            {calculator.limitationsBn.map((lim, idx) => (
              <li key={idx}>{lim}</li>
            ))}
          </ul>
          <p className="mt-3 text-xs font-medium text-slate-700 bg-slate-50 border border-slate-200 p-3 rounded-lg">
            সতর্কীকরণ: এই ক্যালকুলেটর শুধুমাত্র শিক্ষামূলক আনুমানিক হিসাব প্রদান করে—এটি কোনো চিকিৎসাগত রোগ নির্ণয় নয়। ব্যক্তিগত স্বাস্থ্য সিদ্ধান্তের জন্য সর্বদা নিবন্ধিত চিকিৎসকের পরামর্শ নিন।
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <div className="text-xs text-slate-600">
            <span className="font-semibold text-slate-800">তথ্যসূত্র: </span>
            <a
              href={calculator.referenceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-700 hover:underline inline-flex items-center gap-1"
            >
              {calculator.referenceTitle}
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {relatedArticles.length > 0 && (
          <div className="pt-4 border-t border-slate-200">
            <h3 className="font-semibold text-slate-900 mb-2.5">সংশ্লিষ্ট স্বাস্থ্য প্রবন্ধ</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {relatedArticles.map((art) => (
                <button
                  key={art.slug}
                  type="button"
                  onClick={() => onNavigate(`/articles/${art.slug}`)}
                  className="text-left p-3.5 rounded-lg border border-slate-200 hover:border-sky-300 hover:bg-sky-50/50 transition-colors cursor-pointer"
                >
                  <div className="text-xs text-sky-700 mb-1">{art.subtitleEn}</div>
                  <div className="text-sm font-semibold text-slate-900 line-clamp-2">{art.titleBn}</div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
