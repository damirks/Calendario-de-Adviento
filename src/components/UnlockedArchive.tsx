import React from 'react';
import { BookOpen, Heart, Lock } from 'lucide-react';
import { type AdventDay, TOTAL_DAYS } from '../data/poems';

interface UnlockedArchiveProps {
  days: AdventDay[];
  maxUnlockedDay: number;
  openedDays: number[];
  onOpenDay: (day: number) => void;
}

export const UnlockedArchive: React.FC<UnlockedArchiveProps> = ({
  days,
  maxUnlockedDay,
  openedDays,
  onOpenDay,
}) => {
  const unlockedList = days.filter((d) => d.day <= maxUnlockedDay);
  const lockedCount = TOTAL_DAYS - unlockedList.length;

  return (
    <section className="mx-auto w-full max-w-[1160px] px-4 pb-16 pt-6 sm:px-6">
      <div className="glass-cabin rounded-2xl p-6 sm:p-8">
        <div className="border-b border-[#FFE0C6]/15 pb-6">
          <p className="text-xs font-medium text-[#EBD0C8]/85">
            {unlockedList.length} de {TOTAL_DAYS} desbloqueadas · {openedDays.length} leídas
          </p>
          <h2 className="mt-1.5 font-cursive text-4xl font-bold text-[#FFF8F0] text-balance">
            Tus cartas y sorpresas de diciembre
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#F2D7D0]/90">
            Aquí quedan guardados todos los poemas que ya se desbloquearon para ti. Puedes volver a abrir cada carta cuando quieras.
          </p>
        </div>

        {unlockedList.length === 0 ? (
          <div className="py-16 text-center">
            <Lock className="mx-auto h-9 w-9 text-[#E8B8AE]/65" />
            <h3 className="mt-4 font-cursive text-3xl font-semibold text-[#FFF8F0]">
              El calendario comienza el 1 de diciembre
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#EBD0C8]/80">
              Cada día de diciembre abrirá un nuevo verso escrito para ti.
            </p>
          </div>
        ) : (
          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {unlockedList.map((item) => {
              const isRead = openedDays.includes(item.day);
              return (
                <article
                  key={item.day}
                  className="flex flex-col justify-between rounded-xl border border-[#FFE0C6]/15 bg-[#240B12]/70 p-5 transition-colors hover:border-[#FFD57A]/40"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs text-[#EBD0C8]/80">
                      <span>Día {item.day} · Diciembre</span>
                      <span>{isRead ? 'Leída' : 'Por abrir'}</span>
                    </div>

                    <h3 className="mt-3 font-cursive text-3xl font-bold text-[#FFF8F0]">
                      {item.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 whitespace-pre-line font-cursive text-xl leading-snug text-[#F2D7D0]/90">
                      {item.poem}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenDay(item.day)}
                    className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#FFD584]/15 px-4 py-2 text-xs font-semibold text-[#FFE6B5] transition-colors hover:bg-[#FFD584]/25"
                  >
                    {isRead ? (
                      <>
                        <BookOpen className="h-3.5 w-3.5" />
                        <span>Volver a leer</span>
                      </>
                    ) : (
                      <>
                        <Heart className="h-3.5 w-3.5 fill-[#FFD584] text-[#FFD584]" />
                        <span>Abrir carta</span>
                      </>
                    )}
                  </button>
                </article>
              );
            })}
          </div>
        )}

        {lockedCount > 0 && (
          <p className="mt-8 border-t border-[#FFE0C6]/10 pt-5 text-center text-xs text-[#EBD0C8]/75">
            Quedan {lockedCount}{' '}
            {lockedCount === 1
              ? 'carta cerrada esperando su fecha'
              : 'cartas cerradas esperando su fecha'}{' '}
            en diciembre ♡
          </p>
        )}
      </div>
    </section>
  );
};
