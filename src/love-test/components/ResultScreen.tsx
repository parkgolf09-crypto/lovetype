import React, { useState, useMemo, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ShareCard from './ShareCard';
import { useLanguage } from '../context/LanguageContext';
import { getSummaryFromDescription } from '../constants';
import { LoveType } from '../types';

interface CompatibilityCardProps {
  level: string;
  emoji: string;
  partnerName: string;
  partnerCode: string;
  title: string;
  description: string;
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
  level, emoji, partnerName, partnerCode, title, description, colors,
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
      <div className={`mt-3 p-3 ${colors.summaryBg} rounded-md text-sm text-gray-700 leading-relaxed`}>
        <p dangerouslySetInnerHTML={{ __html: getSummaryFromDescription(partnerType.description).replace(/\n/g, '<br />') }} />
      </div>
      <p className="text-sm text-gray-700 mt-2 leading-relaxed" dangerouslySetInnerHTML={{ __html: description.replace(/\n/g, '<br />') }} />
    </div>
  );
};

const ResultScreen: React.FC = () => {
  const { typeCode } = useParams<{ typeCode: string }>();
  const navigate = useNavigate();
  const [isImageLoading, setIsImageLoading] = useState(true);
  const [imageError, setImageError] = useState(false);
  const { t, getLoveTypes } = useLanguage();
  const LOVE_TYPES = getLoveTypes();

  const result = useMemo(() => {
    const code = (typeCode || '').trim().toUpperCase();
    if (!code || !LOVE_TYPES[code]) return null;
    return LOVE_TYPES[code];
  }, [typeCode, LOVE_TYPES]);

  useEffect(() => {
    setIsImageLoading(true);
    setImageError(false);
  }, [result]);

  const { summary, details } = useMemo(() => {
    if (!result?.description) return { summary: '', details: [] };
    const parts = result.description.split(/\s*###\s*/);
    const summaryText = parts[0] || '';
    const detailParts = parts.slice(1).filter(p => p.trim());
    return { summary: summaryText, details: detailParts };
  }, [result]);

  if (!result || !result.compatibility) {
    return (
      <div className="text-center">
        <h2 className="text-2xl font-bold text-red-500">{t('result_not_found_title')}</h2>
        <p className="mt-4 text-gray-600">{t('result_not_found_desc')}</p>
        <button onClick={() => navigate('/')} className="mt-6 px-6 py-2 bg-pink-500 text-white font-semibold rounded-full hover:bg-pink-600 transition">
          {t('result_back_to_start')}
        </button>
      </div>
    );
  }

  const placeholderImageUrl = 'https://image.pollinations.ai/prompt/Ghibli%20style%20a%20beautifully%20decorated%20love%20potion%20bottle%20with%20glowing%20hearts';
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
      <div className="my-6 text-gray-700 text-left bg-gray-50 p-5 rounded-lg leading-relaxed border-l-4 border-pink-400">
        <div dangerouslySetInnerHTML={{ __html: summary.trim().replace(/\n/g, '<br />') }} />
        <div className="pt-4 space-y-4">
          {details.map((part, index) => (
            <div key={index} dangerouslySetInnerHTML={{ __html: part.replace(/\n/g, '<br />').trim() }} />
          ))}
        </div>
      </div>

      <p className="font-semibold text-pink-500">{result.title}</p>
      <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800 my-2">{result.name} ({result.code})</h2>

      <div className="relative w-48 h-48 mx-auto my-6 rounded-full shadow-2xl border-4 border-white flex items-center justify-center bg-gray-200 overflow-hidden">
        <div className={`w-full h-full bg-gray-300 animate-pulse transition-opacity duration-300 ${isImageLoading ? 'opacity-100' : 'opacity-0'}`} />
        <img
          key={result.code}
          src={imageError ? placeholderImageUrl : result.imageUrl}
          onLoad={() => setIsImageLoading(false)}
          onError={() => { setIsImageLoading(false); setImageError(true); }}
          alt={result.name}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${isImageLoading ? 'opacity-0' : 'opacity-100'}`}
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="my-8 text-left space-y-4">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-4">{t('compat_report_title')}</h2>

        {best && LOVE_TYPES[best.partnerCode] && (
          <CompatibilityCard level={compatLevels.best} emoji="💖" {...best} colors={bestColors} />
        )}
        {good && LOVE_TYPES[good.partnerCode] && (
          <CompatibilityCard level={compatLevels.good} emoji="👍" {...good} colors={goodColors} />
        )}
        {soSo && LOVE_TYPES[soSo.partnerCode] && (
          <CompatibilityCard level={compatLevels.soSo} emoji="🤔" {...soSo} colors={soSoColors} />
        )}
        {challenge && LOVE_TYPES[challenge.partnerCode] && (
          <CompatibilityCard level={compatLevels.challenge} emoji="🌀" {...challenge} colors={challengeColors} />
        )}
      </div>

      <ShareCard />

      <div className="mt-12 mb-8 p-6 bg-gray-100 rounded-xl text-left border border-gray-200">
        <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-3">{t('methodology_title')}</h3>
        <ul className="text-xs text-gray-500 space-y-2 list-disc pl-4">
          <li>{t('methodology_1')}</li>
          <li>{t('methodology_2')}</li>
          <li>{t('methodology_3')}</li>
          <li>{t('methodology_4')}</li>
        </ul>
      </div>

      <div className="mt-8 flex justify-center">
        <button
          onClick={() => navigate('/')}
          className="px-8 py-3 bg-gray-700 text-white font-bold rounded-full hover:bg-gray-800 transition-transform transform hover:scale-105"
        >
          {t('result_retry_button')}
        </button>
      </div>
    </div>
  );
};

export default ResultScreen;
