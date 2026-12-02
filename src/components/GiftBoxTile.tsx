import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Check, Crown, Heart, Lock, Sparkles } from 'lucide-react';

interface GiftBoxTileProps {
  day: number;
  title: string;
  isUnlocked: boolean;
  isOpened: boolean;
  isCurrentHighlight: boolean;
  isShaking: boolean;
  isFinale?: boolean;
  onSelect: (day: number) => void;
}

export const GiftBoxTile: React.FC<GiftBoxTileProps> = ({
  day,
  title,
  isUnlocked,
  isOpened,
  isCurrentHighlight,
  isShaking,
  isFinale = false,
  onSelect,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const isDay24 = day === 24;
  const isDay31 = day === 31;
  const isDay1Callout = day === 1 && isUnlocked && !isOpened;

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 12, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.4,
        delay: prefersReducedMotion ? 0 : Math.min(day * 0.018, 0.55),
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`relative flex flex-col items-center ${isFinale ? 'w-full' : ''}`}
    >
      {/* Speech callout for Day 1 before it is opened */}
      {isDay1Callout && (
        <motion.div
          animate={prefersReducedMotion ? undefined : { y: [0, -3, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -top-9 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-lg bg-[#FFE8C8] px-2.5 py-1 text-[11px] font-semibold text-[#5C121D] shadow-lg"
          aria-hidden="true"
        >
          ¡Comienza aquí! ♡
          <span className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 bg-[#FFE8C8]" />
        </motion.div>
      )}

      {/* Golden crown above Day 31 (grand finale) */}
      {isDay31 && (
        <motion.div
          animate={prefersReducedMotion ? undefined : { y: [0, -2.5, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -top-5 left-1/2 z-20 -translate-x-1/2 text-[#FFD57A] drop-shadow-[0_2px_10px_rgba(255,208,100,0.75)]"
          aria-hidden="true"
        >
          <Crown className="h-5 w-5 fill-[#FFD57A]" />
        </motion.div>
      )}

      {/* Subtle star accent above Day 24 (Christmas Eve) */}
      {isDay24 && (
        <div
          className="pointer-events-none absolute -top-4 right-1 z-20 text-[#FFD57A] drop-shadow-[0_2px_8px_rgba(255,208,100,0.65)]"
          aria-hidden="true"
        >
          <Sparkles className="h-4 w-4" />
        </div>
      )}

      <motion.button
        type="button"
        onClick={() => onSelect(day)}
        aria-label={
          isUnlocked
            ? `Día ${day}: ${title}. ${isOpened ? 'Carta abierta, tocar para leer' : 'Carta desbloqueada, tocar para abrir'}`
            : `Día ${day}: Bloqueado hasta el ${day} de diciembre`
        }
        animate={
          isShaking
            ? { x: [0, -6, 6, -4, 4, 0] }
            : isCurrentHighlight && !prefersReducedMotion
              ? { scale: [1, 1.03, 1] }
              : { x: 0 }
        }
        whileHover={
          isUnlocked ? { y: -5, scale: 1.04 } : { y: -1, scale: 1.01 }
        }
        whileTap={{ scale: 0.96 }}
        transition={
          isCurrentHighlight && !isShaking
            ? { duration: 2.4, repeat: Infinity, ease: 'easeInOut' }
            : { duration: 0.22, ease: [0.16, 1, 0.3, 1] }
        }
        className={`group relative flex w-full flex-col items-center justify-center rounded-xl pt-3 pb-2.5 transition-shadow duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD57A] ${
          isFinale ? 'h-[96px] sm:h-[104px]' : 'h-[96px] sm:h-[104px]'
        } ${
          isCurrentHighlight
            ? 'glass-gift-day1 ring-2 ring-[#FFD27D]/95'
            : (isDay31 || isDay24) && isUnlocked
              ? 'glass-gift-day1 ring-2 ring-[#FFD27D]/80'
              : isUnlocked
                ? 'glass-gift-unlocked ring-1 ring-[#FFF3E6]/70 hover:ring-[#FFD27D]/85'
                : 'glass-gift-locked opacity-85 ring-1 ring-[#F5D6CE]/25 hover:opacity-95'
        }`}
      >
        {/* Top satin crimson ribbon bow */}
        <svg
          aria-hidden="true"
          viewBox="0 0 80 28"
          className="pointer-events-none absolute -top-3.5 left-1/2 h-7 w-16 -translate-x-1/2 drop-shadow-[0_3px_5px_rgba(0,0,0,0.45)] transition-transform duration-200 group-hover:-translate-y-0.5"
        >
          <path
            d="M39 16 C28 2, 8 4, 12 16 C15 24, 30 22, 39 17 Z"
            fill={isUnlocked ? '#A3162D' : '#7E1A2B'}
            stroke="#590B18"
            strokeWidth="1"
          />
          <path
            d="M41 16 C52 2, 72 4, 68 16 C65 24, 50 22, 41 17 Z"
            fill={isUnlocked ? '#B81D36' : '#8A1F31'}
            stroke="#590B18"
            strokeWidth="1"
          />
          <path d="M36 18 L24 27 L31 24 L37 19 Z" fill="#780F20" />
          <path d="M44 18 L56 27 L49 24 L43 19 Z" fill="#780F20" />
          <rect
            x="35.5"
            y="11"
            width="9"
            height="9"
            rx="3"
            fill={isUnlocked ? '#D12642' : '#962235'}
            stroke="#590B18"
            strokeWidth="1"
          />
        </svg>

        {/* Subtle lid crease */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-2.5 h-[1px] bg-[#6E1C2A]/15"
        />

        {/* Day number */}
        <div className="flex items-center gap-2">
          <span
            className={`font-cursive text-[34px] font-bold leading-none tabular-nums sm:text-[38px] ${
              isUnlocked ? 'text-[#4C0D17]' : 'text-[#4A1C24]/80'
            }`}
          >
            {day}
          </span>
          {isFinale && (
            <span
              className={`font-cursive text-xl font-semibold ${
                isUnlocked ? 'text-[#6A1624]' : 'text-[#4A1C24]/75'
              }`}
            >
              de diciembre
            </span>
          )}
        </div>

        {/* Bottom status indicator */}
        <div className="mt-1 flex items-center gap-1">
          {isUnlocked ? (
            isOpened ? (
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#7B1E2E]">
                <Check className="h-3 w-3 stroke-[2.5]" />
                <span>Leída</span>
              </span>
            ) : (
              <Heart className="h-3.5 w-3.5 fill-[#A61B32] text-[#A61B32] transition-transform duration-200 group-hover:scale-125" />
            )
          ) : (
            <Lock className="h-3 w-3 text-[#5E2832]/85" />
          )}
        </div>
      </motion.button>
    </motion.div>
  );
};
