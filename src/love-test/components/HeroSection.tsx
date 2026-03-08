import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Play, ArrowUpRight, Heart, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';


const VIDEO_URL = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260228_065522_522e2295-ba22-457e-8fdb-fbcd68109c73.mp4';

const NAV_LINKS = ['About', 'Works', 'Services', 'Testimonial'];

const HeroSection: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  const scrollToLoveTest = () => {
    const el = document.getElementById('love-test-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-[90vh] flex flex-col overflow-hidden">
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
      >
        <source src={VIDEO_URL} type="video/mp4" />
      </video>

      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-black/40 z-[1]" />

      {/* Navigation Bar */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="relative z-20 mx-4 md:mx-8 mt-4 md:mt-6"
      >
        <div className="bg-white/95 backdrop-blur-sm rounded-[16px] shadow-lg px-5 md:px-8 py-3 flex items-center justify-between">
          {/* Logo */}
          <div className="font-barlow font-bold text-xl tracking-tight text-[hsl(var(--hero-dark))]">
            Logoisum
          </div>

          {/* Center Menu - hidden on mobile */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="font-barlow font-medium text-sm text-[hsl(var(--hero-dark))] hover:opacity-60 transition-opacity"
              >
                {link}
              </a>
            ))}
          </div>

          {/* CTA Button */}
          <button className="flex items-center gap-2 bg-[hsl(var(--hero-dark))] text-white font-barlow font-medium text-sm px-5 py-2.5 rounded-full hover:opacity-90 transition-opacity">
            <span className="hidden sm:inline">Book A Free Meeting</span>
            <span className="sm:hidden">Book</span>
            <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
              <ArrowUpRight size={14} className="rotate-0" />
            </span>
          </button>
        </div>
      </motion.nav>

      {/* Hero Content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <h1>
            <span className="block font-barlow font-bold text-white text-3xl md:text-5xl lg:text-6xl tracking-[-2px] md:tracking-[-4px] drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]">
              {t('start_title')}
            </span>
            <span className="block font-instrument italic text-white text-2xl md:text-4xl lg:text-5xl mt-2 md:mt-3 drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)] max-w-4xl mx-auto">
              {t('start_subtitle')}
            </span>
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-6 font-barlow font-medium text-base md:text-lg text-white max-w-lg drop-shadow-[0_1px_4px_rgba(0,0,0,0.4)]"
          dangerouslySetInnerHTML={{ __html: t('start_description') }}
        />

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.0 }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => navigate('/test')}
          className="mt-8 flex items-center gap-3 bg-white text-[hsl(var(--hero-dark))] font-barlow font-semibold text-base md:text-lg px-8 md:px-10 py-3.5 md:py-4 rounded-full shadow-xl hover:shadow-2xl transition-shadow"
        >
          <Heart size={18} fill="currentColor" />
          {t('start_button')}
        </motion.button>
      </div>

      {/* Bottom scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="relative z-10 flex justify-center pb-8"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-white/40 flex items-start justify-center pt-2"
        >
          <div className="w-1 h-2 bg-white/60 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
