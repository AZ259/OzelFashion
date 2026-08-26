'use client';

import React, { useEffect, useState } from 'react';

export default function Preloader() {
  const [isVisible, setIsVisible] = useState(true);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setIsFading(true), 1600);
    const hideTimer = setTimeout(() => setIsVisible(false), 2200);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div className={`preloader ${isFading ? 'preloader-fade' : ''}`}>
      <div className="preloader-logo-wrap">
        <svg viewBox="0 0 200 200" className="preloader-logo-symbol" aria-hidden="true">
          <path d="M 85,178.6 A 80,80 0 1 1 115,178.6" fill="none" stroke="currentColor" strokeWidth="12.5" strokeLinecap="square" />
          <path d="M 60,72 V 60 H 138 L 60,138 H 88" fill="none" stroke="currentColor" strokeWidth="12.5" strokeLinecap="square" strokeLinejoin="miter" />
          <path d="M 100,98 V 180" fill="none" stroke="currentColor" strokeWidth="12.5" strokeLinecap="square" />
          <path d="M 112,138 H 132 A 10,10 0 0 0 142,128 V 110" fill="none" stroke="currentColor" strokeWidth="12.5" strokeLinecap="square" />
        </svg>
        <span className="preloader-logo-text">OZÉL</span>
      </div>
    </div>
  );
}
