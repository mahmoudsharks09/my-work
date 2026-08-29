import React, { useCallback, useRef, useState } from 'react';
import { T } from '../styles';

export function NeferMark({ size = 190 }) {
  const wrapRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 30 });
  const [hovering, setHovering] = useState(false);

  const onMove = useCallback((event) => {
    const rect = wrapRef.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    setTilt({
      rx: (0.5 - py) * 22,
      ry: (px - 0.5) * 26,
      mx: px * 100,
      my: py * 100,
    });
  }, []);

  return (
    <div
      ref={wrapRef}
      onMouseMove={onMove}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      style={{
        width: size + 90,
        height: size + 90,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        perspective: 900,
        position: 'relative',
      }}
    >
      <div
        className={hovering ? '' : 'nefer-idle'}
        style={{
          width: size,
          height: size,
          position: 'relative',
          transformStyle: 'preserve-3d',
          transform: hovering ? `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)` : undefined,
          transition: hovering ? 'transform 90ms linear' : 'transform 600ms cubic-bezier(.16,1,.3,1)',
        }}
      >
        <svg
          viewBox="0 0 120 160"
          width="100%"
          height="100%"
          style={{ overflow: 'visible', filter: 'drop-shadow(0 18px 24px rgba(43,27,20,0.10))' }}
        >
          <defs>
            <linearGradient id="metalStroke" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={T.gold} />
              <stop offset="45%" stopColor="#E7D3AA" />
              <stop offset="55%" stopColor={T.gold} />
              <stop offset="100%" stopColor="#8C6C3B" />
            </linearGradient>
          </defs>
          <ellipse cx="60" cy="42" rx="26" ry="34" fill="none" stroke="url(#metalStroke)" strokeWidth="3.2" />
          <line x1="60" y1="76" x2="60" y2="150" stroke="url(#metalStroke)" strokeWidth="3.2" />
          <line x1="34" y1="98" x2="86" y2="98" stroke="url(#metalStroke)" strokeWidth="3.2" />
        </svg>

        <div
          style={{
            position: 'absolute',
            inset: -20,
            pointerEvents: 'none',
            background: hovering
              ? `radial-gradient(120px circle at ${tilt.mx}% ${tilt.my}%, rgba(255,247,232,0.55), transparent 60%)`
              : 'transparent',
            mixBlendMode: 'soft-light',
            transition: 'background 120ms linear',
          }}
        />
      </div>
    </div>
  );
}
