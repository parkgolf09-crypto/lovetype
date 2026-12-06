import React, { useMemo, useEffect, lazy, Suspense } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ShareCard from './ShareCard';
import { useLanguage } from '../context/LanguageContext';
import { getSummaryFromDescription } from '../constants';
import { LoveType } from '../types';
import { getTypeFallbackImage } from '../imageFallbacks';
import { usePaid } from '../hooks/usePaid';
import DimensionBars from './DimensionBars';
import { TYPE_TAROT } from '../tarot';
import { useTts } from '../hooks/useTts';
import { logEvent, logScreen, requestAppReview } from '../lib/toss';

const AiAnalysis = lazy(() => import('./AiAnalysis'));
const AiChatbot = lazy(() => import('./AiChatbot'));
const AiCompatibility = lazy(() => import('./AiCompatibility'));

interface CompatibilityCardProps {
  level: string;
  emoji: string;
  partnerName: string;
  partnerCode: string;
  title: string;
  description: string;
  myTypeCode: string;
  myTypeName: string;
  colors: {
    gradientFrom: string;
    gradientTo: string;
    border: string;
    text: string;
    titleText: string;
    summaryBg: string;
  };
}

const CompatibilityCard: React.FC<CompatibilityCardProps> = ({
  level, emoji, partnerName, partnerCode, title, description, colors, myTypeCode, myTypeName,
}) => {
  const { getLoveTypes } = useLanguage();
  const LOVE_TYPES = getLoveTypes();
  const partnerType = LOVE_TYPES[partnerCode];

  if (!partnerType) return null;

  return (
    <div className={`bg-gradient-to-br ${colors.gradientFrom} ${colors.gradientTo} p-4 rounded-lg border ${colors.border} shadow-md`}>
      <div>
        <h3 className={`font-bold text-lg ${colors.text}`}>
          {emoji} {level}: {partnerName} ({partnerCode})
        </h3>
        <p className={`font-semibold ${colors.titleText} mt-1`}>{title}</p>
      </div>
      <div className={`mt-3 p-3 ${colors.summaryBg} rounded-md text-sm leading-relaxed`}>
        <p dangerouslySetInnerHTML={{ __html: getSummaryFromDescription(partnerType.description).replace(/\n/g, '<br />') }} />
      </div>
      <p className="text-sm mt-2 leading-relaxed" dangerouslySetInnerHTML={{ __html: description.replace(/\n/g, '<br />') }} />
      <Suspense fallback={null}>
        <AiCompatibility
          typeCode={myTypeCode}
          typeName={myTypeName}
          partnerCode={partnerCode}
          partnerName={partnerName}
        />
      </Suspense>
    </div>
  );
};

const ResultScreen: React.FC = () => {
  const { typeCode } = useParams<{ typeCode: string }>();
  const navigate = useNavigate();
  const { t, getLoveTypes, language } = useLanguage();
  const { speaking, toggle } = useTts();
  const paid = usePaid();
  const LOVE_TYPES = getLoveTypes();

  const result = useMemo(() => {
    const code = (typeCode || '').trim().toUpperCase();
    if (!code || !LOVE_TYPES[code]) return null;
    return LOVE_TYPES[code];
  }, [typeCode, LOVE_TYPES]);

  const { summary, details } = useMemo(() => {
    if (!result?.description) return { summary: '', details: [] };
    const parts = result.description.split(/\s*###\s*/);
    const summaryText = parts[0] || '';
    const detailParts = parts.slice(1).filter(p => p.trim());
    return { summary: summaryText, details: detailParts };
  }, [result]);

  useEffect(() => {
    logScreen('result');
    if (result) logEvent('result_view', { result_type: result.code });
  }, [result?.code]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!paid || !result) return;
    try {
      if (localStorage.getItem('love_review_asked')) return;
      localStorage.setItem('love_review_asked', '1');
      const timer = setTimeout(requestAppReview, 3000);
      return () => clearTimeout(timer);
    } catch { /* ignore */ }
  }, [paid, result?.code]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!result || !result.compatibility) {
    return (
      <div className="text-center">
        <h2 className="text-2xl font-bold text-destructive">{t('result_not_found_title')}</h2>
        <p className="mt-4 text-muted-foreground">{t('result_not_found_desc')}</p>
        <button onClick={() => navigate('/')} className="mt-6 px-6 py-2 bg-primary text-primary-foreground font-semibold rounded-full hover:bg-primary/90 transition">
          {t('result_back_to_start')}
        </button>
      </div>
    );
  }

  if (!paid) {
    return (
      <div className="text-center py-10">
        <div className="text-6xl mb-4">🔒</div>
        <h2 className="text-2xl font-bold text-foreground">{t('result_paywall_title')}</h2>
        <p className="mt-3 text-muted-foreground max-w-sm mx-auto">{t('result_paywall_desc')}</p>
        <button
          onClick={() => navigate('/payment')}
          className="mt-8 px-10 py-4 bg-primary text-primary-foreground font-bold text-lg rounded-full hover:opacity-90 transition shadow-lg"
        >
          {t('result_paywall_btn')}
        </button>
      </div>
    );
  }

  const fallbackImage = getTypeFallbackImage(result.code);
  const tarotCard = TYPE_TAROT[result.code];
  const tarotMeaning = tarotCard ? (language === 'ko' ? tarotCard.meaning.ko : tarotCard.meaning.en) : '';
  const { best, good, soSo, challenge } = result.compatibility;

  const compatLevels = {
    best: t('compat_best'),
    good: t('compat_good'),
    soSo: t('compat_so_so'),
    challenge: t('compat_challenge'),
  };

  const bestColors = { gradientFrom: 'from-red-200', gradientTo: 'to-pink-300', border: 'border-red-400', text: 'text-red-900', titleText: 'text-red-800', summaryBg: 'bg-red-50' };
  const goodColors = { gradientFrom: 'from-green-200', gradientTo: 'to-teal-300', border: 'border-green-400', text: 'text-green-900', titleText: 'text-green-800', summaryBg: 'bg-green-50' };
  const soSoColors = { gradientFrom: 'from-yellow-200', gradientTo: 'to-orange-300', border: 'border-orange-400', text: 'text-orange-900', titleText: 'text-orange-800', summaryBg: 'bg-orange-50' };
  const challengeColors = { gradientFrom: 'from-gray-200', gradientTo: 'to-slate-300', border: 'border-slate-400', text: 'text-slate-900', titleText: 'text-slate-800', summaryBg: 'bg-slate-100' };

  return (
    <div className="text-center relative result-content">
      <div className="my-6 text-left bg-card p-5 rounded-lg leading-relaxed border-l-4 border-primary">
        <div dangerouslySetInnerHTML={{ __html: summary.trim().replace(/\n/g, '<br />') }} />
        <div className="pt-4 space-y-4">
          {details.map((part, index) => (
            <div key={index} dangerouslySetInnerHTML={{ __html: part.replace(/\n/g, '<br />').trim() }} />
          ))}
        </div>
      </div>

      <DimensionBars />

      <p className="font-semibold text-primary">{result.title}</p>
      <h2 className="text-3xl md:text-4xl font-extrabold text-foreground my-2">{result.name} ({result.code})</h2>

      <div className="relative w-40 h-72 mx-auto my-6 rounded-xl shadow-2xl border-4 border-amber-200/60 overflow-hidden tarot-float tarot-glow">
        <img
          src={fallbackImage}
          alt={tarotCard?.name || result.name}
          className="w-full h-full object-cover"
        />
      </div>
      {tarotCard && (
        <p className="mb-4 text-xs text-muted-foreground">
          <span className="font-semibold text-primary">🂡 {tarotCard.name}</span>
          {' · '}{tarotCard.keywords}
          <span className="block mt-1 text-muted-foreground/80">{tarotMeaning}</span>
          <span className="block mt-1 text-[10px] text-muted-foreground/50">Card images: Rider-Waite-Smith · CC BY 4.0</span>
        </p>
      )}

      <div className="my-8 text-left space-y-4">
        <h2 className="text-2xl font-bold text-center text-foreground mb-4">{t('compat_report_title')}</h2>

        {best && LOVE_TYPES[best.partnerCode] && (
          <CompatibilityCard level={compatLevels.best} emoji="💖" {...best} colors={bestColors} myTypeCode={result.code} myTypeName={result.name} />
        )}
        {good && LOVE_TYPES[good.partnerCode] && (
          <CompatibilityCard level={compatLevels.good} emoji="👍" {...good} colors={goodColors} myTypeCode={result.code} myTypeName={result.name} />
        )}
        {soSo && LOVE_TYPES[soSo.partnerCode] && (
          <CompatibilityCard level={compatLevels.soSo} emoji="🤔" {...soSo} colors={soSoColors} myTypeCode={result.code} myTypeName={result.name} />
        )}
        {challenge && LOVE_TYPES[challenge.partnerCode] && (
          <CompatibilityCard level={compatLevels.challenge} emoji="🌀" {...challenge} colors={challengeColors} myTypeCode={result.code} myTypeName={result.name} />
        )}
      </div>

      {/* AI Deep Analysis */}
      <Suspense fallback={null}>
        <AiAnalysis
          typeCode={result.code}
          typeName={result.name}
          typeDescription={result.description}
        />
      </Suspense>

      <ShareCard />

      <div className="mt-12 mb-8 p-6 bg-muted rounded-xl text-left border border-border">
        <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-widest mb-3">{t('methodology_title')}</h3>
        <ul className="text-xs text-muted-foreground space-y-2 list-disc pl-4">
          <li>{t('methodology_1')}</li>
          <li>{t('methodology_2')}</li>
          <li>{t('methodology_3')}</li>
          <li>{t('methodology_4')}</li>
        </ul>
      </div>

      <div className="mt-8 flex justify-center gap-3">
        <button
          onClick={() => toggle(`${result.title}. ${result.name}. ${summary}`)}
          className="px-6 py-3 bg-primary/10 text-primary font-bold rounded-full hover:bg-primary/20 transition"
        >
          {speaking ? `⏹ ${t('result_stop')}` : `🔊 ${t('result_listen')}`}
        </button>
        <button
          onClick={() => navigate('/')}
          className="px-8 py-3 bg-foreground text-background font-bold rounded-full hover:opacity-90 transition-transform transform hover:scale-105"
        >
          {t('result_retry_button')}
        </button>
      </div>

      {/* AI Chatbot */}
      <Suspense fallback={null}>
        <AiChatbot typeCode={result.code} typeName={result.name} />
      </Suspense>
    </div>
  );
};

export default ResultScreen;
