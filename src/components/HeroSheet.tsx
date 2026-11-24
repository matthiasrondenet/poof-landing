import React, { useEffect, useState } from 'react';
import { home } from '../copy/home.ts';
import { useI18n } from '../i18n.tsx';
import { Puff } from './Puff.tsx';

const COLORS = ['#FF6B6B', '#FFD93D', '#6BCB77', '#4D96FF', '#FF9CC2', '#FFFFFF'] as const;
const SHAPES = 9;
const BLANK = '#FFFFFF';

// A printable sheet that draws itself, then lets visitors color its shapes with the crayons.
export const HeroSheet: React.FC = () => {
  const { lang } = useI18n();
  const t = home[lang];
  const [current, setCurrent] = useState<string>(COLORS[0]);
  const [fills, setFills] = useState<string[]>(() => Array.from({ length: SHAPES }, () => BLANK));

  // Pre-color a little so the resting frame shows the idea.
  useEffect(() => {
    const id = window.setTimeout(() => {
      setFills((prev) => prev.map((f, i) => (i === 0 || i === 6 ? '#FFD93D' : i === 5 ? '#FF9CC2' : f)));
    }, 2600);
    return () => {
      window.clearTimeout(id);
    };
  }, []);

  const paint = (i: number) => {
    setFills((prev) => prev.map((f, idx) => (idx === i ? current : f)));
  };

  const shape = (i: number) => ({
    className: 'fillable ink',
    fill: fills[i],
    onClick: () => {
      paint(i);
    },
  });

  return (
    <div className="stage">
      <div className="bubble">
        <span className="mic">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
            <rect x="9" y="3" width="6" height="11" rx="3" fill="#fff" stroke="none" />
            <path d="M5 11a7 7 0 0014 0M12 18v3" />
          </svg>
        </span>
        {t.bubble}
      </div>
      <Puff className="puff" />
      <div className="sheet">
        <div className="sheet-head">
          <span>{t.sheetLeft}</span>
          <span>{t.sheetRight}</span>
        </div>
        <svg className="art" viewBox="0 0 200 200" role="img" aria-label={t.artLabel}>
          <g fill="none" stroke="#1A1A1A" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
            <circle {...shape(0)} cx="38" cy="38" r="14" />
            <path className="ink" d="M38 16v-6M38 66v-6M16 38h-6M66 38h-6M22 22l-4-4M54 54l4 4M54 22l4-4M22 54l-4 4" />
            <path {...shape(1)} d="M40 150 Q30 120 50 105 Q60 80 95 75 Q140 70 160 100 Q170 115 165 135 Q160 155 145 160 L130 162 L130 180 L120 180 L120 165 L85 165 L85 180 L75 180 L75 162 L60 160 Q45 160 40 150 Z" />
            <path {...shape(2)} d="M75 75 L80 60 L90 70 Z" />
            <path {...shape(3)} d="M100 70 L108 55 L116 70 Z" />
            <path {...shape(4)} d="M125 72 L135 60 L145 75 Z" />
            <path {...shape(5)} d="M140 72 L152 34 L168 78 Q154 70 140 72 Z" />
            <circle {...shape(6)} cx="152" cy="31" r="5" />
            <circle {...shape(7)} cx="95" cy="125" r="9" />
            <circle {...shape(8)} cx="122" cy="110" r="6" />
            <circle cx="150" cy="95" r="3" fill="#1A1A1A" />
            <path className="ink" d="M150 110 Q156 115 162 112" />
            <path className="ink" d="M40 150 Q20 140 25 120" />
            <path className="ink" d="M146 52 L162 60 M144 62 L164 66" />
          </g>
        </svg>
        <div className="name">
          <span>{t.sheetName}</span>
          <span>{t.sheetAge}</span>
        </div>
      </div>
      <div className="crayons" role="group" aria-label={t.crayonsGroup}>
        <span>{t.crayonsLabel}</span>
        {COLORS.map((color, i) => (
          <button
            key={color}
            type="button"
            className="crayon"
            aria-label={t.crayonNames[i]}
            aria-pressed={current === color}
            onClick={() => {
              setCurrent(color);
            }}
          >
            {color === '#FFFFFF' ? (
              <svg width="26" height="44" viewBox="0 0 26 44" aria-hidden="true">
                <rect x="3" y="14" width="20" height="28" rx="5" fill="#FF9CC2" stroke="#2D1B3D" strokeWidth="2" />
                <rect x="3" y="14" width="20" height="10" rx="3" fill="#fff" stroke="#2D1B3D" strokeWidth="2" />
              </svg>
            ) : (
              <svg width="26" height="44" viewBox="0 0 26 44" aria-hidden="true">
                <path d="M7 14 L13 2 L19 14 Z" fill={color} stroke="#2D1B3D" strokeWidth="2" strokeLinejoin="round" />
                <rect x="5" y="14" width="16" height="28" rx="3" fill={color} stroke="#2D1B3D" strokeWidth="2" />
                <path d="M5 22h16M5 34h16" stroke="#2D1B3D" strokeWidth="1.5" opacity=".35" />
              </svg>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};
