import React from 'react';
import { T } from '../styles';

export function NeferMark({ size = 190 }) {
  return (
    <div
      style={{
        width: size,
        height: size * 1.35,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
      }}
    >
      <svg
        viewBox="0 0 180 220"
        width="100%"
        height="100%"
        style={{ overflow: 'visible' }}
        aria-label="Nefer brand mark"
        role="img"
      >
        <g fill="none" stroke={T.terracotta} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M90 12v110" />
          <path d="M54 34h72" />
          <path d="M70 88c0-18 10-31 20-36 10 5 20 18 20 36 0 25-12 41-20 46-8-5-20-21-20-46Z" />
          <path d="M56 120c0 18 14 32 34 38 20-6 34-20 34-38 0-18-14-32-34-38-20 6-34 20-34 38Z" />
          <path d="M74 120c5-5 12-8 16-8 4 0 11 3 16 8" />
        </g>
      </svg>
    </div>
  );
}
