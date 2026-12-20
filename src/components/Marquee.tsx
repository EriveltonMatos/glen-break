import { Leaf } from 'lucide-react';

const WORDS = ['Break de Natal', '29 cotas', 'Cota R$ 100', 'Espeon 30th', '10 prêmios extras', 'GlenTCG'];

function Track({ reverse }: { reverse?: boolean }) {
  const row = [...WORDS, ...WORDS].map((w, i) => (
    <span key={i} className="flex items-center gap-6 px-3">
      {w}
      <Leaf className="h-6 w-6 shrink-0" aria-hidden />
    </span>
  ));
  return (
    <div className={`flex w-max whitespace-nowrap ${reverse ? 'animate-marquee-rev' : 'animate-marquee'}`}>
      {row}
      {row}
    </div>
  );
}

/** Duas faixas cruzadas, rolando em sentidos opostos. */
export default function Marquee() {
  return (
    <div className="relative my-6 h-32 overflow-hidden sm:h-36" aria-hidden>
      <div className="absolute inset-x-[-5%] top-3 rotate-[3deg] bg-ruby py-2.5 font-display text-xl font-black uppercase italic text-white sm:text-2xl">
        <Track reverse />
      </div>
      <div className="absolute inset-x-[-5%] top-12 -rotate-[2deg] border-y-4 border-night bg-gold py-2.5 font-display text-xl font-black uppercase italic text-night sm:text-2xl">
        <Track />
      </div>
    </div>
  );
}
