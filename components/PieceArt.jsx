import React from 'react';

export function PieceArt({ type, tone = '#8B3E16' }) {
  const common = { fill: 'none', stroke: tone, strokeWidth: 1.6, strokeLinecap: 'round' };

  switch (type) {
    case 'cuff':
      return (
        <svg viewBox="0 0 200 140" width="100%" height="100%">
          <path d="M40 100 C 40 40, 160 40, 160 100" {...common} />
          <path d="M40 100 C 40 60, 160 60, 160 100" {...common} strokeOpacity="0.4" />
        </svg>
      );
    case 'chain':
      return (
        <svg viewBox="0 0 200 140" width="100%" height="100%">
          <path d="M20 40 Q60 90 100 40 T180 40" {...common} />
          {[30, 55, 80, 105, 130, 155].map((x, i) => (
            <ellipse key={i} cx={x} cy={40 + Math.sin(i) * 18} rx="6" ry="8" {...common} />
          ))}
        </svg>
      );
    case 'earrings':
      return (
        <svg viewBox="0 0 200 140" width="100%" height="100%">
          <circle cx="70" cy="30" r="5" {...common} />
          <path d="M70 35 L70 60" {...common} />
          <ellipse cx="70" cy="80" rx="16" ry="22" {...common} />
          <circle cx="130" cy="30" r="5" {...common} />
          <path d="M130 35 L130 60" {...common} />
          <ellipse cx="130" cy="80" rx="16" ry="22" {...common} />
        </svg>
      );
    case 'ring':
      return (
        <svg viewBox="0 0 200 140" width="100%" height="100%">
          <circle cx="100" cy="75" r="38" {...common} />
          <circle cx="100" cy="75" r="26" {...common} strokeOpacity="0.35" />
          <path d="M84 40 L100 24 L116 40 Z" {...common} />
        </svg>
      );
    case 'anklet':
      return (
        <svg viewBox="0 0 200 140" width="100%" height="100%">
          <path d="M20 70 Q100 110 180 70" {...common} />
          {[45, 75, 105, 135, 165].map((x, i) => (
            <circle key={i} cx={x} cy={70 + (i % 2 === 0 ? 14 : 20)} r="3.4" {...common} />
          ))}
        </svg>
      );
    default:
      return null;
  }
}
