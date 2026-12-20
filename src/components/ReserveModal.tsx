import { useEffect, useState } from 'react';
import { Check, Copy, Send, X } from 'lucide-react';
import { EVENT_CONFIG } from '../data/breakData';
import { brl, copyText, pad } from '../lib/utils';
import { bigCelebration } from '../lib/fx';
import { buildOrderMessage, buildWhatsAppUrl } from '../lib/whatsapp';

interface Props {
  numbers: number[];
  onClose: () => void;
}

export default function ReserveModal({ numbers, onClose }: Props) {
  const [name, setName] = useState('');
  const [error, setError] = useState(false);
  const [copied, setCopied] = useState(false);
  const total = numbers.length * EVENT_CONFIG.pricePerSlot;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const handleCopy = async () => {
    if (await copyText(EVENT_CONFIG.pixKey)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleSend = () => {
    const clean = name.trim();
    if (!clean) {
      setError(true);
      return;
    }
    bigCelebration();
    window.open(buildWhatsAppUrl(buildOrderMessage(numbers, clean)), '_blank', 'noopener');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-0 sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={(e) => e.stopPropagation()}
        className="max-h-[92vh] w-full max-w-md overflow-y-auto rounded-t-3xl border border-leaf bg-night-soft p-5 sm:rounded-3xl"
      >
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <h2 id="modal-title" className="font-display text-2xl font-extrabold">
              Quase lá!
            </h2>
            <p className="text-sm text-white/80">
              Números {numbers.map(pad).join(', ')} •{' '}
              <span className="font-bold text-gold">{brl(total)}</span>
            </p>
          </div>
          <button type="button" onClick={onClose} aria-label="Fechar" className="rounded-full p-2 hover:bg-white/10">
            <X className="h-5 w-5" />
          </button>
        </div>

        <label htmlFor="buyer-name" className="mb-1 block text-sm font-bold">
          Seu nome ou @ do TikTok
        </label>
        <input
          id="buyer-name"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            setError(false);
          }}
          autoFocus
          autoComplete="name"
          placeholder="Ex.: Maria ou @maria.tcg"
          className={`mb-1 w-full rounded-xl border-2 bg-night px-4 py-3 text-base outline-none ${
            error ? 'border-ruby' : 'border-leaf/60 focus:border-gold'
          }`}
        />
        {error && <p className="mb-2 text-sm font-bold text-[#ff6b81]">Digite seu nome ou @ para continuar.</p>}


        <p className="mb-2 text-sm text-white/80">2. Envie o pedido pelo WhatsApp:</p>
        <button
          type="button"
          onClick={handleSend}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-4 py-4 text-lg font-extrabold text-night shadow-lg active:scale-95"
        >
          <Send className="h-6 w-6" aria-hidden />
          Enviar Pedido para a Glen
        </button>
      </div>
    </div>
  );
}
