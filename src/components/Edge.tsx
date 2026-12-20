export type Shape = 'wave' | 'slant' | 'scallop' | 'zigzag' | 'pines';

function pathFor(shape: Exclude<Shape, 'scallop'>): string {
  switch (shape) {
    case 'wave':
      return 'M0,50 C180,100 360,0 540,40 C720,80 900,10 1080,40 C1260,70 1350,30 1440,50 L1440,100 L0,100 Z';
    case 'slant':
      return 'M0,100 L1440,0 L1440,100 Z';
    case 'zigzag': {
      let d = 'M0,100';
      for (let i = 0; i <= 36; i++) d += ` L${i * 40},${i % 2 ? 25 : 100}`;
      return d + ' L1440,100 Z';
    }
    case 'pines': {
      let d = 'M0,100';
      for (let i = 0; i < 30; i++) {
        const x = i * 48;
        const top = 100 - (40 + ((i * 37) % 5) * 12);
        d += ` L${x},100 L${x + 24},${top} L${x + 48},100`;
      }
      return d + ' L1440,100 Z';
    }
  }
}

/** Desenha o recorte usando a cor atual do texto (currentColor). */
export default function Edge({ shape }: { shape: Shape }) {
  if (shape === 'scallop') return <div className="edge-scallop" aria-hidden />;
  return (
    <svg viewBox="0 0 1440 100" preserveAspectRatio="none" className="block h-10 w-full fill-current sm:h-16" aria-hidden>
      <path d={pathFor(shape)} />
    </svg>
  );
}
