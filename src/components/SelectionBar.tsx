import { MessageCircle, X } from 'lucide-react';
import { brl } from '../lib/utils';

interface Props {
  count: number;
  total: number;
  onConfirm: () => void;
  onClear: () => void;
}

export default function SelectionBar({ count, total, onConfirm, onClear }: Props) {
  if (count === 0) return null;

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t-2 border-gold bg-night/95 backdrop-blur"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-3 gap-y-2 px-4 py-3 sm:flex-nowrap">
        <button
          type="button"
          onClick={onClear}
          aria-label="Limpar seleção"
          className="rounded-full p-2 text-white/70 hover:bg-white/10"
        >
          <X className="h-5 w-5" />
        </button>
        <p className="min-w-0 flex-1 text-sm font-bold leading-tight sm:text-base">
          {count} número(s) selecionado(s) • Total: <span className="text-gold">{brl(total)}</span>
        </p>
        <button
          type="button"
          onClick={onConfirm}
          className="flex w-full shrink-0 items-center justify-center gap-2 rounded-full bg-gold px-4 py-3 sm:w-auto text-sm font-extrabold text-night shadow-lg active:scale-95 sm:px-6"
        >
          <MessageCircle className="h-5 w-5" aria-hidden />
          Garantir no WhatsApp
        </button>
      </div>
    </div>
  );
}
