import React, { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Brain, Heart } from 'lucide-react';
import { useAiStream } from '../hooks/useAiStream';
import { useLanguage } from '../context/LanguageContext';

interface AiAnalysisProps {
  typeCode: string;
  typeName: string;
  typeDescription: string;
}

const AiAnalysis: React.FC<AiAnalysisProps> = ({ typeCode, typeName, typeDescription }) => {
  const [analysis, setAnalysis] = useState('');
  const [hasGenerated, setHasGenerated] = useState(false);
  const { stream, isLoading, error } = useAiStream();
  const { language } = useLanguage();

  const generate = useCallback(async () => {
    setAnalysis('');
    setHasGenerated(true);

    await stream(
      { mode: 'analysis', typeCode, typeName, typeDescription, language },
      [{ role: 'user', content: `Provide a deep analysis of the ${typeName} (${typeCode}) love type.` }],
      (chunk) => setAnalysis(prev => prev + chunk),
      () => {},
    );
  }, [stream, typeCode, typeName, typeDescription, language]);

  if (!hasGenerated) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="my-6 p-5 bg-gradient-to-br from-primary/5 to-accent/10 border border-primary/20 rounded-xl text-center"
      >
        <Brain size={28} className="mx-auto mb-3 text-primary" />
        <h3 className="font-bold text-foreground text-lg mb-2">🔮 AI 심층 분석</h3>
        <p className="text-muted-foreground text-sm mb-4">
          AI가 당신의 연애 유형을 더 깊이 분석해드립니다
        </p>
        <button
          onClick={generate}
          className="inline-flex items-center gap-2 px-6 py-2.5 bg-primary text-primary-foreground font-semibold rounded-full hover:opacity-90 transition"
        >
          <Sparkles size={16} />
          AI 분석 시작
        </button>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="my-6 p-5 bg-card border border-border rounded-xl text-left"
    >
      <div className="flex items-center gap-2 mb-3">
        <Heart size={18} className="text-primary" />
        <h3 className="font-bold text-foreground">AI 심층 분석 결과</h3>
      </div>

      {isLoading && !analysis && (
        <div className="flex items-center gap-2 text-muted-foreground text-sm">
          <span className="animate-spin">⏳</span> AI가 분석 중입니다...
        </div>
      )}

      {analysis && (
        <div className="text-sm text-foreground leading-relaxed whitespace-pre-wrap">
          {analysis}
        </div>
      )}

      {error && (
        <div className="text-destructive text-sm mt-2">{error}</div>
      )}

      {!isLoading && analysis && (
        <button
          onClick={generate}
          className="mt-4 text-xs text-primary hover:underline flex items-center gap-1"
        >
          <Sparkles size={12} /> 다시 분석하기
        </button>
      )}
    </motion.div>
  );
};

export default AiAnalysis;
