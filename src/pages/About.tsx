import React from 'react';
import {Heart} from 'lucide-react';
import { useLanguage } from '../love-test/context/LanguageContext';

const About: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="min-h-[100svh] bg-background text-foreground">
      <div className="max-w-2xl mx-auto px-4 py-8 md:py-16">
        <div className="text-center mb-8">
          <Heart size={40} className="mx-auto text-primary mb-4" fill="currentColor" />
          <h1 className="text-2xl md:text-3xl font-bold">{t('about_title')}</h1>
        </div>

        <div className="space-y-6 text-sm md:text-base leading-relaxed text-muted-foreground">
          <p>{t('about_desc1')}</p>
          <p>{t('about_desc2')}</p>
          <p>{t('about_desc3')}</p>
          <p className="pt-4">
            📧 <a href="mailto:kimfaraim@gmail.com" className="text-primary underline">kimfaraim@gmail.com</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
