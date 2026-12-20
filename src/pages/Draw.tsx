import { useEffect, useMemo, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { Link } from 'react-router-dom';
import { ArrowDownWideNarrow, ArrowLeft, ArrowUpNarrowWide, Check, Copy, FlaskConical, RotateCcw, Trophy } from 'lucide-react';
import { EVENT_CONFIG, PRIZES, SLOTS } from '../data/breakData';
import { copyText, pad, secureRandomInt } from '../lib/utils';

interface Participant {
  number: number;
  name: string;
}

interface DrawResult {
  prizeId: number;
  number: number;
  name: string;
  at: string; // data/hora ISO (auditoria)
}

interface DrawState {
  order: 'desc' | 'asc'; // desc = do 10º para o 1º
  simulation: boolean;
  results: DrawResult[];
}

const STORAGE_KEY = 'Glentcg-sorteio-v1';
const ROLL_MS = 3000;
const INITIAL: DrawState = { order: 'desc', simulation: false, results: [] };

function loadState(): DrawState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL;
    return { ...INITIAL, ...(JSON.parse(raw) as Partial<DrawState>) };
  } catch {
    return INITIAL;
  }
}

function celebrate() {
  const colors = ['#FFD60A', '#8FDC57', '#D90429', '#10B981', '#FFFFFF'];
  const shoot = (x: number, angle: number) =>
    confetti({ particleCount: 90, spread: 70, angle, origin: { x, y: 0.7 }, colors, disableForReducedMotion: true });
  shoot(0.1, 60);
  shoot(0.9, 120);
  setTimeout(() => confetti({ particleCount: 140, spread: 100, origin: { y: 0.5 }, colors, disableForReducedMotion: true }), 250);
}

export default function Draw() {
  const [state, setState] = useState<DrawState>(loadState);
  const [rolling, setRolling] = useState(false);
  const [display, setDisplay] = useState<number | null>(null);
  const [countdown, setCountdown] = useState(3);
  const [drawingPrizeId, setDrawingPrizeId] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const timers = useRef<{ tick?: number; end?: number }>({});

  // Salva o progresso a cada mudança
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* sem localStorage: segue sem salvar */
    }
  }, [state]);

  // Limpa timers se sair da página
  useEffect(
    () => () => {
      window.clearInterval(timers.current.tick);
      window.clearTimeout(timers.current.end);
    },
    [],
  );

  const participants: Participant[] = useMemo(() => {
    const list: Participant[] = [];
    for (const s of SLOTS) {
      const counts =
        s.status === 'paid' || (s.status === 'reserved' && EVENT_CONFIG.drawIncludesReserved);
      if (counts) list.push({ number: s.number, name: s.participantName?.trim() || 'Sem nome' });
      else if (state.simulation) list.push({ number: s.number, name: `Simulado ${pad(s.number)}` });
    }
    return list;
  }, [state.simulation]);

  const wonNumbers = new Set(state.results.map((r) => r.number));
  const remaining = participants.filter((p) => !wonNumbers.has(p.number));
  const sequence = state.order === 'desc' ? [...PRIZES].reverse() : PRIZES;
  const nextPrize = sequence[state.results.length];
  const lastResult = state.results[state.results.length - 1];
  const finished = state.results.length >= PRIZES.length;
  const canDraw = !rolling && !finished && remaining.length > 0 && !!nextPrize;
  const locked = state.results.length > 0 || rolling;

  const prizeName = (id: number) => PRIZES.find((p) => p.id === id)?.name ?? '';
  const stagePrize = rolling && drawingPrizeId ? drawingPrizeId : nextPrize?.id;
  const shownNumber = rolling ? display : (lastResult?.number ?? null);

  const startDraw = () => {
    if (!canDraw || !nextPrize) return;
    const winner = remaining[secureRandomInt(remaining.length)]; // sorteio real, definido agora
    const prize = nextPrize;
    const startedAt = Date.now();

    setRolling(true);
    setDrawingPrizeId(prize.id);
    setCountdown(3);

    timers.current.tick = window.setInterval(() => {
      setDisplay(remaining[secureRandomInt(remaining.length)].number);
      setCountdown(Math.max(1, Math.ceil((ROLL_MS - (Date.now() - startedAt)) / 1000)));
    }, 70);

    timers.current.end = window.setTimeout(() => {
      window.clearInterval(timers.current.tick);
      setDisplay(winner.number);
      setRolling(false);
      setDrawingPrizeId(null);
      setState((prev) => ({
        ...prev,
        results: [
          ...prev.results,
          { prizeId: prize.id, number: winner.number, name: winner.name, at: new Date().toISOString() },
        ],
      }));
      celebrate();
    }, ROLL_MS);
  };

  const reset = () => {
    if (!window.confirm('Resetar o sorteio? Todos os resultados serão apagados.')) return;
    window.clearInterval(timers.current.tick);
    window.clearTimeout(timers.current.end);
    setRolling(false);
    setDisplay(null);
    setState((prev) => ({ ...INITIAL, order: prev.order, simulation: prev.simulation }));
  };

  const copyResults = async () => {
    const sorted = [...state.results].sort((a, b) => a.prizeId - b.prizeId);
    const lines = sorted.map((r) => `🎁 ${r.prizeId}. ${prizeName(r.prizeId)}\n   ➜ Nº ${pad(r.number)} — ${r.name}`);
    const text = [
      `🎄 ${EVENT_CONFIG.title} — ${EVENT_CONFIG.subtitle}`,
      `Resultado do sorteio dos prêmios extras (${EVENT_CONFIG.store})`,
      ...(state.simulation ? ['⚠️ SIMULAÇÃO — não vale como resultado oficial'] : []),
      '',
      ...lines,
      '',
      'Sorteio feito ao vivo com aleatoriedade criptográfica (window.crypto.getRandomValues).',
    ].join('\n');
    if (await copyText(text)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const setOrder = (order: DrawState['order']) => !locked && setState((p) => ({ ...p, order }));
  const toggleSim = () => !locked && setState((p) => ({ ...p, simulation: !p.simulation }));

  const segment = (active: boolean) =>
    `flex flex-1 items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-bold transition ${
      active ? 'bg-leaf text-night' : 'bg-night text-white/70'
    } ${locked ? 'cursor-not-allowed opacity-60' : ''}`;

  return (
    <main className="mx-auto max-w-4xl space-y-6 px-4 pb-16 pt-5">
      <Link to="/" className="inline-flex items-center gap-1.5 text-sm font-bold text-leaf-light hover:text-gold">
        <ArrowLeft className="h-4 w-4" aria-hidden /> Voltar ao site
      </Link>
      <div>
        <h1 className="font-display text-3xl font-extrabold sm:text-4xl">Sorteio dos prêmios extras</h1>
        <p className="text-leaf-light">{EVENT_CONFIG.title} • {EVENT_CONFIG.subtitle}</p>
      </div>

      {state.simulation && (
        <p className="rounded-xl border border-gold bg-gold/15 px-4 py-2 text-sm font-bold text-gold">
          Modo simulação ligado: as cotas livres entram com nomes fictícios. Este resultado não é oficial.
        </p>
      )}

      {/* Controles */}
      <section className="grid gap-3 rounded-2xl border border-leaf/40 bg-night-soft p-4 sm:grid-cols-2" aria-label="Configurações do sorteio">
        <div>
          <p className="mb-1.5 text-sm font-bold">Ordem dos prêmios</p>
          <div className="flex gap-2">
            <button type="button" disabled={locked} aria-pressed={state.order === 'desc'} onClick={() => setOrder('desc')} className={segment(state.order === 'desc')}>
              <ArrowDownWideNarrow className="h-4 w-4" aria-hidden /> Do 10º ao 1º
            </button>
            <button type="button" disabled={locked} aria-pressed={state.order === 'asc'} onClick={() => setOrder('asc')} className={segment(state.order === 'asc')}>
              <ArrowUpNarrowWide className="h-4 w-4" aria-hidden /> Do 1º ao 10º
            </button>
          </div>
        </div>
        <div>
          <p className="mb-1.5 text-sm font-bold">Participantes na urna</p>
          <button type="button" disabled={locked} aria-pressed={state.simulation} onClick={toggleSim} className={segment(state.simulation) + ' w-full'}>
            <FlaskConical className="h-4 w-4" aria-hidden />
            {state.simulation ? 'Simulação ligada' : 'Só cotas pagas (oficial)'}
          </button>
        </div>
        {locked && <p className="text-xs text-white/60 sm:col-span-2">Para mudar a ordem ou a simulação, resete o sorteio.</p>}
      </section>

      {/* Palco */}
      <section className="rounded-3xl border-2 border-gold bg-gradient-to-b from-moss to-night-soft p-6 text-center shadow-[0_0_50px_rgba(143,220,87,0.3)]">
        {finished && !rolling ? (
          <p className="font-display text-2xl font-extrabold text-gold">Sorteio concluído! 🎄</p>
        ) : stagePrize ? (
          <>
            <p className="text-sm text-leaf-light">{rolling ? 'Sorteando agora' : 'Próximo prêmio'} • prêmio {stagePrize} de {PRIZES.length}</p>
            <p className="mx-auto mt-1 max-w-xl font-display text-xl font-extrabold sm:text-3xl">{prizeName(stagePrize)}</p>
          </>
        ) : null}

        <div
          className={`mx-auto my-5 flex h-48 w-48 items-center justify-center rounded-full border-4 sm:h-60 sm:w-60 ${
            rolling ? 'border-leaf-light bg-leaf/20' : 'border-gold bg-night'
          }`}
          aria-live="polite"
        >
          <span className="font-display text-7xl font-extrabold tabular-nums sm:text-8xl">
            {shownNumber !== null ? pad(shownNumber) : '--'}
          </span>
        </div>

        {rolling ? (
          <p className="font-display text-4xl font-extrabold text-gold" aria-label={`Revelando em ${countdown}`}>{countdown}</p>
        ) : lastResult ? (
          <p className="text-lg">
            <span className="text-white/70">Prêmio {lastResult.prizeId} foi para </span>
            <span className="font-extrabold text-gold">Nº {pad(lastResult.number)} — {lastResult.name}</span>
          </p>
        ) : (
          <p className="text-white/70">Aperte o botão para sortear o primeiro prêmio.</p>
        )}

        <button
          type="button"
          onClick={startDraw}
          disabled={!canDraw}
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-gold px-8 py-4 font-display text-xl font-extrabold text-night shadow-lg transition active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Trophy className="h-6 w-6" aria-hidden />
          {finished ? 'Sorteio finalizado' : nextPrize ? `Sortear prêmio ${nextPrize.id}` : 'Sortear'}
        </button>

        {participants.length === 0 && (
          <p className="mt-4 text-sm font-bold text-[#ff6b81]">
            Nenhuma cota paga em SLOTS. Marque as cotas como 'paid' em breakData.ts ou ligue a simulação.
          </p>
        )}
        {participants.length > 0 && remaining.length === 0 && !finished && (
          <p className="mt-4 text-sm font-bold text-[#ff6b81]">A urna esvaziou antes dos 10 prêmios: há menos números do que prêmios.</p>
        )}
      </section>

      {/* Urna */}
      <section className="space-y-2">
        <h2 className="font-display text-xl font-extrabold">
          Urna: {remaining.length} {remaining.length === 1 ? 'número' : 'números'} concorrendo
        </h2>
        <ul className="flex flex-wrap gap-1.5">
          {participants.map((p) => {
            const won = state.results.find((r) => r.number === p.number);
            return (
              <li
                key={p.number}
                title={won ? `Já ganhou o prêmio ${won.prizeId}` : p.name}
                className={`rounded-lg px-2.5 py-1 text-sm font-bold ${
                  won ? 'bg-white/5 text-white/30 line-through' : 'bg-leaf/30 text-white'
                }`}
              >
                {pad(p.number)}
              </li>
            );
          })}
        </ul>
        <p className="text-xs text-white/60">Números riscados já ganharam e saíram da urna.</p>
      </section>

      {/* Resultados */}
      {state.results.length > 0 && (
        <section className="space-y-3">
          <h2 className="font-display text-xl font-extrabold">Resultados</h2>
          <ol className="space-y-2">
            {state.results.map((r) => (
              <li key={r.prizeId} className="flex items-center gap-3 rounded-2xl border border-leaf/40 bg-night-soft p-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold font-display font-extrabold text-night">{r.prizeId}</span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-white/80">{prizeName(r.prizeId)}</p>
                  <p className="font-bold">
                    Nº {pad(r.number)} — <span className="text-gold">{r.name}</span>
                  </p>
                </div>
                <time className="hidden text-xs text-white/50 sm:block" dateTime={r.at}>
                  {new Date(r.at).toLocaleTimeString('pt-BR')}
                </time>
              </li>
            ))}
          </ol>

          <div className="flex flex-col gap-2 sm:flex-row">
            <button type="button" onClick={copyResults} className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald px-4 py-3 font-extrabold text-white active:scale-95">
              {copied ? <Check className="h-5 w-5" aria-hidden /> : <Copy className="h-5 w-5" aria-hidden />}
              {copied ? 'Copiado!' : 'Copiar resultado completo para WhatsApp'}
            </button>
            <button type="button" onClick={reset} className="flex items-center justify-center gap-2 rounded-xl border-2 border-ruby px-4 py-3 font-bold text-[#ff6b81] hover:bg-ruby/15">
              <RotateCcw className="h-5 w-5" aria-hidden /> Resetar sorteio
            </button>
          </div>
        </section>
      )}
    </main>
  );
}
