import React, { useEffect, useState } from 'react';
import { useTranslation } from '../../utils/translations';

interface ScoreGaugeProps {
  score: number;
  tier: string;
}

const ScoreGauge: React.FC<ScoreGaugeProps> = ({ score, tier }) => {
  const [displayScore, setDisplayScore] = useState(0);
  const { t } = useTranslation();
  const radius = 90;
  const circumference = Math.PI * radius;
  const offset = circumference - (displayScore / 100) * circumference;

  useEffect(() => {
    const timeout = setTimeout(() => {
      setDisplayScore(score);
    }, 300);
    return () => clearTimeout(timeout);
  }, [score]);

  return (
    <div className="relative flex flex-col items-center justify-center p-8 bg-gradient-to-b from-dark/50 to-transparent rounded-panel">
      {/* Target Gauge SVG */}
      <div className="relative w-56 h-32 overflow-hidden">
        <svg className="w-full h-full transform -rotate-180" viewBox="0 0 100 50">
          {/* Background Track */}
          <path
            d="M 10 50 A 40 40 0 0 1 90 50"
            fill="none"
            stroke="rgba(142, 31, 47, 0.1)"
            strokeWidth="10"
            strokeLinecap="round"
          />
          {/* Progress Path */}
          <path
            d="M 10 50 A 40 40 0 0 1 90 50"
            fill="none"
            stroke="url(#garnet-gradient)"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray="125.6"
            strokeDashoffset={125.6 * (1 - displayScore / 100)}
            className="transition-all duration-1000 ease-out"
          />
          <defs>
            <linearGradient id="garnet-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#8E1F2F" />
              <stop offset="100%" stopColor="#C5A38D" />
            </linearGradient>
          </defs>
        </svg>

        {/* Floating Indicator */}
        <div
          className="absolute bottom-0 left-[50%] w-0.5 h-10 bg-silk/80 transition-all duration-1000 ease-out origin-bottom"
          style={{ transform: `rotate(${(displayScore / 100) * 180 - 90}deg)` }}
        />
      </div>

      {/* Center Value */}
      <div className="absolute top-[45%] text-center animate-fade-up">
        <div className="text-5xl font-display font-black text-silk drop-shadow-garnet">
          {score}
        </div>
        <div className="text-[10px] font-black uppercase tracking-[0.3em] text-garnet mt-1">
          {tier}
        </div>
      </div>

      {/* Legend */}
      <div className="flex justify-between w-full mt-4 px-4 text-[9px] font-black uppercase tracking-widest text-muted/50">
        <span>{t('pragati')}</span>
        <span>{t('aasha')}</span>
        <span>{t('shakti')}</span>
      </div>
    </div>
  );
};

export default ScoreGauge;
