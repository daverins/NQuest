import React, { useId } from 'react';

interface MimiButterflyProps {
  className?: string;
  withAntennae?: boolean;
  flap?: boolean;
}

export const MimiButterfly: React.FC<MimiButterflyProps> = ({
  className = 'w-7 h-7',
  withAntennae = false,
  flap = true,
}) => {
  const uid = useId().replace(/:/g, '');
  const foreLeftId = `${uid}-fore-l`;
  const foreRightId = `${uid}-fore-r`;
  const hindLeftId = `${uid}-hind-l`;
  const hindRightId = `${uid}-hind-r`;

  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={foreLeftId} x1="4" y1="10" x2="23" y2="25" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF4D8D" />
          <stop offset="55%" stopColor="#FF8A3D" />
          <stop offset="100%" stopColor="#FFD166" />
        </linearGradient>
        <linearGradient id={foreRightId} x1="44" y1="10" x2="25" y2="25" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF4D8D" />
          <stop offset="55%" stopColor="#FF8A3D" />
          <stop offset="100%" stopColor="#FFD166" />
        </linearGradient>
        <linearGradient id={hindLeftId} x1="8" y1="24" x2="22" y2="39" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#06B6D4" />
          <stop offset="55%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#8AC926" />
        </linearGradient>
        <linearGradient id={hindRightId} x1="40" y1="24" x2="26" y2="39" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#06B6D4" />
          <stop offset="55%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#8AC926" />
        </linearGradient>
      </defs>

      <g className={flap ? 'mimi-butterfly-body' : undefined}>
        {/* Pivot at thorax center (24, 24) so left & right wings hinge symmetrically */}
        <g transform="translate(24 24)">
          {/* Left Wings */}
          <g className={flap ? 'mimi-wing-left' : undefined}>
            <path
              d="M-1.5 -2C-8.5 -14 -20 -13 -19 -3.5C-18.2 3.2 -10.5 5 -1.5 2.5Z"
              fill={`url(#${foreLeftId})`}
              stroke="#2E1A5E"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d="M-1.5 2.5C-10 3.5 -15 11 -10.5 15.2C-6.2 18.8 -2 12.2 -1.5 5.2Z"
              fill={`url(#${hindLeftId})`}
              stroke="#2E1A5E"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <circle cx="-12.5" cy="-4.5" r="2.7" fill="#38BDF8" stroke="#FFFDF7" strokeWidth="1" />
            <circle cx="-7" cy="-1.5" r="1.5" fill="#FFFDF7" />
            <circle cx="-9" cy="10" r="2.1" fill="#FFD166" stroke="#FFFDF7" strokeWidth="0.9" />
          </g>

          {/* Right Wings */}
          <g className={flap ? 'mimi-wing-right' : undefined}>
            <path
              d="M1.5 -2C8.5 -14 20 -13 19 -3.5C18.2 3.2 10.5 5 1.5 2.5Z"
              fill={`url(#${foreRightId})`}
              stroke="#2E1A5E"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d="M1.5 2.5C10 3.5 15 11 10.5 15.2C6.2 18.8 2 12.2 1.5 5.2Z"
              fill={`url(#${hindRightId})`}
              stroke="#2E1A5E"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <circle cx="12.5" cy="-4.5" r="2.7" fill="#38BDF8" stroke="#FFFDF7" strokeWidth="1" />
            <circle cx="7" cy="-1.5" r="1.5" fill="#FFFDF7" />
            <circle cx="9" cy="10" r="2.1" fill="#FFD166" stroke="#FFFDF7" strokeWidth="0.9" />
          </g>
        </g>

        {/* Body & Head */}
        <rect x="21.8" y="16" width="4.4" height="19" rx="2.2" fill="#2E1A5E" stroke="#FFFDF7" strokeWidth="0.9" />
        <circle cx="24" cy="16.5" r="3.1" fill="#2E1A5E" stroke="#FFFDF7" strokeWidth="0.9" />

        {withAntennae && (
          <>
            <path
              d="M22.5 14C20.8 9.2 17.5 8 16 9.8"
              stroke="#2E1A5E"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <path
              d="M25.5 14C27.2 9.2 30.5 8 32 9.8"
              stroke="#2E1A5E"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <circle cx="16" cy="9.8" r="1.7" fill="#FFD166" stroke="#2E1A5E" strokeWidth="1.2" />
            <circle cx="32" cy="9.8" r="1.7" fill="#38BDF8" stroke="#2E1A5E" strokeWidth="1.2" />
          </>
        )}

        {/* Friendly Eyes & Smile */}
        <circle cx="22.8" cy="16.2" r="0.95" fill="#FFFFFF" />
        <circle cx="25.2" cy="16.2" r="0.95" fill="#FFFFFF" />
        <path
          d="M22.7 18C23.4 18.7 24.6 18.7 25.3 18"
          stroke="#FFD166"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
};
