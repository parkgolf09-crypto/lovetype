import React, { useMemo } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Scores } from '../types';

const AXES: { key: string; a: keyof Scores; b: keyof Scores }[] = [
  { key: 'dim_ei', a: 'E', b: 'I' },
  { key: 'dim_sn', a: 'S', b: 'N' },
  { key: 'dim_tf', a: 'T', b: 'F' },
  { key: 'dim_jp', a: 'J', b: 'P' },
];

const DimensionBars: React.FC = () => {
  const { t } = useLanguage();
  const scores = useMemo<Scores | null>(() => {
    try {
      const raw = sessionStorage.getItem('love_scores');
      return raw ? (JSON.parse(raw) as Scores) : null;
    } catch {
      return null;
    }
  }, []);

  if (!scores) return null;

  return (
    <div className="my-8 text-left bg-card p-5 rounded-lg border border-border">
      <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-widest mb-4">
        {t('result_dimensions_title')}
      </h3>
      <div className="space-y-4">
        {AXES.map(({ key, a, b }) => {
          const total = scores[a] + scores[b] || 1;
          const pctA = Math.round((scores[a] / total) * 100);
          const pctB = 100 - pctA;
          return (
            <div key={key}>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-foreground">{a} {pctA}%</span>
                <span className="text-muted-foreground">{t(key)}</span>
                <span className="text-foreground">{pctB}% {b}</span>
              </div>
              <div className="h-2 rounded-full bg-muted overflow-hidden flex">
                <div className="bg-primary" style={{ width: `${pctA}%` }} />
                <div className="bg-secondary" style={{ width: `${pctB}%` }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default DimensionBars;
