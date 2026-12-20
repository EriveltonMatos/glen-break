import { useMemo, type CSSProperties } from 'react';
import { Leaf, Snowflake } from 'lucide-react';

const rand = (i: number, k: number) => {
  const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/** Folhas e flocos de neve caindo (decorativo). */
export default function Particles({ count = 22 }: { count?: number }) {
  const items = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        leaf: i % 3 !== 0,
        left: rand(i, 1) * 100,
        size: 14 + rand(i, 2) * 20,
        dur: 9 + rand(i, 3) * 9,
        delay: -rand(i, 4) * 14,
        sway: (rand(i, 5) - 0.5) * 160,
        spin: (rand(i, 6) > 0.5 ? 1 : -1) * (180 + rand(i, 7) * 360),
      })),
    [count],
  );

  return (
    <div className="particles pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden>
      {items.map((p) => {
        const Icon = p.leaf ? Leaf : Snowflake;
        const style = {
          left: `${p.left}%`,
          top: 0,
          width: p.size,
          height: p.size,
          animationDuration: `${p.dur}s`,
          animationDelay: `${p.delay}s`,
          '--sway': `${p.sway}px`,
          '--spin': `${p.spin}deg`,
        } as CSSProperties;
        return (
          <Icon
            key={p.id}
            strokeWidth={1.5}
            style={style}
            className={`absolute animate-fall ${p.leaf ? 'text-leaf' : 'text-white/80'}`}
          />
        );
      })}
    </div>
  );
}
