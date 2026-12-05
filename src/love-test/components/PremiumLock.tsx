import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { hasPremium, subscribePremium } from '../lib/iap';
import { useLanguage } from '../context/LanguageContext';

export const usePremium = (): boolean => {
  const [premium, setPremium] = useState(hasPremium());
  useEffect(() => subscribePremium(() => setPremium(hasPremium())), []);
  return premium;
};

const PremiumLock: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  return (
    <button
      onClick={() => navigate('/payment')}
      className="w-full mt-3 p-4 rounded-xl border-2 border-dashed border-primary/40 bg-primary/5 flex items-center gap-3 text-left hover:bg-primary/10 transition"
    >
      <Lock size={18} className="text-primary flex-shrink-0" />
      <span className="flex-1">
        <span className="block text-sm font-bold text-foreground">{t('premium_lock_title')}</span>
        <span className="block text-xs text-muted-foreground mt-0.5">{t('premium_lock_desc')}</span>
      </span>
      <span className="text-xs font-bold text-primary whitespace-nowrap">{t('premium_lock_cta')}</span>
    </button>
  );
};

export default PremiumLock;
