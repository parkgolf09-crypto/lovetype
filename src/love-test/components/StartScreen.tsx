import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { motion } from 'framer-motion';
import { Heart, Sparkles, ArrowRight } from 'lucide-react';
import { getTypeFallbackImage } from '../imageFallbacks';

const StartScreen: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [imageError, setImageError] = useState(false);

  // Use a stable fallback instead of pollinations
  const heroImage = imageError
    ? getTypeFallbackImage('ENFP')
    : 'https://image.pollinations.ai/prompt/Ghibli%20style%20two%20people%20in%20love%2C%20looking%20at%20a%20sky%20full%20of%20constellations%20representing%20different%20personalities';

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] relative">
      {/* Floating decorative hearts */}
      <motion.div
        className="absolute top-4 left-8 text-love-pink opacity-30"
        animate={{ y: [-8, 8, -8], rotate: [0, 10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <Heart size={28} fill="currentColor" />
      </motion.div>
      <motion.div
        className="absolute top-16 right-12 text-love-lavender opacity-25"
        animate={{ y: [6, -10, 6], rotate: [0, -15, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      >
        <Heart size={20} fill="currentColor" />
      </motion.div>
      <motion.div
        className="absolute bottom-24 left-16 text-love-peach opacity-20"
        animate={{ y: [-5, 12, -5] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      >
        <Sparkles size={22} />
      </motion.div>

      {/* Hero image */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative mb-8"
      >
        <div className="w-44 h-44 md:w-52 md:h-52 rounded-full overflow-hidden shadow-2xl border-4 border-primary/20 animate-pulse-glow">
          <img
            src={heroImage}
            alt="love icon"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
          />
        </div>
        <motion.div
          className="absolute -bottom-2 -right-2 bg-primary text-primary-foreground rounded-full p-2 shadow-lg"
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <Heart size={18} fill="currentColor" />
        </motion.div>
      </motion.div>

      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="text-center mb-6"
      >
        <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
          {t('start_title')}
        </h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-3 text-lg md:text-xl font-display italic text-gradient-love font-semibold"
        >
          {t('start_subtitle')}
        </motion.p>
      </motion.div>

      {/* Description */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="max-w-md text-center mb-10"
      >
        <p className="text-muted-foreground text-base leading-relaxed" dangerouslySetInnerHTML={{ __html: t('start_description') }} />
      </motion.div>

      {/* CTA Button */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.7 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
        onClick={() => navigate('/test')}
        className="group relative px-12 py-4 bg-primary text-primary-foreground font-bold text-lg rounded-full shadow-xl hover:shadow-2xl transition-shadow flex items-center gap-3"
      >
        <Sparkles size={20} className="opacity-80" />
        {t('start_button')}
        <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
      </motion.button>

      {/* Bottom decoration */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="mt-8 text-xs text-muted-foreground/60 font-body"
      >
        ✨ 12 questions · 2 min · 16 love types
      </motion.p>
    </div>
  );
};

export default StartScreen;
