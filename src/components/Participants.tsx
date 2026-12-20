import { Check, CheckCircle2, Plus } from 'lucide-react';
import type { Slot } from '../data/breakData';
import { pad } from '../lib/utils';
import Section from './Section';

interface Props {
  slots: Slot[];
  selected: number[];
  onToggle: (n: number, el: HTMLElement) => void;
}

const rowBase = 'flex w-full items-center gap-3 rounded-2xl border-2 p-2 pr-4 text-left';
const badgeBase = 'flex h-14 w-14 shrink-0 items-center justify-center rounded-xl font-display text-2xl font-black';

function Row({ slot, isSelected, onToggle }: { slot: Slot; isSelected: boolean; onToggle: (el: HTMLElement) => void }) {
  const label = pad(slot.number);

  if (slot.status === 'paid') {
    return (
      <div className={`${rowBase} border-leaf bg-leaf/15`}>
        <span className={`${badgeBase} bg-leaf text-night`}>{label}</span>
        <div className="min-w-0 flex-1">
          <p className="truncate font-bold">{slot.participantName ?? 'Participante'}</p>
          <p className="flex items-center gap-1 text-xs font-bold text-leaf-light">
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden /> Confirmado
          </p>
        </div>
      </div>
    );
  }

  if (slot.status === 'reserved') {
    return (
      <div className={`${rowBase} border-dashed border-gold/70 bg-gold/10`}>
        <span className={`${badgeBase} bg-gold/20 text-gold`}>{label}</span>
        <div className="min-w-0 flex-1">
          <p className="truncate font-bold">{slot.participantName ?? 'Reservado'}</p>
        </div>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={(e) => onToggle(e.currentTarget)}
      aria-pressed={isSelected}
      className={`${rowBase} transition active:scale-[0.98] ${
        isSelected ? 'border-gold bg-gold text-night' : 'border-white/20 bg-night-soft hover:border-leaf'
      }`}
    >
      <span className={`${badgeBase} ${isSelected ? 'bg-night text-gold' : 'bg-white/10 text-leaf-light'}`}>{label}</span>
      <div className="min-w-0 flex-1">
        <p className="font-bold">{isSelected ? 'Selecionado' : 'Disponível'}</p>
        <p className={`text-xs ${isSelected ? 'text-night/75' : 'text-white/60'}`}>
          {isSelected ? 'Toque para remover' : 'Toque para escolher'}
        </p>
      </div>
      {isSelected ? <Check className="h-6 w-6 shrink-0" aria-hidden /> : <Plus className="h-6 w-6 shrink-0 text-leaf" aria-hidden />}
    </button>
  );
}

export default function Participants({ slots, selected, onToggle }: Props) {
  const paid = slots.filter((s) => s.status === 'paid').length;
  const reserved = slots.filter((s) => s.status === 'reserved').length;
  const free = slots.length - paid - reserved;

  return (
    <Section
      id="participantes"
      theme="forest"
      edge="scallop"
      title="Participantes"
      subtitle="Escolha um ou mais números livres. A lista é atualizada pela Glen a cada pagamento confirmado."
      backdrop={
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.07)_1px,transparent_1px)] [background-size:22px_22px]"
          aria-hidden
        />
      }
    >
      <div className="mb-5 flex flex-wrap gap-2 text-sm font-bold">
        <span className="rounded-full bg-leaf/20 px-3 py-1 text-leaf-light">{paid} confirmados</span>
        <span className="rounded-full bg-white/10 px-3 py-1">{free} livres</span>
      </div>

      <ul className="columns-1 gap-3 md:columns-2">
        {slots.map((slot) => (
          <li key={slot.number} className="mb-2.5 break-inside-avoid">
            <Row slot={slot} isSelected={selected.includes(slot.number)} onToggle={(el) => onToggle(slot.number, el)} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
