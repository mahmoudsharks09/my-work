import React, { useEffect, useRef, useState } from 'react';
import { T } from '../styles';

export function CustomCursor() {
  const ringRef = useRef(null);
  const [enabled, setEnabled] = useState(false);
  const [big, setBig] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    setEnabled(mq.matches);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let raf = null;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;

    const move = (event) => {
      x = event.clientX;
      y = event.clientY;

      if (!raf) {
        raf = requestAnimationFrame(() => {
          if (ringRef.current) {
            ringRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${big ? 1.9 : 1})`;
          }
          raf = null;
        });
      }
    };

    const onEnter = (event) => {
      if (event.target.closest && event.target.closest('[data-cursor-big]')) setBig(true);
    };

    const onLeave = (event) => {
      if (event.target.closest && event.target.closest('[data-cursor-big]')) setBig(false);
    };

    window.addEventListener('mousemove', move);
    document.addEventListener('mouseover', onEnter);
    document.addEventListener('mouseout', onLeave);

    return () => {
      window.removeEventListener('mousemove', move);
      document.removeEventListener('mouseover', onEnter);
      document.removeEventListener('mouseout', onLeave);
    };
  }, [enabled, big]);

  if (!enabled) return null;

  return (
    <div
      ref={ringRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: big ? 14 : 8,
        height: big ? 14 : 8,
        borderRadius: '50%',
        border: `1px solid ${T.gold}`,
        background: big ? 'rgba(176,138,74,0.12)' : 'transparent',
        pointerEvents: 'none',
        zIndex: 9999,
        transition: 'width 260ms cubic-bezier(.16,1,.3,1), height 260ms cubic-bezier(.16,1,.3,1), background 260ms',
        mixBlendMode: 'multiply',
      }}
    />
  );
}
