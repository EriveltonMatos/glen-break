import confetti from 'canvas-confetti';

let leafShape: ReturnType<typeof confetti.shapeFromText> | undefined;
const getLeaf = () => (leafShape ??= confetti.shapeFromText({ text: '🍃', scalar: 2 }));

/** Pequena explosão de folhinhas saindo do elemento clicado. */
export function leafBurst(el: HTMLElement) {
  const r = el.getBoundingClientRect();
  confetti({
    particleCount: 9,
    spread: 75,
    startVelocity: 16,
    gravity: 0.8,
    ticks: 70,
    scalar: 2,
    shapes: [getLeaf()],
    origin: { x: (r.left + r.width / 2) / window.innerWidth, y: (r.top + r.height / 2) / window.innerHeight },
    disableForReducedMotion: true,
  });
}

/** Festa maior: ao enviar o pedido pelo WhatsApp. */
export function bigCelebration() {
  const colors = ['#FFD60A', '#8FDC57', '#D90429', '#F7F1D0'];
  confetti({ particleCount: 90, spread: 100, origin: { y: 0.7 }, colors, disableForReducedMotion: true });
  confetti({
    particleCount: 24,
    spread: 120,
    scalar: 2,
    shapes: [getLeaf()],
    origin: { y: 0.7 },
    disableForReducedMotion: true,
  });
}
