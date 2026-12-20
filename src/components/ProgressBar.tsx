import { Leaf } from 'lucide-react';
import { useCountUp, useInView } from '../lib/hooks';

interface Props {
  filled: number;
  total: number;
}

export default function ProgressBar({ filled, total }: Props) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const shown = useCountUp(filled, inView);
  const pct = Math.round((filled / total) * 100);
  const left = total - filled;

  return (
    <div ref={ref} className="rounded-2xl border border-leaf/35 bg-night-soft p-4">
      <div className="mb-3 flex items-baseline justify-between gap-3">
        <p className="font-display text-xl font-extrabold">
          <span className="tabular-nums text-leaf">{shown}</span> de {total} cotas preenchidas
        </p>
        <p className="text-sm text-leaf-light">{pct}%</p>
      </div>
      <div
        className="relative h-4 rounded-full bg-night"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={filled}
        aria-label="Cotas preenchidas"
      >
        <div
          className="relative h-full rounded-full bg-gradient-to-r from-moss via-leaf to-gold transition-[width] duration-[1400ms] ease-out"
          style={{ width: inView ? `${pct}%` : '0%' }}
        >
          {pct > 0 && <Leaf className="absolute -right-2 -top-3 h-6 w-6 rotate-12 text-leaf-light drop-shadow" aria-hidden />}
        </div>
      </div>
      <p className="mt-3 text-sm text-white/70">
        {left > 0
          ? `Ainda ${left === 1 ? 'resta 1 cota' : `restam ${left} cotas`}. O break começa quando todas estiverem garantidas.`
          : 'Todas as cotas estão garantidas! O break acontece ao vivo em breve.'}
      </p>
    </div>
  );
}
