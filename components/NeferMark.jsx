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
        viewBox="0 0 140 180"
        width="100%"
        height="100%"
        style={{ overflow: 'visible' }}
        aria-label="Nefer brand mark"
        role="img"
      >
        <g fill="none" stroke={T.terracotta} strokeWidth="3.25" strokeLinecap="round" strokeLinejoin="round">
          <path d="M70 16v108" />
          <path d="M42 42h56" />
          <path d="M32 96c0-25 17-42 38-42s38 17 38 42c0 25-17 42-38 42-21 0-38-17-38-42Z" />
          <path d="M48 96c0-17 12-28 22-28s22 11 22 28c0 18-12 28-22 28S48 114 48 96Z" />
        </g>
      </svg>
    </div>
  );
}
