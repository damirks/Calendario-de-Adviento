import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, Heart, RotateCcw, Sparkles, X } from 'lucide-react';
import type { AdventDay } from '../data/poems';
import { GerberaBloom, TulipStem } from './FloralDecorations';

interface EnvelopeModalProps {
  dayData: AdventDay | null;
  recipientName: string;
  signatureLine: string;
  senderName: string;
  canGoPrev: boolean;
  canGoNext: boolean;
  onPrev: () => void;
  onNext: () => void;
  onClose: () => void;
  onMarkOpened: (day: number) => void;
}

type EnvelopePhase = 'sealed' | 'opening' | 'open';

interface FloatingHeartSpec {
  id: number;
  startX: number;
  driftX: number;
  riseY: number;
  size: number;
  delay: number;
  duration: number;
  color: string;
  rotate: number;
}

const HEART_BURST: FloatingHeartSpec[] = [
  { id: 1, startX: -110, driftX: -155, riseY: -240, size: 22, delay: 0.04, duration: 2.3, color: '#E11D48', rotate: -18 },
  { id: 2, startX: -80, driftX: -110, riseY: -300, size: 17, delay: 0.12, duration: 2.6, color: '#FFD584', rotate: 14 },
  { id: 3, startX: -40, driftX: -65, riseY: -275, size: 26, delay: 0.02, duration: 2.4, color: '#F43F5E', rotate: -10 },
  { id: 4, startX: 0, driftX: 10, riseY: -330, size: 21, delay: 0.1, duration: 2.8, color: '#FB7185', rotate: 12 },
  { id: 5, startX: 45, driftX: 80, riseY: -285, size: 25, delay: 0.04, duration: 2.3, color: '#E11D48', rotate: 20 },
  { id: 6, startX: 85, driftX: 125, riseY: -310, size: 18, delay: 0.16, duration: 2.6, color: '#FFD584', rotate: -15 },
  { id: 7, startX: 115, driftX: 155, riseY: -235, size: 23, delay: 0.08, duration: 2.2, color: '#F43F5E', rotate: 16 },
  { id: 8, startX: -130, driftX: -165, riseY: -185, size: 15, delay: 0.22, duration: 2.4, color: '#FDA4AF', rotate: -22 },
  { id: 9, startX: 130, driftX: 165, riseY: -195, size: 15, delay: 0.2, duration: 2.4, color: '#FDA4AF', rotate: 22 },
  { id: 10, startX: -20, driftX: -35, riseY: -255, size: 18, delay: 0.28, duration: 2.5, color: '#FFD584', rotate: 8 },
  { id: 11, startX: 25, driftX: 45, riseY: -250, size: 17, delay: 0.32, duration: 2.5, color: '#FB7185', rotate: -8 },
  { id: 12, startX: -65, driftX: -90, riseY: -215, size: 20, delay: 0.18, duration: 2.2, color: '#E11D48', rotate: 15 },
];

export const EnvelopeModal: React.FC<EnvelopeModalProps> = ({
  dayData,
  recipientName,
  signatureLine,
  senderName,
  canGoPrev,
  canGoNext,
  onPrev,
  onNext,
  onClose,
  onMarkOpened,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<EnvelopePhase>('sealed');
  const [imageFailed, setImageFailed] = useState(false);
  const [heartBurstKey, setHeartBurstKey] = useState(0);

  useEffect(() => {
    if (!dayData) return;
    setImageFailed(false);
    setPhase(prefersReducedMotion ? 'open' : 'sealed');
    if (prefersReducedMotion) {
      onMarkOpened(dayData.day);
    }
  }, [dayData?.day, prefersReducedMotion]);

  useEffect(() => {
    if (!dayData) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [dayData, onClose]);

  if (!dayData) return null;

  const triggerOpenAnimation = () => {
    if (phase !== 'sealed') return;
    if (prefersReducedMotion) {
      setPhase('open');
      onMarkOpened(dayData.day);
      return;
    }
    setHeartBurstKey((k) => k + 1);
    setPhase('opening');
    window.setTimeout(() => {
      setPhase('open');
      onMarkOpened(dayData.day);
    }, 1050);
  };

  const replayAnimation = () => {
    if (prefersReducedMotion) return;
    setPhase('sealed');
    window.setTimeout(() => {
      setHeartBurstKey((k) => k + 1);
      setPhase('opening');
      window.setTimeout(() => {
        setPhase('open');
      }, 1050);
    }, 180);
  };

  const stanzas = dayData.poem
    .trim()
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean);

  return (
    <AnimatePresence>
      <motion.div
        key="envelope-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="letter-modal-title"
        className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#0B0305]/85 px-4 pb-6 pt-16 backdrop-blur-md sm:p-6"
      >
        {/* Close button with safe touch target */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar carta"
          className="fixed right-3 top-3 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-[#FFE0C6]/25 bg-[#2A0E16]/95 text-[#FFF8F0] transition-colors hover:bg-[#491826] focus-visible:outline-2 focus-visible:outline-[#FFD57A] sm:right-6 sm:top-6"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Floating Hearts Celebration Layer */}
        {!prefersReducedMotion && phase !== 'sealed' && (
          <div
            key={heartBurstKey}
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-40 flex items-center justify-center overflow-hidden"
          >
            {HEART_BURST.map((heart) => (
              <motion.div
                key={heart.id}
                initial={{
                  opacity: 0,
                  x: heart.startX,
                  y: 70,
                  scale: 0.35,
                  rotate: 0,
                }}
                animate={{
                  opacity: [0, 0.96, 0.9, 0],
                  x: heart.driftX,
                  y: heart.riseY,
                  scale: [0.35, 1.18, 1, 0.8],
                  rotate: heart.rotate,
                }}
                transition={{
                  duration: heart.duration,
                  delay: heart.delay,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="absolute"
              >
                <Heart
                  style={{
                    width: heart.size,
                    height: heart.size,
                    color: heart.color,
                    fill: heart.color,
                    filter: 'drop-shadow(0 4px 10px rgba(225,29,72,0.45))',
                  }}
                />
              </motion.div>
            ))}
          </div>
        )}

        {phase !== 'open' ? (
          /* 3D Animated Wax-Sealed Envelope */
          <motion.div
            key={`envelope-${dayData.day}`}
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-30 flex w-full max-w-[460px] flex-col items-center"
          >
            <p className="mb-4 text-center font-cursive text-xl text-[#FFE2C6] sm:text-2xl">
              Para {recipientName} · Día {dayData.day} de diciembre
            </p>

            <div
              onClick={triggerOpenAnimation}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  triggerOpenAnimation();
                }
              }}
              aria-label={`Abrir carta del día ${dayData.day}`}
              className="group relative h-[235px] w-full cursor-pointer select-none sm:h-[310px]"
              style={{ perspective: '1200px' }}
            >
              {/* Envelope back body */}
              <div className="absolute inset-0 rounded-2xl border border-[#F2C6A0]/35 bg-gradient-to-b from-[#6B1525] to-[#480B17] shadow-[0_28px_60px_-15px_rgba(0,0,0,0.85)]" />

              {/* Letter card sliding out during 'opening' */}
              <motion.div
                initial={{ y: 0, opacity: 0.95 }}
                animate={
                  phase === 'opening'
                    ? { y: -110, opacity: 1 }
                    : { y: 8, opacity: 0.95 }
                }
                transition={{ duration: 0.72, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="parchment-note absolute inset-x-4 top-4 bottom-5 z-10 flex flex-col items-center justify-center rounded-xl border border-[#C89B6E]/50 p-4 text-center sm:inset-x-5 sm:bottom-6 sm:p-6"
              >
                <p className="text-[11px] font-medium text-[#7D3A2D] sm:text-xs">
                  Día {dayData.day} · Diciembre
                </p>
                <h3
                  id="letter-modal-title"
                  className="mt-1 font-cursive text-2xl font-bold text-[#3C1018] sm:mt-1.5 sm:text-3xl"
                >
                  {dayData.title}
                </h3>
                <div className="mt-2 h-[1px] w-20 bg-[#8F4D3E]/30 sm:mt-2.5" />
                <p className="mt-2 line-clamp-3 font-cursive text-lg text-[#5B252E] sm:mt-3 sm:text-xl">
                  {dayData.poem}
                </p>
              </motion.div>

              {/* Left & right inner envelope folds */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-2xl"
              >
                <svg viewBox="0 0 460 310" preserveAspectRatio="none" className="h-full w-full">
                  <polygon points="0,0 230,175 0,310" fill="#7D182B" opacity="0.96" />
                  <polygon points="460,0 230,175 460,310" fill="#731527" opacity="0.96" />
                  <polygon points="0,310 230,152 460,310" fill="#8B1C31" />
                  <line
                    x1="0"
                    y1="310"
                    x2="230"
                    y2="152"
                    stroke="#F2C6A0"
                    strokeOpacity="0.25"
                    strokeWidth="1.5"
                  />
                  <line
                    x1="460"
                    y1="310"
                    x2="230"
                    y2="152"
                    stroke="#F2C6A0"
                    strokeOpacity="0.25"
                    strokeWidth="1.5"
                  />
                </svg>
              </div>

              {/* Top animated 3D flap */}
              <motion.div
                initial={{ rotateX: 0 }}
                animate={phase === 'opening' ? { rotateX: 180 } : { rotateX: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  transformOrigin: 'top center',
                  transformStyle: 'preserve-3d',
                }}
                className="pointer-events-none absolute inset-x-0 top-0 z-30 h-[56%]"
              >
                <svg
                  viewBox="0 0 460 175"
                  preserveAspectRatio="none"
                  className="h-full w-full drop-shadow-[0_10px_14px_rgba(0,0,0,0.45)]"
                >
                  <polygon points="0,0 460,0 230,172" fill="#9A1F36" />
                  <polyline
                    points="2,2 230,170 458,2"
                    fill="none"
                    stroke="#F6CFA8"
                    strokeOpacity="0.35"
                    strokeWidth="1.5"
                  />
                </svg>
              </motion.div>

              {/* Golden Wax Heart Seal */}
              <motion.div
                animate={
                  phase === 'opening'
                    ? { scale: 1.35, opacity: 0, y: -16 }
                    : prefersReducedMotion
                      ? { scale: 1 }
                      : { scale: [1, 1.06, 1] }
                }
                transition={
                  phase === 'opening'
                    ? { duration: 0.3 }
                    : { duration: 2, repeat: Infinity, ease: 'easeInOut' }
                }
                className="pointer-events-none absolute left-1/2 top-[52%] z-40 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#FCE3A6] bg-gradient-to-br from-[#F3C56B] via-[#D89A3C] to-[#9E651C] shadow-[0_8px_24px_rgba(0,0,0,0.6)] sm:h-16 sm:w-16"
              >
                <Heart className="h-6 w-6 fill-[#5C121D] text-[#5C121D] sm:h-7 sm:w-7" />
              </motion.div>
            </div>

            <button
              type="button"
              onClick={triggerOpenAnimation}
              disabled={phase !== 'sealed'}
              className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#FFD584] px-6 py-2.5 text-sm font-semibold text-[#470E18] shadow-[0_8px_24px_rgba(255,213,132,0.35)] transition-all hover:bg-[#FFE3A8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFE3A8] disabled:opacity-60 sm:mt-7"
            >
              <Heart className="h-4 w-4 fill-[#470E18]" />
              <span>{phase === 'opening' ? 'Abriendo tu carta...' : 'Tocar el sello para abrir'}</span>
            </button>
          </motion.div>
        ) : (
          /* Unfolded Full Cursive Romantic Poem Letter with Gerbera & Tulip Accents */
          <motion.article
            key={`letter-${dayData.day}`}
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="parchment-note relative z-30 my-auto w-full max-w-[660px] rounded-2xl border border-[#CFA072]/60 px-5 py-7 text-[#361118] sm:px-10 sm:py-10"
          >
            {/* Floral corner decorations on opened letter */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-5 -left-4 hidden sm:block drop-shadow-[0_6px_12px_rgba(0,0,0,0.35)]"
            >
              <GerberaBloom variant="coral" className="h-14 w-14" />
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-4 -right-3 hidden sm:block rotate-12 drop-shadow-[0_6px_12px_rgba(0,0,0,0.35)]"
            >
              <TulipStem variant="crimson" className="h-20 w-12" />
            </div>

            {/* Header metadata */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#8B4D3E]/20 pb-3.5 sm:pb-4">
              <div className="flex items-center gap-2 text-xs font-medium text-[#7D3A2D]">
                <span>Día {dayData.day} de diciembre</span>
                <span aria-hidden="true">·</span>
                <span>
                  {dayData.day === 24
                    ? 'Nochebuena'
                    : dayData.day === 31
                      ? 'Último día de diciembre'
                      : `Para ${recipientName}`}
                </span>
              </div>

              {!prefersReducedMotion && (
                <button
                  type="button"
                  onClick={replayAnimation}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium text-[#7D3A2D] transition-colors hover:bg-[#8B4D3E]/10 hover:text-[#4A121C]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Ver sobre y corazones</span>
                </button>
              )}
            </div>

            <p className="mt-4 font-cursive text-xl font-semibold text-[#7A202F] sm:mt-5 sm:text-2xl">
              Para {recipientName},
            </p>

            <h2
              id="letter-modal-title"
              className="mt-1 font-cursive text-3xl font-bold leading-tight text-[#430D17] text-balance sm:text-[42px]"
            >
              {dayData.title}
            </h2>

            {dayData.imageUrl && (
              <div className="mt-5 overflow-hidden rounded-xl border border-[#8B4D3E]/25 bg-[#EBD2B4]">
                {!imageFailed ? (
                  <img
                    src={dayData.imageUrl}
                    alt={`Postal romántica del día ${dayData.day}: ${dayData.title}`}
                    referrerPolicy="no-referrer"
                    onError={() => setImageFailed(true)}
                    className="max-h-72 w-full object-cover"
                  />
                ) : (
                  <div className="flex h-40 flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#6D1A2B] to-[#3B0C16] p-4 text-center text-[#FFF3E4]">
                    <Sparkles className="h-6 w-6 text-[#FFD584]" />
                    <span className="font-cursive text-xl">
                      Postal navideña del día {dayData.day}
                    </span>
                  </div>
                )}
              </div>
            )}

            {/* Cursive Poem Stanzas with staggered reveal */}
            <div className="mt-5 space-y-4 font-cursive text-[21px] font-semibold leading-[1.52] text-[#3B131A] sm:mt-6 sm:space-y-5 sm:text-[26px] sm:leading-[1.55]">
              {stanzas.map((stanza, idx) => (
                <motion.p
                  key={idx}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: prefersReducedMotion ? 0 : 0.12 * idx,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="whitespace-pre-line"
                >
                  {stanza}
                </motion.p>
              ))}
            </div>

            {dayData.psNote && (
              <p className="mt-6 rounded-xl bg-[#8B4D3E]/10 px-4 py-3 font-cursive text-lg font-semibold text-[#5B1E28] sm:text-xl">
                P.D. {dayData.psNote}
              </p>
            )}

            {/* Signature: Con todo mi amor, Damir */}
            <div className="mt-6 flex flex-col items-end border-t border-[#8B4D3E]/20 pt-4 text-right sm:mt-7 sm:pt-5">
              <p className="font-cursive text-xl font-semibold text-[#5A1B26] sm:text-2xl">
                {signatureLine}
              </p>
              <p className="mt-0.5 flex items-center gap-1.5 font-cursive text-2xl font-bold text-[#430D17] sm:text-3xl">
                <span>{senderName}</span>
                <Heart className="h-4 w-4 fill-[#9E1B32] text-[#9E1B32] sm:h-5 sm:w-5" />
              </p>
            </div>

            {/* Touch-friendly footer controls (>= 44px mobile height) */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#8B4D3E]/15 pt-4 sm:mt-7 sm:pt-5">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onPrev}
                  disabled={!canGoPrev}
                  className="inline-flex min-h-11 items-center gap-1 rounded-lg border border-[#7D3A2D]/25 px-3 py-2 text-xs font-semibold text-[#4D1720] transition-colors hover:bg-[#8B4D3E]/10 disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Anterior</span>
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  disabled={!canGoNext}
                  className="inline-flex min-h-11 items-center gap-1 rounded-lg border border-[#7D3A2D]/25 px-3 py-2 text-xs font-semibold text-[#4D1720] transition-colors hover:bg-[#8B4D3E]/10 disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <span>Siguiente</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-11 items-center rounded-lg bg-[#6E1424] px-5 py-2 text-xs font-semibold text-[#FFF8F0] transition-colors hover:bg-[#8A1B2F] focus-visible:outline-2 focus-visible:outline-[#430D17]"
              >
                Volver al calendario
              </button>
            </div>
          </motion.article>
        )}
      </motion.div>
    </AnimatePresence>
  );
};
