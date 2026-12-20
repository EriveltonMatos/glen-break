import { useState } from 'react';
import { ArrowDown, Snowflake } from 'lucide-react';
import { EVENT_CONFIG } from '../data/breakData';
import Marquee from './Marquee';
import Particles from './Particles';
import ProgressBar from './ProgressBar';
import Tilt from './Tilt';

interface Props {
  filled: number;
  total: number;
}

export default function Hero({ filled, total }: Props) {
  const [failed, setFailed] = useState(false);

  return (
    <section id="inicio" className="relative scroll-mt-20 overflow-hidden bg-night pb-14">
      {/* brilhos que flutuam ao fundo */}
      <div className="pointer-events-none absolute -left-24 top-10 z-0 h-96 w-96 animate-drift rounded-full bg-leaf/20 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute -right-24 top-1/2 z-0 h-96 w-96 animate-drift rounded-full bg-gold/10 blur-3xl [animation-delay:-7s]" aria-hidden />
      <Particles />

      <div className="relative z-10 mx-auto max-w-6xl px-4 pt-6 sm:pt-10">
        <h1 className="sr-only">
          {EVENT_CONFIG.title} — {EVENT_CONFIG.subtitle}
        </h1>

        <Tilt>
          <div className="rounded-[1.75rem] bg-gradient-to-br from-gold via-leaf to-ruby p-[3px] shadow-[0_0_70px_rgba(143,220,87,0.4)]">
            <div className="aspect-video overflow-hidden rounded-[1.6rem] bg-night-soft">
              {!failed ? (
                <img
                  src={EVENT_CONFIG.bannerPath}
                  alt={`${EVENT_CONFIG.title} — ${EVENT_CONFIG.subtitle}. Pacotinho por R$ 100,00.`}
                  className="h-full w-full object-cover"
                  fetchPriority="high"
                  onError={() => setFailed(true)}
                />
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-night-soft via-moss to-night p-6 text-center">
                  <Snowflake className="h-10 w-10 text-leaf" aria-hidden />
                  <p className="font-display text-3xl font-black sm:text-5xl">{EVENT_CONFIG.title}</p>
                  <p className="text-leaf-light sm:text-lg">{EVENT_CONFIG.subtitle}</p>
                </div>
              )}
            </div>
          </div>
        </Tilt>

        <div className="mt-6 grid gap-4 lg:grid-cols-[1fr_auto]">
          <ProgressBar filled={filled} total={total} />
          <a
            href="#participantes"
            className="flex animate-ring items-center justify-center gap-2 rounded-2xl bg-gold px-8 py-4 font-display text-xl font-black text-night active:scale-95"
          >
            Garantir meu número
            <ArrowDown className="h-6 w-6" aria-hidden />
          </a>
        </div>
      </div>

      <div className="relative z-10 mt-6">
        <Marquee />
      </div>
    </section>
  );
}
