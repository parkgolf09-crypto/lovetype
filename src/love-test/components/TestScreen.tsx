import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Scores } from '../types';
import ProgressBar from './ProgressBar';
import { useLanguage } from '../context/LanguageContext';

const TestScreen: React.FC = () => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [scores, setScores] = useState<Scores>({ E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 });
  const navigate = useNavigate();
  const { getQuestions } = useLanguage();
  const QUESTIONS = getQuestions();
  const [isImageLoading, setIsImageLoading] = useState(true);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setIsImageLoading(true);
    setImageError(false);
  }, [currentQuestionIndex]);

  const handleAnswerClick = (value: 'E' | 'I' | 'S' | 'N' | 'T' | 'F' | 'J' | 'P') => {
    const newScores = { ...scores, [value]: scores[value] + 1 };

    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setScores(newScores);
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      let type = '';
      type += newScores.E >= newScores.I ? 'E' : 'I';
      type += newScores.S >= newScores.N ? 'S' : 'N';
      type += newScores.T >= newScores.F ? 'T' : 'F';
      type += newScores.J >= newScores.P ? 'J' : 'P';
      navigate(`/result/${type}`);
    }
  };

  const currentQuestion = QUESTIONS[currentQuestionIndex];
  const progress = ((currentQuestionIndex) / QUESTIONS.length) * 100;
  const placeholderImageUrl = 'https://image.pollinations.ai/prompt/Ghibli%20style%20a%20question%20mark%20made%20of%20glowing%20flowers';

  if (!currentQuestion) return null;

  return (
    <div className="flex flex-col items-center justify-between h-full min-h-[550px]">
      <ProgressBar progress={progress} />

      <div className="relative my-6 w-40 h-40 rounded-lg shadow-lg flex items-center justify-center bg-gray-200 overflow-hidden">
        <div className={`w-full h-full bg-gray-300 animate-pulse rounded-lg transition-opacity duration-300 ${isImageLoading ? 'opacity-100' : 'opacity-0'}`} />
        <img
          key={currentQuestion.id}
          src={imageError ? placeholderImageUrl : currentQuestion.imageUrl}
          onLoad={() => setIsImageLoading(false)}
          onError={() => {
            setIsImageLoading(false);
            setImageError(true);
          }}
          alt="Question illustration"
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${isImageLoading ? 'opacity-0' : 'opacity-100'}`}
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="text-center mb-4">
        <p className="text-lg md:text-xl font-semibold text-gray-700">{currentQuestion.text}</p>
      </div>
      <div className="w-full space-y-4">
        <button
          onClick={() => handleAnswerClick(currentQuestion.choices.A.value)}
          className="w-full p-4 text-left bg-white rounded-lg border-2 border-gray-200 hover:bg-pink-100 hover:border-pink-300 transition-all duration-200"
        >
          {currentQuestion.choices.A.text}
        </button>
        <button
          onClick={() => handleAnswerClick(currentQuestion.choices.B.value)}
          className="w-full p-4 text-left bg-white rounded-lg border-2 border-gray-200 hover:bg-blue-100 hover:border-blue-300 transition-all duration-200"
        >
          {currentQuestion.choices.B.text}
        </button>
      </div>
    </div>
  );
};

export default TestScreen;
