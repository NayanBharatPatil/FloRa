import React, { useState } from 'react';
import { getTech } from '../data/techCatalog';

function TechGlyph({ id }) {
  switch (id) {
    case 'java':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="tech-glyph">
          <path d="M14 9c1.5 2-1.5 3.2 0 5M19 7c1.6 2.2-1.6 3.5 0 5.6M23.5 9.5c1.2 1.6-1.2 2.5 0 4" stroke="white" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M10 17h15v5.5a6.5 6.5 0 0 1-6.5 6.5h-2A6.5 6.5 0 0 1 10 22.5V17Z" fill="white" fillOpacity="0.95" />
          <path d="M25 18.5h2.2a2.8 2.8 0 0 1 0 5.6H25" stroke="white" strokeWidth="2.1" strokeLinecap="round" />
          <path d="M8.5 30.5c5.5 2 13.5 2 19 0" stroke="white" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'python':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="tech-glyph">
          <path d="M18 6c-4.5 0-5.2 2-5.2 4.2v3h5.4v1.4H10.5C8 14.6 6 16.5 6 19.8s1.7 5.2 4.4 5.2h2.4v-3.2c0-2.4 2-4.2 4.4-4.2h5.2c1.8 0 3.2-1.4 3.2-3.2V10.2C25.6 7.8 23.2 6 18 6Z" fill="white" fillOpacity="0.96" />
          <path d="M18 30c4.5 0 5.2-2 5.2-4.2v-3h-5.4v-1.4h7.7c2.5 0 4.5-1.9 4.5-5.2s-1.7-5.2-4.4-5.2h-2.4v3.2c0 2.4-2 4.2-4.4 4.2h-5.2c-1.8 0-3.2 1.4-3.2 3.2v4.2C10.4 28.2 12.8 30 18 30Z" fill="#fde047" />
          <circle cx="15.2" cy="9.8" r="1.2" fill="#1d4ed8" />
          <circle cx="20.8" cy="26.2" r="1.2" fill="#1e3a8a" />
        </svg>
      );
    case 'sql':
    case 'postgresql':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="tech-glyph">
          <ellipse cx="18" cy="10" rx="10" ry="4" fill="white" fillOpacity="0.96" />
          <path d="M8 10v6c0 2.2 4.5 4 10 4s10-1.8 10-4v-6" stroke="white" strokeWidth="2.1" fill="white" fillOpacity="0.22" />
          <path d="M8 16v6c0 2.2 4.5 4 10 4s10-1.8 10-4v-6" stroke="white" strokeWidth="2.1" fill="white" fillOpacity="0.18" />
          <path d="M8 22v4c0 2.2 4.5 4 10 4s10-1.8 10-4v-4" stroke="white" strokeWidth="2.1" fill="white" fillOpacity="0.28" />
          <text x="18" y="21.5" textAnchor="middle" fill="#0e7490" fontSize="7" fontWeight="800" fontFamily="system-ui, sans-serif">
            {id === 'postgresql' ? 'PG' : 'SQL'}
          </text>
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="tech-glyph">
          <circle cx="18" cy="18" r="2.8" fill="white" />
          <ellipse cx="18" cy="18" rx="12" ry="4.8" stroke="white" strokeWidth="1.9" />
          <ellipse cx="18" cy="18" rx="12" ry="4.8" stroke="white" strokeWidth="1.9" transform="rotate(60 18 18)" />
          <ellipse cx="18" cy="18" rx="12" ry="4.8" stroke="white" strokeWidth="1.9" transform="rotate(120 18 18)" />
        </svg>
      );
    case 'nodejs':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="tech-glyph">
          <path d="M18 5.5 29 11.8v12.4L18 30.5 7 24.2V11.8L18 5.5Z" fill="white" fillOpacity="0.2" stroke="white" strokeWidth="2.2" strokeLinejoin="round" />
          <text x="18" y="21" textAnchor="middle" fill="white" fontSize="9.5" fontWeight="800" fontFamily="system-ui, sans-serif">JS</text>
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="tech-glyph">
          <rect x="6" y="6" width="24" height="24" rx="5" fill="white" fillOpacity="0.2" stroke="white" strokeWidth="1.8" />
          <text x="20" y="25" textAnchor="middle" fill="#1e293b" fontSize="13.5" fontWeight="900" fontFamily="system-ui, sans-serif">JS</text>
        </svg>
      );
    case 'typescript':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="tech-glyph">
          <rect x="6" y="6" width="24" height="24" rx="5" fill="white" fillOpacity="0.2" stroke="white" strokeWidth="1.8" />
          <text x="19" y="24.5" textAnchor="middle" fill="white" fontSize="13" fontWeight="900" fontFamily="system-ui, sans-serif">TS</text>
        </svg>
      );
    case 'springboot':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="tech-glyph">
          <path d="M27.5 9.5C20 8 11.5 11.5 9.5 20.5c-.6 2.8.2 5.1 1.6 6.7 2.4-6.4 7.7-11.2 13.7-13.2-4.2 3.3-7.6 8.3-9.2 14.3 4.8 1.2 9.9-1.2 12-6.2 1.8-4.4 1.5-8.9-.1-12.6Z" fill="white" fillOpacity="0.96" />
          <circle cx="24" cy="14" r="1.4" fill="#4d7c0f" />
        </svg>
      );
    case 'mongodb':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="tech-glyph">
          <path d="M18 5.5c4.5 5 6.8 9.8 6.8 14.2 0 4.6-2.8 8.2-6.8 10.8-4-2.6-6.8-6.2-6.8-10.8C11.2 15.3 13.5 10.5 18 5.5Z" fill="white" fillOpacity="0.96" />
          <path d="M18 11v18" stroke="#047857" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'redis':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="tech-glyph">
          <path d="M18 8 29 13 18 18 7 13 18 8Z" fill="white" fillOpacity="0.96" />
          <path d="M7 18.2 18 23.2l11-5" stroke="white" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M7 23.4 18 28.4l11-5" stroke="white" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.82" />
        </svg>
      );
    case 'htmlcss':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="tech-glyph">
          <path d="M13 12 7 18l6 6M23 12l6 6-6 6M19.8 9.5l-3.6 17" stroke="white" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'api':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="tech-glyph">
          <circle cx="9.5" cy="18" r="3" fill="white" />
          <circle cx="26.5" cy="10.5" r="3" fill="white" />
          <circle cx="26.5" cy="25.5" r="3" fill="white" />
          <path d="M12.5 16.5 23.5 12M12.5 19.5 23.5 24" stroke="white" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'docker':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="tech-glyph">
          <rect x="9" y="14" width="4.2" height="3.8" rx="0.6" fill="white" />
          <rect x="14.2" y="14" width="4.2" height="3.8" rx="0.6" fill="white" />
          <rect x="19.4" y="14" width="4.2" height="3.8" rx="0.6" fill="white" />
          <rect x="14.2" y="9.2" width="4.2" height="3.8" rx="0.6" fill="white" />
          <rect x="19.4" y="9.2" width="4.2" height="3.8" rx="0.6" fill="white" />
          <path d="M6.5 19.5h20.5c1.5 0 2.6-.7 3.2-1.8-.4 5.8-4.5 9.8-12 9.8-6.8 0-11.2-3.4-11.7-8Z" fill="white" fillOpacity="0.96" />
        </svg>
      );
    case 'git':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="tech-glyph">
          <rect x="9" y="9" width="18" height="18" rx="4" transform="rotate(45 18 18)" stroke="white" strokeWidth="2" fill="white" fillOpacity="0.16" />
          <circle cx="15" cy="14" r="2" fill="white" />
          <circle cx="21" cy="20" r="2" fill="white" />
          <circle cx="15" cy="23" r="2" fill="white" />
          <path d="M15 16v5M16.5 15.5l3 3" stroke="white" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'cloud':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="tech-glyph">
          <path d="M11 25h14.2a4.8 4.8 0 0 0 .8-9.5A7.2 7.2 0 0 0 12 13.6a5.4 5.4 0 0 0-1 11.4Z" fill="white" fillOpacity="0.96" />
        </svg>
      );
    case 'cpp':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="tech-glyph">
          <path d="M18 5.5 29 11.8v12.4L18 30.5 7 24.2V11.8L18 5.5Z" fill="white" fillOpacity="0.18" stroke="white" strokeWidth="2" strokeLinejoin="round" />
          <text x="18" y="21.5" textAnchor="middle" fill="white" fontSize="10.5" fontWeight="900" fontFamily="system-ui, sans-serif">C++</text>
        </svg>
      );
    case 'ai':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="tech-glyph">
          <path d="M18 6.5 21 15l8.5 3-8.5 3-3 8.5-3-8.5-8.5-3 8.5-3 3-8.5Z" fill="white" fillOpacity="0.96" />
          <circle cx="27.5" cy="9" r="1.8" fill="#fef08a" />
          <circle cx="8.5" cy="26.5" r="1.5" fill="#fef08a" />
        </svg>
      );
    case 'firebase':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="tech-glyph">
          <path d="M10.5 25 14 7.5l4.2 8.2L22.5 11l3 14L18 29.5 10.5 25Z" fill="white" fillOpacity="0.95" stroke="white" strokeWidth="1.2" strokeLinejoin="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 36 36" fill="none" className="tech-glyph">
          <path d="M18 6 29 12v12l-11 6-11-6V12l11-6Z" fill="white" fillOpacity="0.2" stroke="white" strokeWidth="2" strokeLinejoin="round" />
          <path d="M7 12l11 6 11-6M18 18v12" stroke="white" strokeWidth="2" strokeLinejoin="round" />
        </svg>
      );
  }
}

export default function TechLogo3D({ techId, size = 'md', interactive = true, className = '' }) {
  const tech = getTech(techId);
  const [tilt, setTilt] = useState({ rx: -8, ry: 10, gx: 30, gy: 20 });

  const handleMouseMove = (e) => {
    if (!interactive) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 26,
      ry: (px - 0.5) * 28,
      gx: px * 100,
      gy: py * 100
    });
  };

  const handleMouseLeave = () => {
    if (!interactive) return;
    setTilt({ rx: -8, ry: 10, gx: 30, gy: 20 });
  };

  const dimensions = {
    sm: { box: 36, depth: 5, radius: 10 },
    md: { box: 48, depth: 7, radius: 13 },
    lg: { box: 62, depth: 9, radius: 16 }
  }[size] || { box: 48, depth: 7, radius: 13 };

  return (
    <div
      className={`logo3d-wrap ${interactive ? 'is-interactive' : ''} ${className}`}
      style={{
        width: dimensions.box,
        height: dimensions.box + dimensions.depth,
        '--logo-glow': tech.glow,
        '--logo-top': tech.topColor,
        '--logo-bottom': tech.bottomColor,
        '--logo-side': tech.sideColor,
        '--logo-radius': `${dimensions.radius}px`,
        '--logo-depth': `${dimensions.depth}px`
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className="logo3d-cube"
        style={{
          transform: `perspective(260px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
        }}
      >
        {/* Extruded 3D bottom ledge */}
        <div className="logo3d-base" />
        {/* Glossy front face */}
        <div className="logo3d-face">
          <div
            className="logo3d-glare"
            style={{
              background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0.12) 32%, transparent 65%)`
            }}
          />
          <TechGlyph id={tech.id} />
        </div>
      </div>
      <div className="logo3d-shadow" />
    </div>
  );
}
