import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '../love-test/context/LanguageContext';

const RefundPolicy: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();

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

        <h1 className="text-2xl md:text-3xl font-bold mb-8">⚠️ {t('refund_title')}</h1>

        <div className="space-y-6 text-sm md:text-base leading-relaxed">
          <p>{t('refund_intro')}</p>

          <div>
            <h2 className="text-lg font-bold mb-2">{t('refund_exception_title')}</h2>
            <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
              <li>{t('refund_exception_1')}</li>
              <li>{t('refund_exception_2')}</li>
            </ul>
          </div>

          <div>
            <h2 className="text-lg font-bold mb-2">{t('refund_how_title')}</h2>
            <p className="text-muted-foreground">{t('refund_how_desc')}</p>
            <p className="mt-2 text-muted-foreground">{t('refund_iap_note')}</p>
            <p className="mt-2">
              📧 <a href="mailto:kimfaraim@gmail.com" className="text-primary underline">kimfaraim@gmail.com</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RefundPolicy;
