import React, { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Users } from 'lucide-react';
import { useAiStream } from '../hooks/useAiStream';
import { useLanguage } from '../context/LanguageContext';

interface AiCompatibilityProps {
  typeCode: string;
  typeName: string;
  partnerCode: string;
  partnerName: string;
}

const AiCompatibility: React.FC<AiCompatibilityProps> = ({ typeCode, typeName, partnerCode, partnerName }) => {
  const [analysis, setAnalysis] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const { stream, isLoading, error } = useAiStream();
  const { language } = useLanguage();

  const generate = useCallback(async () => {
    setAnalysis('');
    setIsOpen(true);

    await stream(
      { mode: 'compatibility', typeCode, typeName, partnerCode, language },
      [{ role: 'user', content: `Analyze compatibility between ${typeName} (${typeCode}) and ${partnerName} (${partnerCode})` }],
      (chunk) => setAnalysis(prev => prev + chunk),
      () => {},
    );
  }, [stream, typeCode, typeName, partnerCode, partnerName, language]);

  return (
    <div className="mt-2">
      {!isOpen ? (
        <button
          onClick={generate}
          className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline"
        >
          <Sparkles size={12} /> AI 상세 궁합 분석
        </button>
      ) : (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="mt-3 p-3 bg-card/50 border border-border/50 rounded-lg"
        >
          <div className="flex items-center gap-1.5 mb-2">
            <Users size={14} className="text-primary" />
            <span className="text-xs font-semibold text-foreground">AI 궁합 분석</span>
          </div>

          {isLoading && !analysis && (
            <span className="text-xs text-muted-foreground animate-pulse">분석 중...</span>
          )}

          {analysis && (
            <p className="text-xs text-foreground leading-relaxed whitespace-pre-wrap">{analysis}</p>
          )}

          {error && <p className="text-xs text-destructive mt-1">{error}</p>}
        </motion.div>
      )}
    </div>
  );
};

export default AiCompatibility;
