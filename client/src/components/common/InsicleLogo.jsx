import React, { useId } from 'react';

/**
 * INSICLE Wordmark Logo
 * Uniformly spaced geometric uppercase "I N S [brush-slash I] C L E".
 */
export default function InsicleLogo({ variant = 'dark', className = 'h-12 w-auto' }) {
  const uid = useId().replace(/:/g, '');
  const maskId = `insicleBrushMask-${uid}`;

  const letterColor = variant === 'light' ? '#FFFFFF' : '#12304F';
  const brushColor = variant === 'light' ? '#4DA3FF' : '#12304F';

  return (
    <svg
      viewBox="0 0 244 58"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="INSICLE logo"
    >
      <defs>
        <mask id={maskId}>
          <rect x="0" y="0" width="244" height="58" fill="white" />
          <rect x="120" y="19.5" width="4" height="20.5" rx="0.4" fill="black" />
        </mask>
      </defs>

      {[
        { char: 'I', x: 18 },
        { char: 'N', x: 52 },
        { char: 'S', x: 86 },
      ].map(({ char, x }) => (
        <text
          key={char}
          x={x}
          y="40"
          textAnchor="middle"
          fill={letterColor}
          fontFamily="Inter, Sora, sans-serif"
          fontWeight="400"
          fontSize="28"
        >
          {char}
        </text>
      ))}

      {/* Slanted dry-brush slash with knocked-out vertical "I" */}
      <path
        mask={`url(#${maskId})`}
        fill={brushColor}
        d="M128 4 L130.5 6.2 L133.2 3 L135.5 6.5 L139 4.2 L138 10.5 L125 47.5 L122.2 53.5 L118.8 56.5 L116.5 52.8 L113.2 55.5 L111.5 51.2 L108.2 53.2 L109 47.5 L122 10.5 L125.2 5.5 Z"
      />

      {[
        { char: 'C', x: 158 },
        { char: 'L', x: 192 },
        { char: 'E', x: 226 },
      ].map(({ char, x }) => (
        <text
          key={char}
          x={x}
          y="40"
          textAnchor="middle"
          fill={letterColor}
          fontFamily="Inter, Sora, sans-serif"
          fontWeight="400"
          fontSize="28"
        >
          {char}
        </text>
      ))}
    </svg>
  );
}
