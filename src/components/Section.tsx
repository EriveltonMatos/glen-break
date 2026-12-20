import type { ReactNode } from 'react';
import Edge, { type Shape } from './Edge';

export type Theme = 'forest' | 'cream' | 'moss' | 'leaf';

/** Cada seção tem a sua cor e o seu recorte no topo. */
export const THEMES: Record<Theme, { bg: string; fg: string; sub: string; shape: string; tag: string }> = {
  forest: {
    bg: 'bg-night',
    fg: 'text-white',
    sub: 'text-white/70',
    shape: 'text-night',
    tag: 'bg-gold text-night shadow-[4px_4px_0_#D90429]',
  },
  cream: {
    bg: 'bg-cream',
    fg: 'text-night',
    sub: 'text-night/70',
    shape: 'text-cream',
    tag: 'bg-night text-cream shadow-[4px_4px_0_#8FDC57]',
  },
  moss: {
    bg: 'bg-moss',
    fg: 'text-white',
    sub: 'text-white/75',
    shape: 'text-moss',
    tag: 'bg-cream text-night shadow-[4px_4px_0_#FFD60A]',
  },
  leaf: {
    bg: 'bg-leaf',
    fg: 'text-night',
    sub: 'text-night/75',
    shape: 'text-leaf',
    tag: 'bg-night text-leaf shadow-[4px_4px_0_#D90429]',
  },
};

interface Props {
  id: string;
  title: string;
  subtitle?: string;
  theme: Theme;
  /** formato do recorte no topo da seção */
  edge: Shape;
  /** camada decorativa atrás do conteúdo (brilhos, padrões) */
  backdrop?: ReactNode;
  /** elementos decorativos dentro da área de conteúdo */
  decoration?: ReactNode;
  children: ReactNode;
}

export default function Section({ id, title, subtitle, theme, edge, backdrop, decoration, children }: Props) {
  const t = THEMES[theme];
  return (
    <section id={id} className={`relative scroll-mt-20 ${t.bg} ${t.fg}`}>
      <div className={`pointer-events-none absolute bottom-[calc(100%-1px)] left-0 w-full ${t.shape}`}>
        <Edge shape={edge} />
      </div>
      {backdrop}
      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:py-20">
        {decoration}
        <header className="relative mb-8 sm:mb-10">
          <h2 className={`inline-block -skew-x-6 px-4 py-1.5 font-display text-2xl font-black sm:text-4xl ${t.tag}`}>
            {title}
          </h2>
          {subtitle && <p className={`mt-4 max-w-2xl ${t.sub}`}>{subtitle}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}
