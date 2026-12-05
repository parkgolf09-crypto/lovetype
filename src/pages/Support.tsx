import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Mail, HelpCircle } from 'lucide-react';
import { useLanguage } from '../love-test/context/LanguageContext';

const SUPPORT_EMAIL = 'kimfaraim@gmail.com';

const Support: React.FC = () => {
  const navigate = useNavigate();
  const { t, language } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSend = () => {
    const subject = `[Love Type 16] ${t('support_title')} 문의`;
    const body = [
      `${t('support_name')}: ${name || '-'}`,
      `Email: ${email || '-'}`,
      `Language: ${language}`,
      '',
      t('support_message') + ':',
      message || '-',
    ].join('\n');
    window.location.href = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const faqs = [1, 2, 3];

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

        <h1 className="text-2xl md:text-3xl font-bold mb-2 text-center">💬 {t('support_title')}</h1>
        <p className="text-muted-foreground text-center mb-8 text-sm">{t('support_desc')}</p>

        <div className="mb-8">
          <h2 className="text-lg font-bold mb-3 flex items-center gap-2">
            <HelpCircle size={18} className="text-primary" />
            {t('support_faq_title')}
          </h2>
          <div className="space-y-3">
            {faqs.map((n) => (
              <div key={n} className="p-4 bg-card border border-border rounded-xl">
                <p className="font-semibold text-sm mb-1">Q. {t(`support_faq_${n}_q`)}</p>
                <p className="text-sm text-muted-foreground">A. {t(`support_faq_${n}_a`)}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="p-5 bg-card border border-border rounded-xl space-y-4">
          <h2 className="font-bold text-lg flex items-center gap-2">
            <Mail size={18} className="text-primary" />
            {t('support_title')}
          </h2>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t('support_name')}
            className="w-full bg-muted text-foreground text-sm px-4 py-3 rounded-lg outline-none placeholder:text-muted-foreground"
          />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t('support_email_ph')}
            className="w-full bg-muted text-foreground text-sm px-4 py-3 rounded-lg outline-none placeholder:text-muted-foreground"
          />
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={t('support_message')}
            rows={5}
            className="w-full bg-muted text-foreground text-sm px-4 py-3 rounded-lg outline-none placeholder:text-muted-foreground resize-none"
          />
          <button
            onClick={handleSend}
            className="w-full py-3 bg-primary text-primary-foreground font-bold rounded-xl hover:opacity-90 transition"
          >
            {t('support_send')}
          </button>
          <p className="text-xs text-muted-foreground text-center">{t('support_note')}</p>
        </div>
      </div>
    </div>
  );
};

export default Support;
