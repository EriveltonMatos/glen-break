import { useState } from 'react';
import { Leaf, Menu, X } from 'lucide-react';
import { EVENT_CONFIG } from '../data/breakData';
import { useActiveSection, useScrollProgress } from '../lib/hooks';

const LINKS = [
  { id: 'como-funciona', label: 'Como funciona' },
  { id: 'premiacoes', label: 'Premiações' },
  { id: 'participantes', label: 'Participantes' },
  { id: 'videos', label: 'Vídeos' },
];
const IDS = LINKS.map((l) => l.id);

const ctaClass =
  'inline-flex items-center justify-center rounded-full bg-gold px-5 py-2.5 text-sm font-extrabold text-night shadow-[0_0_18px_rgba(255,214,10,0.4)] active:scale-95';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(IDS);
  const progress = useScrollProgress();

  const linkClass = (id: string) =>
    `rounded-full px-4 py-2 text-sm font-bold transition-colors hover:bg-white/10 ${
      active === id ? 'bg-leaf/20 text-leaf-light' : 'text-white/85'
    }`;

  return (
    <header className="sticky top-0 z-30 border-b border-leaf/25 bg-night/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <a href="#inicio" className="flex items-center gap-2.5" aria-label={`${EVENT_CONFIG.store} — início`}>
          <span className="flex h-9 w-9 -skew-x-6 items-center justify-center bg-leaf text-night">
            <Leaf className="h-5 w-5" aria-hidden />
          </span>
          <span className="font-display text-xl font-black">{EVENT_CONFIG.store}</span>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Principal">
          {LINKS.map((l) => (
            <a key={l.id} href={`#${l.id}`} className={linkClass(l.id)} aria-current={active === l.id ? 'true' : undefined}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a href="#participantes" className={`${ctaClass} hidden sm:inline-flex`}>
            Garantir número
          </a>
          <button
            type="button"
            className="rounded-full p-2 hover:bg-white/10 md:hidden"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="menu-mobile" className="flex flex-col gap-1 border-t border-leaf/25 px-4 py-3 md:hidden" aria-label="Principal">
          {LINKS.map((l) => (
            <a key={l.id} href={`#${l.id}`} className={`${linkClass(l.id)} text-base`} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <a href="#participantes" className={`${ctaClass} mt-2`} onClick={() => setOpen(false)}>
            Garantir número
          </a>
        </nav>
      )}

      <div className="garland animate-twinkle" aria-hidden />
      <div className="absolute inset-x-0 bottom-0 h-[3px]" aria-hidden>
        <div className="h-full bg-gradient-to-r from-leaf to-gold" style={{ width: `${progress}%` }} />
      </div>
    </header>
  );
}
