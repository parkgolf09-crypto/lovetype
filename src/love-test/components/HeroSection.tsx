import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Menu, X } from 'lucide-react';
import { useLanguage, Language } from '../context/LanguageContext';

const VIDEO_URL = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260228_065522_522e2295-ba22-457e-8fdb-fbcd68109c73.mp4';

const LANGUAGES: { code: Language; name: string }[] = [
  { code: 'ko', name: '한국어' },
  { code: 'en', name: 'EN' },
  { code: 'ja', name: '日本語' },
  { code: 'zh', name: '中文' },
  { code: 'es', name: 'ES' },
];

const HeroSection: React.FC = () => {
  const navigate = useNavigate();
  const { t, language, setLanguage } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [videoLoaded, setVideoLoaded] = useState(false);

  const navLinks = [
    { label: t('nav_about'), path: '/about' },
    { label: t('nav_products'), path: '/products' },
    { label: t('nav_payment'), path: '/payment' },
    { label: t('nav_refund'), path: '/refund' },
    { label: t('nav_terms'), path: '/terms' },
    { label: t('nav_privacy'), path: '/privacy' },
    { label: t('nav_support'), path: '/support' },
  ];

  return (
    <section className="relative min-h-[100svh] flex flex-col overflow-hidden bg-foreground">
      {/* Loading skeleton */}
      {!videoLoaded && (
        <div className="absolute inset-0 z-[2] bg-foreground flex items-center justify-center">
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <Heart size={48} className="text-primary" fill="currentColor" />
          </motion.div>
        </div>
      )}

      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        onCanPlayThrough={() => setVideoLoaded(true)}
        className="absolute inset-0 w-full h-full object-cover z-0"
      >
        <source src={VIDEO_URL} type="video/mp4" />
      </video>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/40 z-[1]" />

      {/* Navigation Bar */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="relative z-20 mx-3 md:mx-8 mt-3 md:mt-6"
      >
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-lg px-4 md:px-6 py-2.5 md:py-3">
          {/* Top row: Language buttons */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1 flex-wrap">
              {LANGUAGES.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => setLanguage(lang.code)}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-full transition-all ${
                    language === lang.code
                      ? 'bg-primary text-primary-foreground shadow-sm'
                      : 'text-muted-foreground hover:bg-muted'
                  }`}
                >
                  {lang.name}
                </button>
              ))}
            </div>

            {/* Mobile menu toggle */}
            <button
              className="md:hidden p-1.5 rounded-lg hover:bg-muted transition"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-6 mt-2 pt-2 border-t border-border">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="font-barlow font-medium text-sm text-foreground/80 hover:text-primary transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Mobile nav links */}
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="md:hidden mt-2 pt-2 border-t border-border flex flex-col gap-2"
            >
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="font-barlow font-medium text-sm text-foreground/80 hover:text-primary transition-colors py-1.5"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </motion.div>
          )}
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
          className="mt-8 flex items-center gap-3 bg-white text-foreground font-barlow font-semibold text-base md:text-lg px-8 md:px-10 py-3.5 md:py-4 rounded-full shadow-xl hover:shadow-2xl transition-shadow"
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
