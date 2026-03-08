import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const StartScreen: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [imageError, setImageError] = useState(false);
  const placeholderImageUrl = 'https://image.pollinations.ai/prompt/Ghibli%20style%20two%20people%20in%20love%20under%20a%20starry%20sky';

  return (
    <div className="text-center flex flex-col items-center justify-center h-full animate-fade-in">
      <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800">
        {t('start_title')}
      </h1>
      <p className="mt-2 text-lg text-pink-600 font-semibold">{t('start_subtitle')}</p>
      <img
        src={imageError ? placeholderImageUrl : "https://image.pollinations.ai/prompt/Ghibli%20style%20two%20people%20in%20love%2C%20looking%20at%20a%20sky%20full%20of%20constellations%20representing%20different%20personalities"}
        alt="love icon"
        className="my-8 w-48 h-48 rounded-full shadow-lg object-cover"
        referrerPolicy="no-referrer"
        onError={() => setImageError(true)}
      />
      <p className="mt-4 max-w-md text-gray-600" dangerouslySetInnerHTML={{ __html: t('start_description') }} />
      <button
        onClick={() => navigate('/test')}
        className="mt-8 px-12 py-4 bg-pink-500 text-white font-bold rounded-full shadow-lg hover:bg-pink-600 transition-transform transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-pink-400 focus:ring-opacity-75"
      >
        {t('start_button')}
      </button>
    </div>
  );
};

export default StartScreen;
