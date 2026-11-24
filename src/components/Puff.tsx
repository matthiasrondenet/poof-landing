import React from 'react';

// The Puff mascot, drawn once in <Sprite /> (from the app's brand art).
export const Puff: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 120 120" aria-hidden="true">
    <use href="#puff" />
  </svg>
);
