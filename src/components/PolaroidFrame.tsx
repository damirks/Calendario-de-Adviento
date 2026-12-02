import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Heart } from 'lucide-react';
import type { PolaroidPhoto } from '../data/poems';
import { GerberaBloom, TulipStem } from './FloralDecorations';

interface PolaroidFrameProps {
  photo: PolaroidPhoto;
  rotationClass: string;
  accentFlower?: 'gerbera' | 'tulip' | 'none';
  delayIndex?: number;
}

export const PolaroidFrame: React.FC<PolaroidFrameProps> = ({
  photo,
  rotationClass,
  accentFlower = 'none',
  delayIndex = 0,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <motion.figure
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.55,
        delay: prefersReducedMotion ? 0 : 0.08 + delayIndex * 0.07,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={prefersReducedMotion ? undefined : { scale: 1.06, rotate: 0, y: -4 }}
      className={`polaroid-frame relative w-full max-w-[152px] shrink-0 rounded-[3px] p-2 pb-3 transition-shadow duration-300 hover:z-30 md:w-[136px] lg:w-[144px] xl:w-[156px] ${rotationClass}`}
    >
      {/* Subtle translucent tape at top */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-2 left-1/2 h-3.5 w-10 -translate-x-1/2 -rotate-2 bg-[#FFE6C4]/75 shadow-sm backdrop-blur-xs"
      />

      {/* Flower tucked neatly on the upper outer corner */}
      {accentFlower === 'gerbera' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-3.5 -right-3 z-20 drop-shadow-[0_4px_8px_rgba(0,0,0,0.45)] sm:-top-4 sm:-right-4"
        >
          <GerberaBloom variant="coral" className="h-8 w-8 sm:h-9 sm:w-9" />
        </div>
      )}
      {accentFlower === 'tulip' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-4 -left-2.5 z-20 -rotate-12 drop-shadow-[0_4px_8px_rgba(0,0,0,0.45)] sm:-top-5 sm:-left-3"
        >
          <TulipStem variant="blush" className="h-10 w-6 sm:h-11 sm:w-7" />
        </div>
      )}

      {/* Square inner photo window */}
      <div className="relative aspect-square w-full overflow-hidden bg-[#18070B]">
        {photo.imageUrl && !imageFailed ? (
          <img
            src={photo.imageUrl}
            alt={photo.caption}
            referrerPolicy="no-referrer"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover object-center"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#3D0D18] via-[#22070D] to-[#4A1220] p-2.5 text-center">
            <Heart className="h-7 w-7 fill-[#FFD584]/85 text-[#FFD584]" />
            {photo.keepsakeSubtitle && (
              <span className="mt-1.5 font-cursive text-base font-semibold leading-tight text-[#FFEAD2]">
                {photo.keepsakeSubtitle}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Handwritten cursive caption on Polaroid chin */}
      <figcaption className="mt-2 truncate text-center font-cursive text-[15px] font-bold leading-tight text-[#43111A] sm:text-base">
        {photo.caption}
      </figcaption>
    </motion.figure>
  );
};
