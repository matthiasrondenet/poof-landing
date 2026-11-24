import React from 'react';

// Shared drawings, referenced with <use href="#id"> (puff, play mark and the example coloring pages).
export const Sprite: React.FC = () => (
  <svg width="0" height="0" className="sprite" aria-hidden="true">
    <defs>
      <symbol id="puff" viewBox="0 0 120 120">
        <g fill="#FFD93D">
          <path d="M14 28 L17 34 L23 36 L17 38 L14 44 L11 38 L5 36 L11 34 Z" />
          <path d="M102 18 L104 23 L109 24 L104 25 L102 30 L100 25 L95 24 L100 23 Z" />
          <circle cx="107" cy="68" r="2.5" />
        </g>
        <ellipse cx="60" cy="108" rx="28" ry="4" fill="rgba(45,27,61,0.14)" />
        <circle cx="38" cy="62" r="22" fill="#fff" stroke="#2D1B3D" strokeWidth="3" />
        <circle cx="82" cy="62" r="22" fill="#fff" stroke="#2D1B3D" strokeWidth="3" />
        <circle cx="60" cy="48" r="26" fill="#fff" stroke="#2D1B3D" strokeWidth="3" />
        <circle cx="60" cy="74" r="20" fill="#fff" stroke="#2D1B3D" strokeWidth="3" />
        <path
          d="M 22 60 Q 22 40 42 38 Q 50 22 60 22 Q 76 22 82 38 Q 100 40 100 60 Q 102 80 82 84 Q 70 96 60 94 Q 48 96 38 84 Q 22 80 22 60 Z"
          fill="#fff"
        />
        <g fill="#2D1B3D">
          <ellipse cx="48" cy="54" rx="4" ry="5" />
          <ellipse cx="72" cy="54" rx="4" ry="5" />
        </g>
        <circle cx="49.5" cy="52" r="1.4" fill="#fff" />
        <circle cx="73.5" cy="52" r="1.4" fill="#fff" />
        <circle cx="40" cy="64" r="4" fill="#FF9CC2" opacity=".7" />
        <circle cx="80" cy="64" r="4" fill="#FF9CC2" opacity=".7" />
        <path d="M52 64 Q60 72 68 64" stroke="#2D1B3D" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      </symbol>
      <symbol id="playmark" viewBox="0 0 24 24">
        <path d="M5 3.5v17c0 .8.9 1.3 1.6.9l14.2-8.5c.7-.4.7-1.4 0-1.8L6.6 2.6C5.9 2.2 5 2.7 5 3.5z" fill="#6BCB77" />
        <path d="M5 3.5l9.5 8.5L5 20.5" fill="#4D96FF" />
        <path d="M14.5 12L5 3.5c.1-.8 1-1.2 1.6-.9l10.8 6.5z" fill="#FFD93D" />
        <path d="M14.5 12l2.9 2.9-10.8 6.5c-.6.4-1.5 0-1.6-.9z" fill="#FF6B6B" />
      </symbol>
      <g id="cp-dino" fill="none" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M40 140 Q30 110 50 95 Q60 70 95 65 Q140 60 160 90 Q170 105 165 125 Q160 145 145 150 L130 152 L130 170 L120 170 L120 155 L85 155 L85 170 L75 170 L75 152 L60 150 Q45 150 40 140 Z" />
        <path d="M75 65 L80 50 L90 60" />
        <path d="M100 60 L108 45 L116 60" />
        <path d="M125 62 L135 50 L145 65" />
        <circle cx="148" cy="85" r="3" fill="#1A1A1A" />
        <path d="M150 100 Q156 105 162 102" />
        <path d="M40 140 Q20 130 25 110" />
      </g>
      <g id="cp-unicorn" fill="none" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M70 90 Q60 70 80 60 Q90 45 110 50 Q140 50 145 80 Q150 100 145 120 Q140 140 110 145 Q80 145 70 130 Q60 110 70 90 Z" />
        <path d="M105 50 L115 20 L125 50" />
        <path d="M111 35 L119 35" />
        <path d="M85 55 L80 38 L95 50" />
        <circle cx="115" cy="90" r="3" fill="#1A1A1A" />
        <circle cx="138" cy="115" r="2.5" fill="#1A1A1A" />
        <path d="M75 75 Q60 80 65 95 Q55 100 60 115 Q50 120 55 135 Q45 140 55 155" />
        <path d="M85 145 Q80 165 95 175 L120 175 Q135 165 130 145" />
      </g>
      <g id="cp-rocket" fill="none" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M100 30 Q80 50 80 90 L80 140 L120 140 L120 90 Q120 50 100 30 Z" />
        <circle cx="100" cy="80" r="10" />
        <path d="M80 110 L65 130 L80 130" />
        <path d="M120 110 L135 130 L120 130" />
        <path d="M88 140 Q95 160 100 170 Q105 160 112 140" />
        <path d="M40 50 L42 55 L47 56 L42 57 L40 62 L38 57 L33 56 L38 55 Z" />
        <path d="M160 70 L161 73 L164 74 L161 75 L160 78 L159 75 L156 74 L159 73 Z" />
        <circle cx="55" cy="100" r="2" fill="#1A1A1A" />
        <circle cx="155" cy="130" r="2" fill="#1A1A1A" />
      </g>
      <g id="cp-fish" fill="none" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M40 100 Q60 60 110 70 Q150 80 160 100 Q150 120 110 130 Q60 140 40 100 Z" />
        <path d="M160 100 L185 80 L180 100 L185 120 Z" />
        <circle cx="130" cy="92" r="4" fill="#1A1A1A" />
        <path d="M75 90 Q80 100 75 110" />
        <path d="M95 85 Q100 100 95 115" />
        <path d="M115 85 Q120 100 115 115" />
        <circle cx="50" cy="55" r="4" />
        <circle cx="65" cy="40" r="3" />
        <circle cx="40" cy="35" r="2" />
      </g>
      <g id="cp-castle" fill="none" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M40 170 L40 90 L55 90 L55 75 L70 75 L70 90 L85 90 L85 70 L115 70 L115 90 L130 90 L130 75 L145 75 L145 90 L160 90 L160 170 Z" />
        <path d="M90 170 L90 130 L110 130 L110 170" />
        <circle cx="100" cy="115" r="4" />
        <path d="M100 70 L100 50" />
        <path d="M100 50 L115 55 L100 60" />
      </g>
    </defs>
  </svg>
);
