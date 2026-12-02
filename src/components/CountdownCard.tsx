import React, { useEffect, useState } from 'react';
import { getCountdownToEndOfYear } from '../data/poems';

interface CountdownCardProps {
  nowOverride?: Date;
}

export const CountdownCard: React.FC<CountdownCardProps> = ({ nowOverride }) => {
  const [countdown, setCountdown] = useState(() =>
    getCountdownToEndOfYear(nowOverride ?? new Date())
  );

  useEffect(() => {
    if (nowOverride) {
      setCountdown(getCountdownToEndOfYear(nowOverride));
      return;
    }
    const update = () => setCountdown(getCountdownToEndOfYear(new Date()));
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, [nowOverride]);

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <div className="glass-cabin w-full max-w-[320px] rounded-2xl px-5 py-4 text-center sm:px-6 sm:py-5">
      <p className="font-cursive text-2xl font-semibold text-[#FFE7CA]">Faltan...</p>

      {countdown.isNewYearEveComplete ? (
        <p className="mt-2 font-cursive text-2xl font-semibold text-[#FFD57A]">
          {countdown.targetLabel}
        </p>
      ) : (
        <div className="mt-2 grid grid-cols-4 divide-x divide-[#FFE0C6]/15">
          {[
            { value: pad(countdown.days), label: 'Días' },
            { value: pad(countdown.hours), label: 'Horas' },
            { value: pad(countdown.minutes), label: 'Minutos' },
            { value: pad(countdown.seconds), label: 'Segundos' },
          ].map((unit) => (
            <div key={unit.label} className="px-1.5">
              <div className="font-mono text-2xl font-semibold tracking-tight text-[#FFF8F0] tabular-nums sm:text-[28px]">
                {unit.value}
              </div>
              <div className="mt-1 text-[11px] font-medium text-[#EBD0C8]/85">
                {unit.label}
              </div>
            </div>
          ))}
        </div>
      )}

      <p className="mt-2.5 font-cursive text-lg text-[#F4D5CC]">
        {countdown.targetLabel}
      </p>
      <div
        aria-hidden="true"
        className="mx-auto mt-1.5 h-[1px] w-28 bg-gradient-to-r from-transparent via-[#E5A97C]/60 to-transparent"
      />
    </div>
  );
};
