import React from 'react';
import brandLogo from '../logo-mark-transparent.png';

export function NeferMark({ size = 190 }) {
  return (
    <div
      style={{
        width: size,
        height: size * 1.55,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
      }}
    >
      <img
        src={brandLogo}
        alt="Nefer brand mark"
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'contain',
          display: 'block',
          filter: 'drop-shadow(0 10px 20px rgba(43,27,20,0.08))',
        }}
      />
    </div>
  );
}
