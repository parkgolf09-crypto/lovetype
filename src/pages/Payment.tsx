import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CreditCard, Shield, Check } from 'lucide-react';
import { useLanguage } from '../love-test/context/LanguageContext';

const Payment: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [selectedPlan, setSelectedPlan] = useState<'basic' | 'premium'>('basic');

  const plans = [
    {
      id: 'basic' as const,
      name: t('payment_plan_basic'),
      price: '₩3,900',
      features: [t('payment_feature_1'), t('payment_feature_2')],
    },
    {
      id: 'premium' as const,
      name: t('payment_plan_premium'),
      price: '₩9,900',
      features: [t('payment_feature_1'), t('payment_feature_2'), t('payment_feature_3'), t('payment_feature_4')],
      badge: t('payment_recommended'),
    },
  ];

  const handlePayment = () => {
    // Toss Payments integration placeholder
    alert(t('payment_coming_soon'));
  };

  return (
    <div className="min-h-[100svh] bg-background text-foreground">
      <div className="max-w-2xl mx-auto px-4 py-8 md:py-16">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition mb-8"
        >
          <ArrowLeft size={18} />
          {t('nav_back') || '뒤로가기'}
        </button>

        <h1 className="text-2xl md:text-3xl font-bold mb-2 text-center">💳 {t('payment_title')}</h1>
        <p className="text-muted-foreground text-center mb-8 text-sm">{t('payment_subtitle')}</p>

        <div className="space-y-4">
          {plans.map((plan) => (
            <button
              key={plan.id}
              onClick={() => setSelectedPlan(plan.id)}
              className={`w-full text-left p-5 rounded-xl border-2 transition-all relative ${
                selectedPlan === plan.id
                  ? 'border-primary bg-primary/5 shadow-md'
                  : 'border-border bg-card hover:border-primary/30'
              }`}
            >
              {plan.badge && (
                <span className="absolute -top-3 right-4 px-3 py-0.5 bg-primary text-primary-foreground text-xs font-bold rounded-full">
                  {plan.badge}
                </span>
              )}
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-lg">{plan.name}</h3>
                <span className="text-xl font-bold text-primary">{plan.price}</span>
              </div>
              <ul className="space-y-1.5">
                {plan.features.map((f, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Check size={14} className="text-primary flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </button>
          ))}
        </div>

        <button
          onClick={handlePayment}
          className="w-full mt-8 py-4 bg-primary text-primary-foreground font-bold text-lg rounded-xl hover:opacity-90 transition flex items-center justify-center gap-2"
        >
          <CreditCard size={20} />
          {t('payment_button')}
        </button>

        <div className="mt-6 flex items-center justify-center gap-2 text-xs text-muted-foreground">
          <Shield size={14} />
          {t('payment_secure')}
        </div>

        <p className="mt-4 text-center text-xs text-muted-foreground">
          {t('payment_refund_notice')}{' '}
          <button onClick={() => navigate('/refund')} className="text-primary underline">
            {t('nav_refund')}
          </button>
        </p>
      </div>
    </div>
  );
};

export default Payment;
