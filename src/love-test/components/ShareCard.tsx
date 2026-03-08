import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

const ShareCard: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const { t } = useLanguage();

  const handleCopy = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: t('share_title'),
        text: t('share_text'),
        url: window.location.href,
      }).catch(console.error);
    } else {
      handleCopy();
      alert(t('share_fallback_alert'));
    }
  };

  return (
    <div className="mt-8 bg-white/80 p-4 rounded-lg shadow-md">
      <h3 className="font-bold text-gray-700 mb-2">{t('share_card_title')}</h3>
      <div className="flex gap-4 justify-center flex-wrap">
        <button
          onClick={handleCopy}
          className="px-5 py-2 text-sm bg-gray-200 text-gray-700 font-semibold rounded-full hover:bg-gray-300 transition"
        >
          {copied ? t('share_copied') : t('share_copy_link')}
        </button>
        {navigator.share && (
          <button
            onClick={handleShare}
            className="px-5 py-2 text-sm bg-pink-500 text-white font-semibold rounded-full hover:bg-pink-600 transition"
          >
            {t('share_button')}
          </button>
        )}
      </div>
    </div>
  );
};

export default ShareCard;
