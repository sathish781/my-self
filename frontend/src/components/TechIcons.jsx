import React from 'react';

export const TechLogo = ({ id, size = 26 }) => {
  switch (id) {
    case 'html':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M5 3h22l-2 22.5L16 29l-9-3.5L5 3z" fill="#E34F26" fillOpacity="0.18" stroke="#E34F26" strokeWidth="1.8" />
          <path d="M10 10h12l-.5 4H14l.3 3.5h6.9L20.5 23l-4.5 1.3-4.5-1.3-.3-3" stroke="#FF6B4A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'css':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M5 3h22l-2 22.5L16 29l-9-3.5L5 3z" fill="#1572B6" fillOpacity="0.18" stroke="#38BDF8" strokeWidth="1.8" />
          <path d="M10 10h12l-1 4.5h-8l.4 3.5h7.2l-.7 5-3.9 1.2-3.9-1.2-.2-2" stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'javascript':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="26" height="26" rx="6" fill="#F7DF1E" fillOpacity="0.16" stroke="#F7DF1E" strokeWidth="1.8" />
          <path d="M14 13v9.5c0 1.8-1 2.7-2.6 2.7-1.1 0-1.9-.5-2.4-1.3M19 22.8c.7 1 1.8 1.5 3.1 1.5 1.7 0 2.9-.8 2.9-2.2 0-1.3-.9-1.9-2.7-2.5-1.7-.6-2.8-1.2-2.8-2.7 0-1.4 1.2-2.3 2.8-2.3 1.2 0 2.1.4 2.7 1.2" stroke="#F7DF1E" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'react':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="2.6" fill="#61DAFB" />
          <ellipse cx="16" cy="16" rx="12" ry="4.8" stroke="#61DAFB" strokeWidth="1.6" />
          <ellipse cx="16" cy="16" rx="12" ry="4.8" transform="rotate(60 16 16)" stroke="#61DAFB" strokeWidth="1.6" />
          <ellipse cx="16" cy="16" rx="12" ry="4.8" transform="rotate(120 16 16)" stroke="#61DAFB" strokeWidth="1.6" />
        </svg>
      );
    case 'nodejs':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M16 3L27 9.3v13.4L16 29 5 22.7V9.3L16 3z" fill="#339933" fillOpacity="0.16" stroke="#4ADE80" strokeWidth="1.8" />
          <path d="M12.5 20V12l7 8v-8" stroke="#4ADE80" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'express':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="3" y="5" width="26" height="22" rx="6" fill="#FFFFFF" fillOpacity="0.06" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.7" />
          <path d="M9 12h6M9 16h5M9 20h6M18 12l6 8M24 12l-6 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'python':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M16 4c-5 0-4.7 2.2-4.7 2.2V9h4.8v1.2H9.3S5 9.7 5 15s3.8 5.1 3.8 5.1h2.2v-2.5s-.1-3.8 3.7-3.8h5.6s3.2.1 3.2-3.1V6.8S24 4 16 4z" fill="#3776AB" fillOpacity="0.22" stroke="#60A5FA" strokeWidth="1.6" />
          <path d="M16 28c5 0 4.7-2.2 4.7-2.2V23h-4.8v-1.2h6.8s4.3.5 4.3-4.8-3.8-5.1-3.8-5.1H21v2.5s.1 3.8-3.7 3.8h-5.6s-3.2-.1-3.2 3.1v3.9S8 28 16 28z" fill="#FFD43B" fillOpacity="0.2" stroke="#FACC15" strokeWidth="1.6" />
        </svg>
      );
    case 'java':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M10 15h11v4.5a5.5 5.5 0 0 1-11 0V15z" fill="#FF263F" fillOpacity="0.18" stroke="#FF5E73" strokeWidth="1.8" />
          <path d="M21 16h2a2 2 0 0 1 0 4h-2" stroke="#FF5E73" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M8 26.5h15M13 11c0-2 2-2.5 2-4.5M17.5 11c0-2 2-2.5 2-4.5" stroke="#FF5E73" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case 'mongodb':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M16 3.5C16 3.5 22.5 10 22.5 17.5a6.5 6.5 0 0 1-13 0C9.5 10 16 3.5 16 3.5z" fill="#47A248" fillOpacity="0.2" stroke="#4ADE80" strokeWidth="1.8" />
          <path d="M16 11v17" stroke="#4ADE80" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'mysql':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <ellipse cx="16" cy="8.5" rx="9.5" ry="3.5" fill="#00758F" fillOpacity="0.22" stroke="#38BDF8" strokeWidth="1.7" />
          <path d="M6.5 8.5v15c0 1.9 4.2 3.5 9.5 3.5s9.5-1.6 9.5-3.5v-15" stroke="#38BDF8" strokeWidth="1.7" />
          <path d="M6.5 16c0 1.9 4.2 3.5 9.5 3.5s9.5-1.6 9.5-3.5" stroke="#38BDF8" strokeWidth="1.5" strokeOpacity="0.7" />
        </svg>
      );
    case 'git':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="16" y="3" width="18.3" height="18.3" rx="3.5" transform="rotate(45 16 3)" fill="#F05032" fillOpacity="0.18" stroke="#F97316" strokeWidth="1.7" />
          <circle cx="16" cy="12" r="2" fill="#F97316" />
          <circle cx="16" cy="20" r="2" fill="#F97316" />
          <circle cx="20.5" cy="16" r="2" fill="#F97316" />
          <path d="M16 14v4M17.2 13.2l2 2" stroke="#F97316" strokeWidth="1.7" />
        </svg>
      );
    case 'github':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M16 4a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.5-1.4-1.3-1.8-1.3-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.4 11.4 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 16 4z"
            fill="currentColor"
            fillOpacity="0.16"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      );
    default:
      return null;
  }
};
