import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface FlowerProps {
  className?: string;
  variant?: 'coral' | 'crimson' | 'blush' | 'gold';
}

const GERBERA_PALETTES = {
  coral: { outer: '#E85D75', inner: '#F78DA7', center: '#F6C85F', ring: '#7A2E1D' },
  crimson: { outer: '#B81D3A', inner: '#E03E5C', center: '#F8D47C', ring: '#59121B' },
  blush: { outer: '#F4A6B8', inner: '#FFD0DC', center: '#F5C45E', ring: '#8B3A2B' },
  gold: { outer: '#E89B54', inner: '#F8C47D', center: '#FFF0B8', ring: '#7C3E18' },
};

const TULIP_PALETTES = {
  coral: { back: '#C93B5B', left: '#E65373', right: '#F27993', highlight: '#FFB4C4' },
  crimson: { back: '#7E1128', left: '#A81836', right: '#C92849', highlight: '#F06A84' },
  blush: { back: '#D97B93', left: '#F09BB0', right: '#FFC0CF', highlight: '#FFE5EC' },
  gold: { back: '#C47435', left: '#E09048', right: '#F6B66B', highlight: '#FFE0AE' },
};

export const GerberaBloom: React.FC<FlowerProps> = ({
  className = 'w-14 h-14',
  variant = 'coral',
}) => {
  const palette = GERBERA_PALETTES[variant];
  const outerPetals = Array.from({ length: 16 }, (_, i) => i * 22.5);
  const innerPetals = Array.from({ length: 12 }, (_, i) => i * 30 + 11.25);

  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <g transform="translate(50 50)">
        {outerPetals.map((angle) => (
          <ellipse
            key={`o-${angle}`}
            cx="0"
            cy="-27"
            rx="6.2"
            ry="19"
            fill={palette.outer}
            transform={`rotate(${angle})`}
          />
        ))}
        {innerPetals.map((angle) => (
          <ellipse
            key={`i-${angle}`}
            cx="0"
            cy="-20"
            rx="4.8"
            ry="13.5"
            fill={palette.inner}
            transform={`rotate(${angle})`}
          />
        ))}
        <circle cx="0" cy="0" r="11.5" fill={palette.ring} />
        <circle cx="0" cy="0" r="8.2" fill={palette.center} />
        <circle cx="0" cy="0" r="3.5" fill={palette.ring} opacity="0.45" />
      </g>
    </svg>
  );
};

export const TulipStem: React.FC<FlowerProps> = ({
  className = 'w-14 h-24',
  variant = 'crimson',
}) => {
  const palette = TULIP_PALETTES[variant];

  return (
    <svg viewBox="0 0 80 130" className={className} aria-hidden="true">
      {/* Stem & graceful leaves */}
      <path
        d="M40 52 C40 78, 39 102, 40 128"
        stroke="#3A6B4C"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M39 108 C22 98, 12 78, 18 62 C26 74, 34 90, 39 104 Z"
        fill="#2F593E"
      />
      <path
        d="M41 114 C56 102, 66 86, 62 70 C54 82, 46 96, 41 108 Z"
        fill="#447D59"
      />

      {/* Tulip cup petals */}
      <path
        d="M28 24 C32 8, 48 8, 52 24 C52 44, 46 56, 40 56 C34 56, 28 44, 28 24 Z"
        fill={palette.back}
      />
      <path
        d="M18 22 C18 38, 26 56, 40 56 C36 44, 34 26, 22 14 C20 16, 18 19, 18 22 Z"
        fill={palette.left}
      />
      <path
        d="M62 22 C62 38, 54 56, 40 56 C44 44, 46 26, 58 14 C60 16, 62 19, 62 22 Z"
        fill={palette.right}
      />
      <path
        d="M40 54 C35 42, 37 26, 42 18 C46 26, 45 42, 40 54 Z"
        fill={palette.highlight}
        opacity="0.45"
      />
    </svg>
  );
};

interface BouquetProps {
  side: 'left' | 'right';
  className?: string;
}

export const FloralCornerBouquet: React.FC<BouquetProps> = ({
  side,
  className = '',
}) => {
  const prefersReducedMotion = useReducedMotion();
  const isLeft = side === 'left';

  return (
    <motion.div
      aria-hidden="true"
      animate={
        prefersReducedMotion
          ? undefined
          : {
              rotate: isLeft ? [-1.5, 1.5, -1.5] : [1.5, -1.5, 1.5],
              y: [0, -3, 0],
            }
      }
      transition={{
        duration: 5.5,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      className={`pointer-events-none select-none ${className}`}
    >
      <div className="relative h-32 w-36 drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)]">
        {/* Pine & eucalyptus greenery */}
        <svg viewBox="0 0 150 130" className="absolute inset-0 h-full w-full">
          <path
            d={isLeft ? 'M24 114 C44 88, 72 64, 114 48' : 'M126 114 C106 88, 78 64, 36 48'}
            stroke="#366247"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
          <ellipse
            cx={isLeft ? '54' : '96'}
            cy="78"
            rx="16"
            ry="7"
            transform={isLeft ? 'rotate(-30 54 78)' : 'rotate(30 96 78)'}
            fill="#2E573E"
          />
          <ellipse
            cx={isLeft ? '84' : '66'}
            cy="92"
            rx="14"
            ry="6.5"
            transform={isLeft ? 'rotate(18 84 92)' : 'rotate(-18 66 92)'}
            fill="#437957"
          />
        </svg>

        {/* Tulips */}
        <TulipStem
          variant={isLeft ? 'crimson' : 'blush'}
          className={`absolute top-1 h-24 w-14 ${
            isLeft ? 'left-3 -rotate-12' : 'right-3 rotate-12'
          }`}
        />
        <TulipStem
          variant={isLeft ? 'blush' : 'gold'}
          className={`absolute top-3 h-22 w-12 ${
            isLeft ? 'left-14 rotate-12' : 'right-14 -rotate-12'
          }`}
        />

        {/* Gerberas */}
        <GerberaBloom
          variant={isLeft ? 'coral' : 'crimson'}
          className={`absolute bottom-2 h-16 w-16 ${
            isLeft ? 'left-6' : 'right-6'
          }`}
        />
        <GerberaBloom
          variant="gold"
          className={`absolute bottom-5 h-11 w-11 ${
            isLeft ? 'left-20' : 'right-20'
          }`}
        />
      </div>
    </motion.div>
  );
};
