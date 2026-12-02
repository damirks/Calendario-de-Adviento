import React, { useEffect, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Heart } from 'lucide-react';
import { CabinBackdrop } from './components/CabinBackdrop';
import { CountdownCard } from './components/CountdownCard';
import { EnvelopeModal } from './components/EnvelopeModal';
import {
  FloralCornerBouquet,
  GerberaBloom,
  TulipStem,
} from './components/FloralDecorations';
import { GiftBoxTile } from './components/GiftBoxTile';
import { PolaroidFrame } from './components/PolaroidFrame';
import { UnlockedArchive } from './components/UnlockedArchive';
import {
  DEFAULT_CONFIG,
  TOTAL_DAYS,
  getDecemberUnlockStatus,
} from './data/poems';

type ActiveTab = 'inicio' | 'sorpresas';

const STORAGE_OPENED_KEY = 'liseny_advent_opened_days_v1';

function loadOpenedDays(): number[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_OPENED_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((n): n is number => typeof n === 'number' && n >= 1 && n <= TOTAL_DAYS)
      : [];
  } catch {
    return [];
  }
}

export default function App() {
  const prefersReducedMotion = useReducedMotion();
  const config = DEFAULT_CONFIG;
  const [activeTab, setActiveTab] = useState<ActiveTab>('inicio');
  const [openedDays, setOpenedDays] = useState<number[]>(loadOpenedDays);

  const [activeModalDay, setActiveModalDay] = useState<number | null>(null);
  const [shakingDay, setShakingDay] = useState<number | null>(null);
  const [lockedMessage, setLockedMessage] = useState<string | null>(null);

  const unlockStatus = useMemo(() => getDecemberUnlockStatus(new Date()), []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_OPENED_KEY, JSON.stringify(openedDays));
    } catch {
      // Ignore storage errors
    }
  }, [openedDays]);

  const isDayUnlocked = (day: number) => day <= unlockStatus.maxUnlockedDay;

  const unlockedDaysList = useMemo(
    () => config.days.filter((d) => d.day <= unlockStatus.maxUnlockedDay).map((d) => d.day),
    [config.days, unlockStatus.maxUnlockedDay]
  );

  const todayHighlightDay = useMemo(() => {
    if (unlockStatus.isDecember && unlockStatus.maxUnlockedDay >= 1) {
      return unlockStatus.maxUnlockedDay;
    }
    return 1;
  }, [unlockStatus]);

  const handleSelectGiftBox = (day: number) => {
    if (isDayUnlocked(day)) {
      setLockedMessage(null);
      setActiveModalDay(day);
      return;
    }

    setShakingDay(day);
    setLockedMessage(
      `Aún falta poquito, ${config.recipientName}. La carta del día ${day} se desbloquea el ${day} de diciembre ♡`
    );
    window.setTimeout(() => {
      setShakingDay((prev) => (prev === day ? null : prev));
    }, 500);
  };

  const handleMarkOpened = (day: number) => {
    setOpenedDays((prev) => (prev.includes(day) ? prev : [...prev, day]));
  };

  const handleOpenTodayAction = () => {
    if (unlockedDaysList.length > 0) {
      const targetDay = unlockedDaysList.includes(todayHighlightDay)
        ? todayHighlightDay
        : unlockedDaysList[unlockedDaysList.length - 1];
      setActiveModalDay(targetDay);
      setActiveTab('inicio');
      return;
    }

    setLockedMessage(
      `La primera carta se abre el 1 de diciembre, ${config.recipientName} ♡`
    );
    setActiveTab('inicio');
  };

  const activeDayData =
    activeModalDay !== null
      ? config.days.find((d) => d.day === activeModalDay) ?? null
      : null;

  const currentModalIndex =
    activeModalDay !== null ? unlockedDaysList.indexOf(activeModalDay) : -1;

  const canGoPrev = currentModalIndex > 0;
  const canGoNext =
    currentModalIndex >= 0 && currentModalIndex < unlockedDaysList.length - 1;

  const firstThirtyDays = config.days.slice(0, 30);
  const dayThirtyOne = config.days[30];

  const leftPolaroids = config.polaroids.slice(0, 3);
  const rightPolaroids = config.polaroids.slice(3, 6);

  return (
    <div className="relative min-h-screen overflow-x-hidden text-[#FFF8F0]">
      <CabinBackdrop />

      {/* Responsive 3-zone header: fits cleanly on 360px mobile AND 1440px PC */}
      <header className="relative z-20 mx-auto max-w-[1440px] px-3 pt-3 sm:px-6 sm:pt-4">
        <div className="glass-cabin flex items-center justify-between gap-2 rounded-2xl px-3.5 py-3 sm:gap-8 sm:px-7 sm:py-3.5">
          <button
            type="button"
            onClick={() => setActiveTab('inicio')}
            className="max-w-[185px] truncate font-cursive text-xl font-bold tracking-wide text-[#FFF8F0] whitespace-nowrap shrink-0 transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-[#FFD57A] sm:max-w-none sm:text-[26px]"
          >
            Para {config.recipientName} ♡
          </button>

          <nav
            aria-label="Navegación principal"
            className="hidden items-center gap-7 md:flex"
          >
            {(
              [
                { id: 'inicio', label: 'Calendario' },
                { id: 'sorpresas', label: 'Cartas Abiertas' },
              ] as const
            ).map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-[#FFD57A] ${
                    isActive
                      ? 'text-[#FFE4B8]'
                      : 'text-[#EBD0C8]/80 hover:text-[#FFF8F0]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#FFD584]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handleOpenTodayAction}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-[#FFD584] px-3 py-2 text-xs font-semibold text-[#470E18] whitespace-nowrap shrink-0 shadow-[0_6px_20px_rgba(255,213,132,0.3)] transition-colors hover:bg-[#FFE3A8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFE3A8] sm:gap-2 sm:px-4"
            >
              <Heart className="h-3.5 w-3.5 fill-[#470E18]" />
              <span className="sm:hidden">Carta de Hoy</span>
              <span className="hidden sm:inline">Abrir Carta de Hoy</span>
            </button>
          </div>
        </div>

        {/* Compact Mobile Secondary Nav */}
        <nav
          aria-label="Navegación móvil"
          className="mt-2 flex items-center justify-center gap-3 rounded-xl border border-[#FFE0C6]/15 bg-[#2A0E16]/75 px-3 py-1.5 md:hidden"
        >
          {(
            [
              { id: 'inicio', label: 'Calendario' },
              { id: 'sorpresas', label: 'Cartas Abiertas' },
            ] as const
          ).map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`min-h-11 rounded-lg px-4 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'bg-[#FFD584]/20 text-[#FFE4B8]'
                    : 'text-[#EBD0C8]/80 hover:text-[#FFF8F0]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>

      <main className="relative z-10">
        {activeTab === 'inicio' && (
          <div className="mx-auto max-w-[1440px] px-3 pb-12 pt-5 sm:px-6 sm:pt-6 lg:pt-8">
            {/* Hero Title + Top-Right Countdown Card */}
            <div className="grid grid-cols-1 items-center gap-5 lg:grid-cols-12 lg:gap-6">
              <div className="hidden items-center justify-start lg:col-span-3 lg:flex">
                <div className="flex items-end gap-2.5 opacity-95">
                  <TulipStem variant="blush" className="h-24 w-14 -rotate-6" />
                  <GerberaBloom variant="coral" className="mb-2 h-14 w-14" />
                  <TulipStem variant="crimson" className="h-20 w-12 rotate-12" />
                </div>
              </div>

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="text-center lg:col-span-6"
              >
                <h1 className="font-cursive text-[clamp(2.35rem,7.5vw,4.35rem)] font-bold leading-[1.08] text-[#FFF5EA] text-balance drop-shadow-[0_4px_24px_rgba(255,190,140,0.28)]">
                  Para {config.recipientName} ♡
                </h1>
                <p className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed text-[#F4D9D2]/95 text-balance sm:mt-3 sm:text-base">
                  {config.heroSubtitle}
                </p>

                <div
                  aria-hidden="true"
                  className="mx-auto mt-3.5 flex max-w-xs items-center justify-center gap-3 text-[#F2B8A2]/75 sm:mt-4"
                >
                  <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#F2B8A2]/45" />
                  <GerberaBloom variant="gold" className="h-5 w-5" />
                  <Heart className="h-3.5 w-3.5 fill-[#F2B8A2]/80" />
                  <GerberaBloom variant="gold" className="h-5 w-5" />
                  <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#F2B8A2]/45" />
                </div>
              </motion.div>

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="flex justify-center lg:col-span-3 lg:justify-end"
              >
                <CountdownCard />
              </motion.div>
            </div>

            {/* Locked Date Sweet Feedback Banner */}
            {lockedMessage && (
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                role="status"
                className="mx-auto mt-5 flex max-w-xl items-center justify-between gap-3 rounded-xl border border-[#FFD584]/35 bg-[#3A111C]/90 px-4 py-3 text-xs font-medium text-[#FFE6BA] shadow-lg"
              >
                <span>{lockedMessage}</span>
                <button
                  type="button"
                  onClick={() => setLockedMessage(null)}
                  className="shrink-0 text-[#F4C2B8] underline underline-offset-2 hover:text-[#FFF8F0]"
                >
                  Entendido
                </button>
              </motion.div>
            )}

            {/* Main 3-Column Stage: Responsive across Mobile (<768), Tablet (768-1023), and PC (1024+) */}
            <div className="mt-12 grid grid-cols-1 items-start gap-7 md:mt-14 md:grid-cols-[152px_minmax(0,1fr)_152px] md:gap-4 lg:mt-12 lg:grid-cols-[290px_minmax(0,1fr)_290px] lg:gap-6 xl:grid-cols-[336px_minmax(0,1fr)_336px] xl:gap-8">
              {/* Left Side: Polaroids + Torn Parchment Note */}
              <aside className="order-2 flex flex-col items-center gap-7 md:order-1">
                <div className="grid w-full grid-cols-2 place-items-center gap-x-3 gap-y-5 md:grid-cols-1 lg:grid-cols-2 lg:gap-x-4">
                  {leftPolaroids[0] && (
                    <PolaroidFrame
                      photo={leftPolaroids[0]}
                      rotationClass="-rotate-3"
                      accentFlower="gerbera"
                      delayIndex={0}
                    />
                  )}
                  {leftPolaroids[1] && (
                    <PolaroidFrame
                      photo={leftPolaroids[1]}
                      rotationClass="rotate-3 lg:mt-8"
                      accentFlower="tulip"
                      delayIndex={1}
                    />
                  )}
                  {leftPolaroids[2] && (
                    <div className="col-span-2 flex w-full justify-center md:col-span-1 lg:col-span-2">
                      <PolaroidFrame
                        photo={leftPolaroids[2]}
                        rotationClass="-rotate-2"
                        delayIndex={2}
                      />
                    </div>
                  )}
                </div>

                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="parchment-note relative mt-1 w-full max-w-[245px] -rotate-1 rounded-xl border border-[#CFA072]/70 px-4 pb-6 pt-8 text-center text-[#3D1219] lg:px-5"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 90 36"
                    className="pointer-events-none absolute -top-4 left-1/2 h-9 w-20 -translate-x-1/2 drop-shadow-[0_4px_8px_rgba(0,0,0,0.45)]"
                  >
                    <path d="M44 19 C30 2, 6 6, 12 20 C16 29, 34 26, 44 20 Z" fill="#9E1B32" />
                    <path d="M46 19 C60 2, 84 6, 78 20 C74 29, 56 26, 46 20 Z" fill="#B5223C" />
                    <path d="M40 21 L26 34 L34 30 L42 23 Z" fill="#731021" />
                    <path d="M50 21 L64 34 L56 30 L48 23 Z" fill="#731021" />
                    <rect x="40" y="13" width="10" height="10" rx="3" fill="#C92946" />
                  </svg>

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-4 -left-3 drop-shadow-[0_4px_8px_rgba(0,0,0,0.35)]"
                  >
                    <GerberaBloom variant="crimson" className="h-9 w-9 sm:h-10 sm:w-10" />
                  </div>

                  <p className="whitespace-pre-line font-cursive text-xl font-semibold leading-snug text-[#43111A] xl:text-2xl">
                    {config.parchmentQuote}
                  </p>
                  <div
                    aria-hidden="true"
                    className="mx-auto mt-3 h-[1.5px] w-20 rounded-full bg-[#9E1B32]/45"
                  />
                </motion.div>
              </aside>

              {/* Centerpiece: Frosted Glass 31-Day Gift Grid */}
              <section
                aria-label="Calendario de adviento del 1 al 31 de diciembre"
                className="order-1 relative pt-6 sm:pt-0 md:order-2"
              >
                {/* Bouquets visible on BOTH mobile (scaled) and desktop above the frosted rim */}
                <FloralCornerBouquet
                  side="left"
                  className="pointer-events-none absolute -left-2 -top-12 z-10 origin-bottom-left scale-75 sm:-left-3 sm:-top-24 sm:scale-100"
                />
                <FloralCornerBouquet
                  side="right"
                  className="pointer-events-none absolute -right-2 -top-12 z-10 origin-bottom-right scale-75 sm:-right-3 sm:-top-24 sm:scale-100"
                />

                <div className="glass-cabin relative z-20 rounded-3xl px-3.5 pb-6 pt-6 sm:px-6 sm:pb-9 sm:pt-8">
                  {/* Unboxed metadata line with generous bottom space so Day 1 callout never touches it */}
                  <div className="mb-10 flex items-center justify-between gap-2 text-xs text-[#EBD0C8]/90 sm:mb-9">
                    <span>
                      {unlockStatus.isDecember
                        ? `${unlockStatus.currentDayOfMonth} de diciembre`
                        : 'Esperando diciembre'}
                      <span aria-hidden="true"> · </span>
                      {unlockedDaysList.length} de {TOTAL_DAYS} disponibles
                    </span>

                    <span>{openedDays.length} leídas</span>
                  </div>

                  {/* Days 1 to 30: 3-col mobile, 5-col tablet, 6-col desktop */}
                  <div className="grid grid-cols-3 gap-x-2.5 gap-y-5 sm:grid-cols-5 sm:gap-x-3.5 sm:gap-y-7 xl:grid-cols-6">
                    {firstThirtyDays.map((dayItem) => {
                      const unlocked = isDayUnlocked(dayItem.day);
                      const opened = openedDays.includes(dayItem.day);
                      const isHighlight =
                        unlocked && dayItem.day === todayHighlightDay && !opened;

                      return (
                        <GiftBoxTile
                          key={dayItem.day}
                          day={dayItem.day}
                          title={dayItem.title}
                          isUnlocked={unlocked}
                          isOpened={opened}
                          isCurrentHighlight={isHighlight}
                          isShaking={shakingDay === dayItem.day}
                          onSelect={handleSelectGiftBox}
                        />
                      );
                    })}
                  </div>

                  {/* Day 31 Grand Finale Centered Gift Box flanked by tulips & gerberas */}
                  {dayThirtyOne && (
                    <div className="relative mx-auto mt-7 flex max-w-[360px] items-center justify-center gap-2 sm:gap-3">
                      <div aria-hidden="true" className="flex items-end gap-1">
                        <TulipStem variant="coral" className="h-12 w-7 -rotate-12 sm:h-16 sm:w-9" />
                        <GerberaBloom variant="blush" className="hidden h-10 w-10 sm:block" />
                      </div>

                      <div className="w-full max-w-[205px] sm:max-w-[230px]">
                        <GiftBoxTile
                          day={dayThirtyOne.day}
                          title={dayThirtyOne.title}
                          isUnlocked={isDayUnlocked(dayThirtyOne.day)}
                          isOpened={openedDays.includes(dayThirtyOne.day)}
                          isCurrentHighlight={
                            isDayUnlocked(dayThirtyOne.day) &&
                            dayThirtyOne.day === todayHighlightDay &&
                            !openedDays.includes(dayThirtyOne.day)
                          }
                          isShaking={shakingDay === dayThirtyOne.day}
                          isFinale
                          onSelect={handleSelectGiftBox}
                        />
                      </div>

                      <div aria-hidden="true" className="flex items-end gap-1">
                        <GerberaBloom variant="blush" className="hidden h-10 w-10 sm:block" />
                        <TulipStem variant="coral" className="h-12 w-7 rotate-12 sm:h-16 sm:w-9" />
                      </div>
                    </div>
                  )}
                </div>
              </section>

              {/* Right Side: Polaroids + Lantern & Damir Signature */}
              <aside className="order-3 flex flex-col items-center gap-7">
                <div className="grid w-full grid-cols-2 place-items-center gap-x-3 gap-y-5 md:grid-cols-1 lg:grid-cols-2 lg:gap-x-4">
                  {rightPolaroids[0] && (
                    <PolaroidFrame
                      photo={rightPolaroids[0]}
                      rotationClass="-rotate-2 lg:mt-8"
                      accentFlower="tulip"
                      delayIndex={3}
                    />
                  )}
                  {rightPolaroids[1] && (
                    <PolaroidFrame
                      photo={rightPolaroids[1]}
                      rotationClass="rotate-3"
                      accentFlower="gerbera"
                      delayIndex={4}
                    />
                  )}
                  {rightPolaroids[2] && (
                    <div className="col-span-2 flex w-full justify-center md:col-span-1 lg:col-span-2">
                      <PolaroidFrame
                        photo={rightPolaroids[2]}
                        rotationClass="rotate-2"
                        delayIndex={5}
                      />
                    </div>
                  )}
                </div>

                {/* Cozy Glowing Heart Lantern + Damir Signature Card */}
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="flex w-full flex-col items-center gap-3"
                >
                  <div
                    aria-hidden="true"
                    className="animate-candle hidden items-center justify-center lg:flex"
                  >
                    <svg
                      viewBox="0 0 120 140"
                      className="h-24 w-24 drop-shadow-[0_12px_28px_rgba(255,180,90,0.35)]"
                    >
                      <defs>
                        <radialGradient id="lanternGlow" cx="50%" cy="55%" r="50%">
                          <stop offset="0%" stopColor="#FFF5D6" stopOpacity="0.95" />
                          <stop offset="55%" stopColor="#F5A642" stopOpacity="0.55" />
                          <stop offset="100%" stopColor="#6E1824" stopOpacity="0" />
                        </radialGradient>
                      </defs>
                      <circle cx="60" cy="80" r="52" fill="url(#lanternGlow)" />
                      <path
                        d="M46 24 C46 14, 74 14, 74 24"
                        fill="none"
                        stroke="#4D241C"
                        strokeWidth="3.5"
                      />
                      <polygon
                        points="34,42 86,42 74,26 46,26"
                        fill="#3B1A16"
                        stroke="#8F5638"
                        strokeWidth="1.5"
                      />
                      <rect
                        x="38"
                        y="42"
                        width="44"
                        height="62"
                        rx="4"
                        fill="#5A1C1E"
                        fillOpacity="0.55"
                        stroke="#8F5638"
                        strokeWidth="2"
                      />
                      <path
                        d="M60 85 C60 85, 45 75, 45 64 C45 58, 50 54, 55 54 C58 54, 60 56, 60 58 C60 56, 62 54, 65 54 C70 54, 75 58, 75 64 C75 75, 60 85, 60 85 Z"
                        fill="#FFF6DF"
                      />
                      <rect
                        x="33"
                        y="104"
                        width="54"
                        height="10"
                        rx="3"
                        fill="#3B1A16"
                        stroke="#8F5638"
                        strokeWidth="1.5"
                      />
                    </svg>
                  </div>

                  <div className="glass-cabin relative w-full max-w-[240px] rounded-2xl px-5 py-4 text-center">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-4 -right-3 drop-shadow-[0_4px_8px_rgba(0,0,0,0.45)] sm:-right-4"
                    >
                      <GerberaBloom variant="gold" className="h-9 w-9" />
                    </div>
                    <Heart className="mx-auto h-4 w-4 fill-[#F4C2B8] text-[#F4C2B8]" />
                    <p className="mt-2 font-cursive text-2xl font-semibold leading-snug text-[#FFF3E6]">
                      {config.signatureLine}
                    </p>
                    <p className="mt-0.5 font-cursive text-3xl font-bold text-[#FFD584]">
                      {config.senderName} ♡
                    </p>
                  </div>
                </motion.div>
              </aside>
            </div>

            {/* Quiet Romantic Footer */}
            <footer className="mt-12 flex items-center justify-center gap-3 text-center sm:gap-4">
              <span
                aria-hidden="true"
                className="h-[1px] w-10 bg-gradient-to-r from-transparent to-[#FFE0C6]/35 sm:w-28"
              />
              <TulipStem variant="blush" className="h-7 w-4 -rotate-12 sm:h-8 sm:w-5" />
              <p className="font-cursive text-xl text-[#F4D9D2]/95 sm:text-2xl">
                {config.footerText} · {config.senderName} ♡
              </p>
              <TulipStem variant="blush" className="h-7 w-4 rotate-12 sm:h-8 sm:w-5" />
              <span
                aria-hidden="true"
                className="h-[1px] w-10 bg-gradient-to-l from-transparent to-[#FFE0C6]/35 sm:w-28"
              />
            </footer>
          </div>
        )}

        {activeTab === 'sorpresas' && (
          <UnlockedArchive
            days={config.days}
            maxUnlockedDay={unlockStatus.maxUnlockedDay}
            openedDays={openedDays}
            onOpenDay={(day) => setActiveModalDay(day)}
          />
        )}
      </main>

      {/* 3D Animated Wax-Seal Envelope, Floating Hearts & Cursive Letter Modal */}
      <EnvelopeModal
        dayData={activeDayData}
        recipientName={config.recipientName}
        signatureLine={config.signatureLine}
        senderName={config.senderName}
        canGoPrev={canGoPrev}
        canGoNext={canGoNext}
        onPrev={() => {
          if (canGoPrev) {
            setActiveModalDay(unlockedDaysList[currentModalIndex - 1]);
          }
        }}
        onNext={() => {
          if (canGoNext) {
            setActiveModalDay(unlockedDaysList[currentModalIndex + 1]);
          }
        }}
        onClose={() => setActiveModalDay(null)}
        onMarkOpened={handleMarkOpened}
      />
    </div>
  );
}
