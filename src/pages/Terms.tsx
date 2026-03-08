import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '../love-test/context/LanguageContext';

const Terms: React.FC = () => {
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

        <h1 className="text-2xl md:text-3xl font-bold mb-8">📋 {t('terms_title')}</h1>

        <div className="space-y-6 text-sm md:text-base leading-relaxed text-muted-foreground">
          <section>
            <h2 className="text-lg font-bold text-foreground mb-2">{t('terms_section1_title')}</h2>
            <p>{t('terms_section1_content')}</p>
          </section>
          <section>
            <h2 className="text-lg font-bold text-foreground mb-2">{t('terms_section2_title')}</h2>
            <p>{t('terms_section2_content')}</p>
          </section>
          <section>
            <h2 className="text-lg font-bold text-foreground mb-2">{t('terms_section3_title')}</h2>
            <p>{t('terms_section3_content')}</p>
          </section>
          <p className="pt-4">
            📧 <a href="mailto:kimfaraim@gmail.com" className="text-primary underline">kimfaraim@gmail.com</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Terms;
