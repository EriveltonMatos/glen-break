import { Leaf, MessageCircle } from 'lucide-react';
import { EVENT_CONFIG } from '../data/breakData';
import Edge from './Edge';
import Particles from './Particles';

export default function Footer() {
  return (
    <footer className="relative bg-night pb-28 pt-12">
      <div className="pointer-events-none absolute bottom-[calc(100%-1px)] left-0 w-full text-night">
        <Edge shape="pines" />
      </div>
      <Particles count={8} />
      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 text-center">
        <span className="flex h-12 w-12 -skew-x-6 items-center justify-center bg-leaf text-night">
          <Leaf className="h-7 w-7" aria-hidden />
        </span>
        <p className="font-display text-2xl font-black">{EVENT_CONFIG.store}</p>
        <a
          href={`https://wa.me/${EVENT_CONFIG.whatsappNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 font-extrabold text-night active:scale-95"
        >
          <MessageCircle className="h-5 w-5" aria-hidden /> Falar com a Glen no WhatsApp
        </a>
        <p className="max-w-md text-sm text-white/50">
          Produtos oficiais Pokémon TCG. Pokémon é marca de seus respectivos proprietários.
        </p>
      </div>
    </footer>
  );
}
