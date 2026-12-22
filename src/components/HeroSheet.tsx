import React, { useEffect, useState } from 'react';
import { home } from '../copy/home.ts';
import { useI18n } from '../i18n.tsx';
import { DinoArt } from './DinoArt.tsx';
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
      setFills((prev) =>
        prev.map((f, i) => (i === 0 || i === 6 ? '#FFD93D' : i === 5 ? '#FF9CC2' : f))
      );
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
    role: 'button',
    tabIndex: 0,
    'aria-label': t.shapeNames[i],
    onClick: () => {
      paint(i);
    },
    onKeyDown: (event: React.KeyboardEvent) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      paint(i);
    },
  });

  return (
    <div className="stage">
      <div className="ask">
        <div className="bubble">
          <span className="mic">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#fff"
              strokeWidth="2.6"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <rect x="9" y="3" width="6" height="11" rx="3" fill="#fff" stroke="none" />
              <path d="M5 11a7 7 0 0014 0M12 18v3" />
            </svg>
          </span>
          {t.bubble}
        </div>
        <Puff className="puff" />
      </div>
      <div className="sheet">
        <div className="sheet-head">
          <span>{t.sheetLeft}</span>
          <span>{t.sheetRight}</span>
        </div>
        <svg className="art" viewBox="0 0 200 200" role="group" aria-label={t.artLabel}>
          <g
            fill="none"
            stroke="#1A1A1A"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle {...shape(0)} cx="38" cy="38" r="14" />
            <path
              className="ink"
              d="M38 16v-6M38 66v-6M16 38h-6M66 38h-6M22 22l-4-4M54 54l4 4M54 22l4-4M22 54l-4 4"
            />
            <DinoArt shape={shape} line="ink" />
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
                <rect
                  x="3"
                  y="14"
                  width="20"
                  height="28"
                  rx="5"
                  fill="#FF9CC2"
                  stroke="#2D1B3D"
                  strokeWidth="2"
                />
                <rect
                  x="3"
                  y="14"
                  width="20"
                  height="10"
                  rx="3"
                  fill="#fff"
                  stroke="#2D1B3D"
                  strokeWidth="2"
                />
              </svg>
            ) : (
              <svg width="26" height="44" viewBox="0 0 26 44" aria-hidden="true">
                <path
                  d="M7 14 L13 2 L19 14 Z"
                  fill={color}
                  stroke="#2D1B3D"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <rect
                  x="5"
                  y="14"
                  width="16"
                  height="28"
                  rx="3"
                  fill={color}
                  stroke="#2D1B3D"
                  strokeWidth="2"
                />
                <path d="M5 22h16M5 34h16" stroke="#2D1B3D" strokeWidth="1.5" opacity=".35" />
              </svg>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};
