import React from 'react';

interface Cn6LogoProps {
  className?: string;
}

export const Cn6Logo: React.FC<Cn6LogoProps> = ({ className = 'w-[92px] h-[50px]' }) => {
  return (
    <svg
      viewBox="0 0 132 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="CN6"
      role="img"
    >
      {/* Stylized slanted C */}
      <path
        d="M39.5 23.5C36.8 18.8 31.8 16.5 26.2 17.6C16.8 19.5 10.6 31.2 10.8 43.2C11 52.8 17.2 58.6 25.8 57.8C32.1 57.2 37.3 53.3 40.2 47.6"
        stroke="#DCE3EA"
        strokeWidth="8.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Stylized N transitioning into upward growth arrow */}
      <path
        d="M41.5 55.2L51.4 20.8C52 18.7 55 18.8 55.5 20.9L61.2 49.6C61.7 51.9 64.9 52.1 65.7 49.9L76.6 18.6"
        stroke="#DCE3EA"
        strokeWidth="7.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Upward arrowhead at the apex of the N */}
      <path
        d="M66.2 21.6L78.4 12.8L83.4 26.8"
        stroke="#DCE3EA"
        strokeWidth="6.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Stylized bold 6 */}
      <path
        d="M111.8 18.8C101.2 17.4 90.4 25.6 88.4 39.2C86.6 51.4 93.2 58.2 102.6 58.2C111.4 58.2 117.8 51.8 117.6 43.4C117.4 35.6 111.2 30.8 103.2 31.2C96.4 31.5 91.4 35.8 89.2 41.6"
        stroke="#DCE3EA"
        strokeWidth="8.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
