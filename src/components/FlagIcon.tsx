import React from 'react';

export type CountryCode = 'US' | 'BD' | 'GB' | 'IN' | 'CA' | 'AE' | 'SA' | 'MY' | 'SG' | 'DE';

interface FlagIconProps {
  code: CountryCode;
  className?: string;
}

export const FlagIcon: React.FC<FlagIconProps> = ({ code, className = 'w-[20px] h-[14px]' }) => {
  switch (code) {
    case 'US':
      return (
        <svg viewBox="0 0 24 17" className={`${className} rounded-[2px] shrink-0`} aria-hidden="true">
          <rect width="24" height="17" fill="#B22234" />
          <rect y="2" width="24" height="1.5" fill="#FFFFFF" />
          <rect y="5" width="24" height="1.5" fill="#FFFFFF" />
          <rect y="8" width="24" height="1.5" fill="#FFFFFF" />
          <rect y="11" width="24" height="1.5" fill="#FFFFFF" />
          <rect y="14" width="24" height="1.5" fill="#FFFFFF" />
          <rect width="10.5" height="9.5" fill="#3C3B6E" />
          <circle cx="2.3" cy="2.2" r="0.6" fill="#FFFFFF" />
          <circle cx="5.2" cy="2.2" r="0.6" fill="#FFFFFF" />
          <circle cx="8.1" cy="2.2" r="0.6" fill="#FFFFFF" />
          <circle cx="3.8" cy="4.6" r="0.6" fill="#FFFFFF" />
          <circle cx="6.7" cy="4.6" r="0.6" fill="#FFFFFF" />
          <circle cx="2.3" cy="7.1" r="0.6" fill="#FFFFFF" />
          <circle cx="5.2" cy="7.1" r="0.6" fill="#FFFFFF" />
          <circle cx="8.1" cy="7.1" r="0.6" fill="#FFFFFF" />
        </svg>
      );
    case 'BD':
      return (
        <svg viewBox="0 0 24 17" className={`${className} rounded-[2px] shrink-0`} aria-hidden="true">
          <rect width="24" height="17" fill="#006A4E" />
          <circle cx="10.8" cy="8.5" r="4.5" fill="#F42A41" />
        </svg>
      );
    case 'GB':
      return (
        <svg viewBox="0 0 24 17" className={`${className} rounded-[2px] shrink-0`} aria-hidden="true">
          <rect width="24" height="17" fill="#012169" />
          <path d="M0 0L24 17M24 0L0 17" stroke="#FFFFFF" strokeWidth="3" />
          <path d="M0 0L24 17M24 0L0 17" stroke="#C8102E" strokeWidth="1.5" />
          <path d="M12 0V17M0 8.5H24" stroke="#FFFFFF" strokeWidth="4.5" />
          <path d="M12 0V17M0 8.5H24" stroke="#C8102E" strokeWidth="2.5" />
        </svg>
      );
    case 'IN':
      return (
        <svg viewBox="0 0 24 17" className={`${className} rounded-[2px] shrink-0`} aria-hidden="true">
          <rect width="24" height="5.7" fill="#FF9933" />
          <rect y="5.7" width="24" height="5.6" fill="#FFFFFF" />
          <rect y="11.3" width="24" height="5.7" fill="#138808" />
          <circle cx="12" cy="8.5" r="2.1" fill="none" stroke="#000080" strokeWidth="0.9" />
          <circle cx="12" cy="8.5" r="0.6" fill="#000080" />
        </svg>
      );
    case 'CA':
      return (
        <svg viewBox="0 0 24 17" className={`${className} rounded-[2px] shrink-0`} aria-hidden="true">
          <rect width="24" height="17" fill="#FFFFFF" />
          <rect width="6" height="17" fill="#FF0000" />
          <rect x="18" width="6" height="17" fill="#FF0000" />
          <path d="M12 3.5L13.2 6.8L15.8 6.2L14.5 9L16.2 10.6L13.5 11.2L13.2 13.8H10.8L10.5 11.2L7.8 10.6L9.5 9L8.2 6.2L10.8 6.8Z" fill="#FF0000" />
        </svg>
      );
    case 'AE':
      return (
        <svg viewBox="0 0 24 17" className={`${className} rounded-[2px] shrink-0`} aria-hidden="true">
          <rect x="6" width="18" height="5.7" fill="#00732F" />
          <rect x="6" y="5.7" width="18" height="5.6" fill="#FFFFFF" />
          <rect x="6" y="11.3" width="18" height="5.7" fill="#000000" />
          <rect width="6.5" height="17" fill="#FF0000" />
        </svg>
      );
    case 'SA':
      return (
        <svg viewBox="0 0 24 17" className={`${className} rounded-[2px] shrink-0`} aria-hidden="true">
          <rect width="24" height="17" fill="#006C35" />
          <rect x="5" y="11.5" width="14" height="1.4" rx="0.7" fill="#FFFFFF" />
          <path d="M6.5 6.5H17.5M8 8.5H16" stroke="#FFFFFF" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
    case 'MY':
      return (
        <svg viewBox="0 0 24 17" className={`${className} rounded-[2px] shrink-0`} aria-hidden="true">
          <rect width="24" height="17" fill="#CC0001" />
          <rect y="2.4" width="24" height="1.8" fill="#FFFFFF" />
          <rect y="6" width="24" height="1.8" fill="#FFFFFF" />
          <rect y="9.6" width="24" height="1.8" fill="#FFFFFF" />
          <rect y="13.2" width="24" height="1.8" fill="#FFFFFF" />
          <rect width="12" height="9.5" fill="#010066" />
          <circle cx="5.2" cy="4.8" r="2.6" fill="#FFCC00" />
          <circle cx="6.2" cy="4.8" r="2.1" fill="#010066" />
          <circle cx="8.6" cy="4.8" r="1.1" fill="#FFCC00" />
        </svg>
      );
    case 'SG':
      return (
        <svg viewBox="0 0 24 17" className={`${className} rounded-[2px] shrink-0`} aria-hidden="true">
          <rect width="24" height="8.5" fill="#EF3340" />
          <rect y="8.5" width="24" height="8.5" fill="#FFFFFF" />
          <circle cx="5.4" cy="4.3" r="2.4" fill="#FFFFFF" />
          <circle cx="6.4" cy="4.3" r="2.0" fill="#EF3340" />
        </svg>
      );
    case 'DE':
      return (
        <svg viewBox="0 0 24 17" className={`${className} rounded-[2px] shrink-0`} aria-hidden="true">
          <rect width="24" height="5.7" fill="#000000" />
          <rect y="5.7" width="24" height="5.6" fill="#DD0000" />
          <rect y="11.3" width="24" height="5.7" fill="#FFCE00" />
        </svg>
      );
  }
};
