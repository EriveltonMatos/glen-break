import { useState } from 'react';
import { Gift, ImagePlus } from 'lucide-react';
import { PRIZES, type Prize } from '../data/breakData';
import Section from './Section';

function PrizeCard({ prize }: { prize: Prize }) {
  const [state, setState] = useState<'loading' | 'ok' | 'failed'>('loading');

  return (
    <li className="flex flex-col overflow-hidden rounded-2xl border border-leaf/30 bg-night/60">
      <div className="relative aspect-square bg-cream">
        {state !== 'failed' ? (
          <img
            src={prize.image}
            alt={prize.name}
            loading="lazy"
            className={`h-full w-full object-contain p-4 drop-shadow-[0_10px_10px_rgba(0,0,0,0.25)] ${state === 'ok' ? 'animate-float' : ''}`}
            style={{ animationDelay: `${(prize.id % 5) * -0.9}s` }}
            onLoad={() => setState('ok')}
            onError={() => setState('failed')}
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-2 border-2 border-dashed border-night/30 p-3 text-center text-night">
            <ImagePlus className="h-8 w-8 text-moss" aria-hidden />
            <p className="text-xs font-bold">Adicione a imagem deste prêmio em</p>
            <code className="rounded bg-night/10 px-1.5 py-0.5 text-[11px] leading-tight">
              public/prizes/
              <br />
              {prize.image.split('/').pop()}
            </code>
          </div>
        )}
        <span className="absolute left-2 top-2 flex h-9 w-9 -skew-x-6 items-center justify-center bg-gold font-display text-lg font-black text-night">
          {prize.id}
        </span>
        {prize.bonus && (
          <span className="absolute right-2 top-2 rounded-full bg-leaf px-2.5 py-1 text-[11px] font-extrabold text-night">
            Bônus GlenTCG
          </span>
        )}
      </div>
      <div className="flex flex-1 items-start gap-2 p-3">
        <Gift className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
        <p className="text-sm font-bold leading-snug">{prize.name}</p>
      </div>
    </li>
  );
}

export default function Prizes() {
  return (
    <Section
      id="premiacoes"
      theme="moss"
      edge="slant"
      title="Premiações"
      subtitle="Além do que sai nas aberturas, 10 prêmios extras são sorteados ao vivo entre os números."
      backdrop={
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-[radial-gradient(50%_100%_at_50%_0%,rgba(255,214,10,0.18),transparent)]"
          aria-hidden
        />
      }
    >
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
        {PRIZES.map((p) => (
          <PrizeCard key={p.id} prize={p} />
        ))}
      </ul>
    </Section>
  );
}
