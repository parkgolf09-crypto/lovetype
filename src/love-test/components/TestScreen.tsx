import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Scores } from '../types';
import ProgressBar from './ProgressBar';
import { useLanguage } from '../context/LanguageContext';
import { getQuestionFallbackImage } from '../imageFallbacks';
import { QUESTION_TAROT } from '../tarot';
import { purchaseProduct, hasPaid } from '../lib/iap';
import { logEvent } from '../lib/toss';

const TestScreen: React.FC = () => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [paying, setPaying] = useState(false);
  const [scores, setScores] = useState<Scores>({ E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 });
  const navigate = useNavigate();
  const { t, getQuestions, language } = useLanguage();
  const QUESTIONS = getQuestions();

  useEffect(() => {
    logEvent('test_start');
    if (hasPaid()) logEvent('test_start_paid_user');
  }, []);

  const handleAnswerClick = (value: 'E' | 'I' | 'S' | 'N' | 'T' | 'F' | 'J' | 'P') => {
    const newScores = { ...scores, [value]: scores[value] + 1 };
    logEvent('test_answer', { question: currentQuestionIndex + 1, choice: value });

    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setScores(newScores);
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      let type = '';
      type += newScores.E >= newScores.I ? 'E' : 'I';
      type += newScores.S >= newScores.N ? 'S' : 'N';
      type += newScores.T >= newScores.F ? 'T' : 'F';
      type += newScores.J >= newScores.P ? 'J' : 'P';
      logEvent('test_complete', { result_type: type });
      try { sessionStorage.setItem('love_scores', JSON.stringify(newScores)); } catch { /* ignore */ }
      setPaying(true);
      logEvent('purchase_attempt', { result_type: type });
      purchaseProduct().then((r) => {
        setPaying(false);
        if (r === 'success') {
          logEvent('purchase_success', { result_type: type });
          navigate(`/result/${type}`);
        } else {
          logEvent('purchase_fail', { result_type: type, reason: r });
          navigate('/payment');
        }
      });
    }
  };

  const currentQuestion = QUESTIONS[currentQuestionIndex];
  const progress = ((currentQuestionIndex) / QUESTIONS.length) * 100;
  const fallbackImage = getQuestionFallbackImage(currentQuestionIndex);
  const tarotCard = QUESTION_TAROT[currentQuestionIndex];
  const tarotMeaning = tarotCard ? (language === 'ko' ? tarotCard.meaning.ko : tarotCard.meaning.en) : '';

  if (!currentQuestion) return null;

  return (
    <div className="flex flex-col items-center justify-between h-full min-h-[550px]">
      <ProgressBar progress={progress} />

      <div className="relative my-6 w-36 h-64 rounded-lg shadow-lg overflow-hidden tarot-float tarot-glow">
        <img
          src={fallbackImage}
          alt={tarotCard?.name || 'Tarot card'}
          className="w-full h-full object-cover"
        />
      </div>
      {tarotCard && (
        <p className="mb-4 text-xs text-muted-foreground">
          <span className="font-semibold text-primary">🂡 {tarotCard.name}</span>
          {' · '}{tarotCard.keywords}
          <span className="block mt-1 text-muted-foreground/80">{tarotMeaning}</span>
        </p>
      )}

      <div className="text-center mb-4">
        <p className="text-lg md:text-xl font-semibold text-foreground">{currentQuestion.text}</p>
      </div>
      <div className="w-full space-y-4">
        {paying && <p className="text-center text-sm text-primary font-semibold">{t('payment_purchasing')}</p>}
        <button
          disabled={paying}
          onClick={() => handleAnswerClick(currentQuestion.choices.A.value)}
          className="w-full p-4 text-left bg-background rounded-lg border-2 border-border hover:bg-accent hover:border-primary/40 transition-all duration-200 disabled:opacity-50"
        >
          {currentQuestion.choices.A.text}
        </button>
        <button
          disabled={paying}
          onClick={() => handleAnswerClick(currentQuestion.choices.B.value)}
          className="w-full p-4 text-left bg-background rounded-lg border-2 border-border hover:bg-secondary hover:border-secondary-foreground/20 transition-all duration-200 disabled:opacity-50"
        >
          {currentQuestion.choices.B.text}
        </button>
      </div>
    </div>
  );
};

export default TestScreen;
