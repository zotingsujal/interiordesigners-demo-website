import React from 'react';

interface StudioLogoProps {
  className?: string;
}

export const StudioLogo: React.FC<StudioLogoProps> = ({ className = 'w-full h-full' }) => {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Aura Studio Interiors Monogram"
    >
      <rect width="64" height="64" rx="32" fill="#fbf8f3" />
      <circle cx="32" cy="32" r="28" stroke="#b68a35" strokeWidth="1.5" strokeOpacity="0.55" />
      <path
        d="M21 44L32 18L43 44"
        stroke="#1c1917"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M25.5 34.5H38.5"
        stroke="#b68a35"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M17 44H47"
        stroke="#1c1917"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeOpacity="0.35"
      />
    </svg>
  );
};
