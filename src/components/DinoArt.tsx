import React, { type SVGProps } from 'react';

interface DinoArtProps {
  // Extra props for the shape the visitor can color.
  shape?: (index: number) => SVGProps<SVGElement>;
  // Class of the strokes that are not colorable.
  line?: string;
}

// The party-hat dinosaur, on a 200x200 grid. Shapes 1 to 8 are colorable (0 is the sun of the hero sheet).
export const DinoArt: React.FC<DinoArtProps> = ({ shape, line }) => {
  const part = (i: number) => (shape?.(i) ?? { fill: '#fff' }) as object;
  return (
    <>
      <path {...part(2)} d="M46 116 L46 94 L65 103 Z" />
      <path {...part(3)} d="M63 103 L69 79 L86 93 Z" />
      <path {...part(4)} d="M86 93 L97 70 L108 90 Z" />
      <path
        {...part(1)}
        d="M14 128 C40 132 48 100 80 92 C100 86 112 90 118 84 C118 58 132 48 150 48 C174 48 188 62 186 78 C184 92 170 96 156 95 C152 112 154 132 142 148 L142 176 L124 176 L124 159 C112 163 96 163 84 159 L84 176 L66 176 L66 150 C50 148 32 142 14 128 Z"
      />
      <path {...part(5)} d="M135 53 L149 17 L170 52 Q152 45 135 53 Z" />
      <circle {...part(6)} cx="149" cy="13" r="6" />
      <circle {...part(7)} cx="96" cy="126" r="10" />
      <circle {...part(8)} cx="124" cy="114" r="7" />
      <circle cx="163" cy="68" r="3.5" fill="#1A1A1A" />
      <path className={line} d="M166 82 Q175 86 182 79" />
      <path className={line} d="M143 33 L159 34 M139 43 L165 43" />
    </>
  );
};
