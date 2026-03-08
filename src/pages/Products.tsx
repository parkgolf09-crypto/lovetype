import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Sparkles, Brain, Heart } from 'lucide-react';
import { useLanguage } from '../love-test/context/LanguageContext';

const Products: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  const features = [
    { icon: <Heart size={24} className="text-primary" />, title: t('product_feature1_title'), desc: t('product_feature1_desc') },
    { icon: <Brain size={24} className="text-primary" />, title: t('product_feature2_title'), desc: t('product_feature2_desc') },
    { icon: <Sparkles size={24} className="text-primary" />, title: t('product_feature3_title'), desc: t('product_feature3_desc') },
  ];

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

        <h1 className="text-2xl md:text-3xl font-bold mb-8 text-center">🎯 {t('products_title')}</h1>

        <div className="space-y-6">
          {features.map((f, i) => (
            <div key={i} className="p-5 bg-card border border-border rounded-xl">
              <div className="flex items-center gap-3 mb-2">
                {f.icon}
                <h3 className="font-bold text-lg">{f.title}</h3>
              </div>
              <p className="text-muted-foreground text-sm">{f.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <button
            onClick={() => navigate('/test')}
            className="px-8 py-3 bg-primary text-primary-foreground font-bold rounded-full hover:opacity-90 transition"
          >
            {t('start_button')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Products;
