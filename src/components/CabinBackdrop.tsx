import React from 'react';

interface Snowflake {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  opacity: number;
}

interface FloatingPetal {
  id: number;
  left: string;
  width: number;
  height: number;
  duration: string;
  delay: string;
  color: string;
}

const SNOWFLAKES: Snowflake[] = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  left: `${(i * 3.7 + (i % 5) * 2.1) % 98}%`,
  size: (i % 3) + 2,
  duration: `${11 + (i % 7) * 2.2}s`,
  delay: `-${(i * 1.4) % 12}s`,
  opacity: 0.25 + (i % 4) * 0.14,
}));

const PETALS: FloatingPetal[] = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  left: `${(i * 8.3 + 4) % 96}%`,
  width: 7 + (i % 3) * 2,
  height: 11 + (i % 3) * 3,
  duration: `${15 + (i % 5) * 2.6}s`,
  delay: `-${(i * 1.9) % 14}s`,
  color:
    i % 3 === 0
      ? 'rgba(244, 114, 134, 0.42)'
      : i % 3 === 1
        ? 'rgba(255, 194, 209, 0.36)'
        : 'rgba(248, 200, 114, 0.35)',
}));

export const CabinBackdrop: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#14060A]"
    >
      {/* Warm hearth & twilight cabin radial atmosphere */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 18% 22%, rgba(168, 42, 58, 0.38) 0%, transparent 46%), ' +
            'radial-gradient(circle at 84% 72%, rgba(212, 128, 48, 0.28) 0%, transparent 45%), ' +
            'radial-gradient(circle at 50% 10%, rgba(96, 22, 36, 0.52) 0%, transparent 58%), ' +
            'linear-gradient(180deg, #1E090F 0%, #14060A 55%, #0E0407 100%)',
        }}
      />

      {/* Soft snowy window ambient glow on the right */}
      <div
        className="absolute right-[-6%] top-[10%] h-[520px] w-[420px] rounded-full opacity-25 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(186, 210, 238, 0.32) 0%, transparent 70%)',
        }}
      />

      {/* Warm Christmas tree fairy-light bokeh on the left */}
      <div
        className="animate-candle absolute left-[4%] top-[18%] h-72 w-72 rounded-full blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(255, 196, 108, 0.28) 0%, transparent 70%)',
        }}
      />

      {/* Bottom velvet crimson hearth glow */}
      <div
        className="absolute inset-x-0 bottom-0 h-56 opacity-75"
        style={{
          background:
            'linear-gradient(to top, rgba(72, 10, 20, 0.85) 0%, rgba(44, 8, 16, 0.35) 55%, transparent 100%)',
        }}
      />

      {/* Subtle fairy-light points */}
      <div className="hidden lg:block">
        {[
          { left: '6%', top: '16%', size: 8, opacity: 0.7 },
          { left: '11%', top: '28%', size: 6, opacity: 0.55 },
          { left: '8%', top: '42%', size: 10, opacity: 0.6 },
          { left: '14%', top: '20%', size: 5, opacity: 0.45 },
          { left: '91%', top: '24%', size: 7, opacity: 0.5 },
          { left: '88%', top: '54%', size: 9, opacity: 0.65 },
          { left: '22%', top: '10%', size: 6, opacity: 0.48 },
          { left: '78%', top: '14%', size: 6, opacity: 0.52 },
        ].map((dot, idx) => (
          <span
            key={idx}
            className="animate-candle absolute rounded-full bg-[#FFD993]"
            style={{
              left: dot.left,
              top: dot.top,
              width: dot.size,
              height: dot.size,
              opacity: dot.opacity,
              boxShadow: '0 0 18px 4px rgba(255, 205, 118, 0.55)',
              animationDelay: `${idx * 0.7}s`,
            }}
          />
        ))}
      </div>

      {/* Gentle falling snow particles */}
      {SNOWFLAKES.map((flake) => (
        <span
          key={flake.id}
          className="animate-snow absolute top-0 rounded-full bg-[#FFF7ED]"
          style={
            {
              left: flake.left,
              width: flake.size,
              height: flake.size,
              opacity: flake.opacity,
              '--snow-duration': flake.duration,
              '--snow-delay': flake.delay,
            } as React.CSSProperties
          }
        />
      ))}

      {/* Softly drifting gerbera & tulip petals */}
      {PETALS.map((petal) => (
        <span
          key={`petal-${petal.id}`}
          className="animate-snow absolute top-0 rounded-full"
          style={
            {
              left: petal.left,
              width: petal.width,
              height: petal.height,
              backgroundColor: petal.color,
              borderRadius: '65% 35% 65% 35%',
              '--snow-duration': petal.duration,
              '--snow-delay': petal.delay,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
};
