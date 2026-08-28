import React from 'react';

export const FallbackCanvas: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`relative w-full h-full flex items-center justify-center overflow-hidden ${className}`}>
      <div className="absolute inset-0 bg-radial-gradient from-accent/5 via-transparent to-transparent opacity-60 pointer-events-none" />
      <svg className="w-full h-full max-w-lg opacity-40 animate-pulse-slow" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00f0a8" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#00d2ff" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        
        {/* Concentric computational rings */}
        <circle cx="200" cy="200" r="140" stroke="#00f0a8" strokeWidth="1" strokeDasharray="4 6" opacity="0.3" />
        <circle cx="200" cy="200" r="95" stroke="#00d2ff" strokeWidth="1" strokeDasharray="2 4" opacity="0.4" />
        <circle cx="200" cy="200" r="50" stroke="#00f0a8" strokeWidth="1.5" opacity="0.6" />

        {/* Central Core */}
        <circle cx="200" cy="200" r="16" fill="url(#grad1)" />
        <circle cx="200" cy="200" r="28" stroke="#00f0a8" strokeWidth="1" opacity="0.8" />

        {/* Nodes & Connections */}
        <line x1="200" y1="200" x2="110" y2="130" stroke="#00f0a8" strokeWidth="1" opacity="0.5" />
        <line x1="200" y1="200" x2="290" y2="120" stroke="#00d2ff" strokeWidth="1" opacity="0.5" />
        <line x1="200" y1="200" x2="120" y2="280" stroke="#00f0a8" strokeWidth="1" opacity="0.5" />
        <line x1="200" y1="200" x2="280" y2="270" stroke="#00d2ff" strokeWidth="1" opacity="0.5" />
        <line x1="110" y1="130" x2="290" y2="120" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
        <line x1="120" y1="280" x2="280" y2="270" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />

        <circle cx="110" cy="130" r="6" fill="#00f0a8" />
        <circle cx="290" cy="120" r="6" fill="#00d2ff" />
        <circle cx="120" cy="280" r="6" fill="#00f0a8" />
        <circle cx="280" cy="270" r="6" fill="#00d2ff" />
        
        {/* Peripheral data points */}
        <circle cx="200" cy="60" r="4" fill="#00f0a8" opacity="0.7" />
        <circle cx="200" cy="340" r="4" fill="#00d2ff" opacity="0.7" />
        <circle cx="60" cy="200" r="4" fill="#00d2ff" opacity="0.7" />
        <circle cx="340" cy="200" r="4" fill="#00f0a8" opacity="0.7" />
      </svg>
    </div>
  );
};
