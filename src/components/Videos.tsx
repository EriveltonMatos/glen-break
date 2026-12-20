import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Leaf, Play } from 'lucide-react';
import { SLOTS, VIDEO_URLS } from '../data/breakData';
import { pad } from '../lib/utils';
import { parseVideo, type VideoSource } from '../lib/video';
import Section from './Section';

function Player({ video, title, number, isActive }: { video: VideoSource | null; title: string; number: number; isActive: boolean }) {
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!isActive) setPlaying(false);
  }, [isActive]);

  if (!video) {
    return (
      <div className="relative flex h-full flex-col items-center justify-center gap-2 overflow-hidden bg-gradient-to-br from-moss to-night text-white/70">
        <span className="absolute font-display text-[9rem] font-black leading-none text-white/5">{pad(number)}</span>
        <Play className="relative h-10 w-10" aria-hidden />
        <p className="relative text-sm font-bold">Vídeo em breve</p>
      </div>
    );
  }

  if (video.kind === 'youtube') {
    return playing ? (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
        title={title}
        allow="autoplay; encrypted-media; picture-in-picture"
        allowFullScreen
        className="h-full w-full"
      />
    ) : (
      <button type="button" onClick={() => setPlaying(true)} className="relative h-full w-full" aria-label={`Assistir: ${title}`}>
        <img src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`} alt="" loading="lazy" className="h-full w-full object-cover" />
        <span className="absolute inset-0 flex items-center justify-center bg-night/30">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gold text-night shadow-lg">
            <Play className="h-7 w-7 translate-x-0.5 fill-current" aria-hidden />
          </span>
        </span>
      </button>
    );
  }

  if (video.kind === 'file') {
    return <video src={video.src} controls preload="none" className="h-full w-full object-cover" />;
  }

  return (
    <a
      href={video.href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex h-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-moss to-night font-bold text-gold"
    >
      <ExternalLink className="h-8 w-8" aria-hidden /> Assistir vídeo
    </a>
  );
}

export default function Videos() {
  const trackRef = useRef<HTMLUListElement>(null);
  const chipsRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const last = SLOTS.length - 1;

  // começa com o primeiro vídeo centralizado
  useEffect(() => {
    const track = trackRef.current;
    const el = track?.children[0] as HTMLElement | undefined;
    if (track && el) track.scrollLeft = el.offsetLeft - (track.clientWidth - el.clientWidth) / 2;
  }, []);

  const goTo = (i: number) => {
    const track = trackRef.current;
    const el = track?.children[i] as HTMLElement | undefined;
    if (!track || !el) return;
    track.scrollTo({ left: el.offsetLeft - (track.clientWidth - el.clientWidth) / 2, behavior: 'smooth' });
  };

  // descobre qual slide está no centro enquanto o usuário rola/arrasta
  const onScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const center = track.scrollLeft + track.clientWidth / 2;
    let best = 0;
    let bestDist = Infinity;
    Array.from(track.children).forEach((child, i) => {
      const el = child as HTMLElement;
      const dist = Math.abs(el.offsetLeft + el.clientWidth / 2 - center);
      if (dist < bestDist) {
        bestDist = dist;
        best = i;
      }
    });
    setActive(best);
  };

  // mantém o número ativo visível na tira de números
  useEffect(() => {
    const box = chipsRef.current;
    const chip = box?.children[active] as HTMLElement | undefined;
    if (!box || !chip) return;
    box.scrollTo({ left: chip.offsetLeft - (box.clientWidth - chip.clientWidth) / 2, behavior: 'smooth' });
  }, [active]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') goTo(Math.min(last, active + 1));
    if (e.key === 'ArrowLeft') goTo(Math.max(0, active - 1));
  };

  const arrow =
    'flex h-12 w-12 items-center justify-center rounded-full border-2 border-night bg-night text-leaf transition active:scale-90 disabled:opacity-30';

  return (
    <Section
      id="videos"
      theme="leaf"
      edge="zigzag"
      title="Vídeos das aberturas"
      subtitle="A nossa reação a cada abertura, na ordem dos números. Os vídeos entram aqui conforme o break acontece."
      decoration={
        <Leaf
          className="pointer-events-none absolute -left-4 bottom-10 hidden h-52 w-52 origin-bottom animate-sway text-night/10 lg:block"
          strokeWidth={1}
          aria-hidden
        />
      }
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <p className="font-display text-2xl font-black tabular-nums">
          {pad(active + 1)} <span className="text-night/50">/ {pad(SLOTS.length)}</span>
        </p>
        <div className="flex gap-2">
          <button type="button" className={arrow} onClick={() => goTo(active - 1)} disabled={active === 0} aria-label="Vídeo anterior">
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button type="button" className={arrow} onClick={() => goTo(active + 1)} disabled={active === last} aria-label="Próximo vídeo">
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      </div>

      <div className="-mx-4 sm:mx-0">
        <ul
          ref={trackRef}
          onScroll={onScroll}
          onKeyDown={onKeyDown}
          tabIndex={0}
          role="region"
          aria-roledescription="carrossel"
          aria-label="Vídeos das aberturas"
          className="relative flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [scrollbar-width:none] before:w-[9%] before:shrink-0 before:content-[''] after:w-[9%] after:shrink-0 after:content-[''] sm:before:w-[22%] sm:after:w-[22%] lg:before:w-[31%] lg:after:w-[31%] [&::-webkit-scrollbar]:hidden"
        >
          {SLOTS.map((s, i) => {
            const url = VIDEO_URLS[s.number];
            const isActive = i === active;
            const title = `Abertura do número ${pad(s.number)}`;
            return (
              <li
                key={s.number}
                onClick={() => !isActive && goTo(i)}
                className={`w-[82%] shrink-0 snap-center transition-all duration-300 sm:w-[56%] lg:w-[38%] ${
                  isActive ? 'scale-100 opacity-100' : 'scale-[0.9] cursor-pointer opacity-55'
                }`}
              >
                <article className={`overflow-hidden rounded-2xl bg-night text-white shadow-[0_14px_0_-6px_rgba(11,31,20,0.25)] ${isActive ? '' : 'pointer-events-none'}`}>
                  <div className="aspect-video bg-night">
                    <Player video={url ? parseVideo(url) : null} title={title} number={s.number} isActive={isActive} />
                  </div>
                  <div className="flex items-center gap-3 p-3">
                    <span className="flex h-10 w-10 shrink-0 -skew-x-6 items-center justify-center bg-gold font-display text-lg font-black text-night">
                      {pad(s.number)}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-bold leading-tight">{title}</h3>
                      <p className="truncate text-sm text-white/60">{s.participantName ?? 'Participante a confirmar'}</p>
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </div>

      <div ref={chipsRef} className="relative mt-3 flex gap-1.5 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" aria-label="Ir para o vídeo do número">
        {SLOTS.map((s, i) => (
          <button
            key={s.number}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Ir para o vídeo ${pad(s.number)}`}
            aria-current={i === active ? 'true' : undefined}
            className={`relative h-10 w-10 shrink-0 rounded-lg font-display text-sm font-black transition ${
              i === active ? 'bg-night text-leaf' : 'bg-night/15 text-night hover:bg-night/30'
            }`}
          >
            {pad(s.number)}
            {VIDEO_URLS[s.number] && <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-ruby" aria-hidden />}
          </button>
        ))}
      </div>
    </Section>
  );
}
