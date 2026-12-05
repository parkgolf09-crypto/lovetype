import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CreditCard, Shield, Check, Loader2 } from 'lucide-react';
import { useLanguage } from '../love-test/context/LanguageContext';
import { fetchProduct, hasPremium, isIapSupported, purchasePremium } from '../love-test/lib/iap';
import { usePremium } from '../love-test/components/PremiumLock';

const Payment: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const premium = usePremium();
  const [testDone, setTestDone] = useState(false);
  const [product, setProduct] = useState<{ displayName: string; displayAmount: string; description: string } | null>(null);
  const [loading, setLoading] = useState(true);
  const [purchasing, setPurchasing] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    try {
      setTestDone(!!sessionStorage.getItem('love_scores'));
    } catch {
      setTestDone(false);
    }
    let alive = true;
    fetchProduct().then((p) => {
      if (!alive) return;
      setProduct(p ? { displayName: p.displayName, displayAmount: p.displayAmount, description: p.description } : null);
      setLoading(false);
    });
    return () => { alive = false; };
  }, []);

  const supported = isIapSupported();
  const price = product?.displayAmount || '₩4,200';
  const name = product?.displayName || t('payment_plan_premium');

  const handlePayment = async () => {
    if (purchasing || premium) return;
    setPurchasing(true);
    setNotice(null);
    const result = await purchasePremium();
    setPurchasing(false);
    if (result === 'success') {
      setNotice(t('payment_success_notice'));
    } else if (result === 'cancelled') {
      setNotice(t('payment_cancelled_notice'));
    } else if (result === 'unsupported') {
      setNotice(t('payment_unavailable_notice'));
    } else {
      setNotice(t('payment_failed_notice'));
    }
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

        {!premium && !testDone && (
          <div className="w-full text-left p-5 rounded-xl border border-border bg-card mb-6">
            <p className="text-sm text-muted-foreground mb-4">{t('payment_need_test')}</p>
            <button
              onClick={() => navigate('/')}
              className="px-6 py-3 bg-primary text-primary-foreground font-bold rounded-full hover:opacity-90 transition"
            >
              {t('result_back_to_start')}
            </button>
          </div>
        )}

        <div className={`w-full text-left p-5 rounded-xl border-2 border-primary bg-primary/5 shadow-md relative ${!premium && !testDone ? 'opacity-50 pointer-events-none' : ''}`}>
          <span className="absolute -top-3 right-4 px-3 py-0.5 bg-primary text-primary-foreground text-xs font-bold rounded-full">
            {t('payment_recommended')}
          </span>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-lg">{name}</h3>
            <span className="text-xl font-bold text-primary">{loading ? '…' : price}</span>
          </div>
          {product?.description && (
            <p className="text-sm text-muted-foreground mb-3">{product.description}</p>
          )}
          <ul className="space-y-1.5">
            {[t('payment_feature_1'), t('payment_feature_2'), t('payment_feature_3'), t('payment_feature_4')].map((f, i) => (
              <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                <Check size={14} className="text-primary flex-shrink-0" />
                {f}
              </li>
            ))}
          </ul>
        </div>

        {premium ? (
          <div className="w-full mt-8 py-4 rounded-xl bg-primary/10 text-primary font-bold text-lg text-center">
            ✓ {t('payment_owned_notice')}
          </div>
        ) : (
          <button
            onClick={handlePayment}
            disabled={purchasing || !supported || (!testDone && !premium)}
            className="w-full mt-8 py-4 bg-primary text-primary-foreground font-bold text-lg rounded-xl hover:opacity-90 transition flex items-center justify-center gap-2 disabled:opacity-60"
          >
            {purchasing ? <Loader2 size={20} className="animate-spin" /> : <CreditCard size={20} />}
            {purchasing ? t('payment_purchasing') : `${price} ${t('payment_button')}`}
          </button>
        )}

        {notice && <p className="mt-4 text-center text-sm text-primary">{notice}</p>}
        {!supported && !premium && (
          <p className="mt-4 text-center text-xs text-muted-foreground">{t('payment_unavailable_notice')}</p>
        )}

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
