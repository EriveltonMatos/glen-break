/**
 * ============================================================
 *  ARQUIVO CENTRAL DE CONFIGURAÇÃO — é só AQUI que você mexe.
 * ============================================================
 *  1. Edite EVENT_CONFIG (valor, WhatsApp, PIX, textos).
 *  2. Atualize SLOTS conforme as pessoas reservam/pagam.
 *  3. Salve, faça commit e push: a Vercel publica sozinha.
 */

// ---------- Tipos (não precisa mexer) ----------
export type SlotStatus = 'available' | 'reserved' | 'paid';

export interface Slot {
  number: number;
  status: SlotStatus;
  /** Nome ou @ do participante. Em 'reserved' pode ser parcial (ex.: 'Mar***'). */
  participantName?: string;
}

export interface Prize {
  id: number;
  name: string;
  /** Caminho da foto do prêmio (arquivo dentro de public/prizes/) */
  image: string;
  /** true = prêmio bônus da GlenTCG (ganha um selo na tela) */
  bonus?: boolean;
}

// ---------- Configuração do evento ----------
export const EVENT_CONFIG = {
  title: 'BREAK DE NATAL',
  subtitle: 'Ultra Premium Collection do Espeon 30th',
  store: 'GlenTCG',

  /** Valor de cada cota, em reais */
  pricePerSlot: 100,

  /** WhatsApp da Glenda: só números, com 55 + DDD + número */
  whatsappNumber: '5585991497142',

  /** Chave PIX exibida e copiada no modal */
  pixKey: 'COLOQUE-A-CHAVE-PIX-AQUI',

  /** Imagem do topo do site (arquivo dentro da pasta public/) */
  bannerPath: '/banner-break-natal.jpg',

  /** Texto de frete / cofre (revise com as regras reais da loja) */
  shippingRule:
    'O frete é por conta do comprador. Se preferir, você pode optar pelo Cofre gratuito da GlenTCG: seus itens ficam guardados com a loja até você pedir o envio.',

  /**
   * Na tela /sorteio, entram na urna só as cotas 'paid'.
   * Troque para true se quiser incluir também as 'reserved'.
   */
  drawIncludesReserved: false,
};

// ---------- Prêmios extras (ordem = número do prêmio) ----------
/**
 * Foto de cada prêmio: public/prizes/premio-01.png ... premio-10.png
 * (veja public/prizes/LEIA-ME.txt). Enquanto o arquivo não existir, o site
 * mostra um aviso no lugar da imagem. Para usar .jpg/.webp, troque a extensão aqui.
 */
const prizeImage = (id: number) => `/prizes/premio-${String(id).padStart(2, '0')}.png`;

export const PRIZES: Prize[] = [
  { id: 1, name: 'Promo Foil Pikachu ex (Futurista — Day Edition)', image: prizeImage(1) },
  { id: 2, name: 'Promo Foil Espeon ex (30th Anniversary)', image: prizeImage(2) },
  { id: 3, name: 'Playmat Exclusivo Espeon & Pikachu', image: prizeImage(3) },
  { id: 4, name: 'Moeda Metálica Espeon + 6 Dados Contadores', image: prizeImage(4) },
  { id: 5, name: 'Deck Box Exclusiva Espeon Day', image: prizeImage(5) },
  { id: 6, name: 'Pacote com 65 Sleeves Temáticos', image: prizeImage(6) },
  { id: 7, name: 'Caixa Colecionável Rígida da UPC + Minilata Espeon', image: prizeImage(7) },
  { id: 8, name: 'Fichário Coleção 30 Anos Copag', image: prizeImage(8), bonus: true },
  { id: 9, name: 'Triple Pack 30 Anos Copag', image: prizeImage(9), bonus: true },
  { id: 10, name: 'Booster Especial Classic Collection (3 cartas)', image: prizeImage(10) },
];

// ---------- Passo a passo exibido na página ----------
export const STEPS: { title: string; text: string }[] = [
  {
    title: 'Escolha seus números',
    text: 'Na lista de participantes, toque nos números livres que você quer. Pode escolher mais de um.',
  },
  {
    title: 'Pague o PIX e envie o comprovante',
    text: 'Informe seu nome ou @ do TikTok, copie a chave PIX e mande o pedido pelo WhatsApp da Glen.',
  },
  {
    title: 'Acompanhe a abertura',
    text: 'Quando a Glen confirmar o pagamento, seu número aparece como confirmado na lista. Depois é só assistir.',
  },
];

// ---------- Regras exibidas na página ----------
export const RULES: { title: string; text: string }[] = [
  {
    title: 'Abertura em ordem numérica',
    text: 'A abertura acontece ao vivo, seguindo a ordem dos números, do 01 ao 29.',
  },
  {
    title: 'Número sorteado sai da urna',
    text: 'Os 10 prêmios extras são sorteados ao vivo. Quando um número ganha, ele sai da urna e não concorre aos prêmios seguintes. Os outros números do mesmo comprador continuam valendo.',
  },
  {
    title: 'Frete e cofre',
    text: EVENT_CONFIG.shippingRule,
  },
];

// ---------- As 29 cotas ----------
/**
 * Como atualizar (troque a linha da cota):
 *
 *   { number: 3,  status: 'reserved', participantName: 'Mar***' },   // reservou, aguardando PIX
 *   { number: 7,  status: 'paid',     participantName: '@joaozinho' }, // PIX confirmado
 *
 * Volte para livre assim:  { number: 3, status: 'available' },
 */
export const SLOTS: Slot[] = [
  { number: 1, status: 'available' },
  { number: 2, status: 'available' },
  { number: 3, status: 'paid', participantName: '@Glen' },
  { number: 4, status: 'available' },
  { number: 5, status: 'available' },
  { number: 6, status: 'paid', participantName: '@Samuel' },
  { number: 7, status: 'available' }, 
  { number: 8, status: 'available' },
  { number: 9, status: 'paid', participantName: '@Sra.Baruc' },
  { number: 10, status: 'available' },
  { number: 11, status: 'available' },
  { number: 12, status: 'available' },
  { number: 13, status: 'available' },
  { number: 14, status: 'available' },
  { number: 15, status: 'available' },
  { number: 16, status: 'available' },
  { number: 17, status: 'paid', participantName: '@Erivelton' },
  { number: 18, status: 'available' },
  { number: 19, status: 'available' },
  { number: 20, status: 'available' },
  { number: 21, status: 'available' },
  { number: 22, status: 'available' },
  { number: 23, status: 'available' },
  { number: 24, status: 'available' },
  { number: 25, status: 'available' },
  { number: 26, status: 'available' },
  { number: 27, status: 'paid', participantName: '@Baruc' },
  { number: 28, status: 'available' },
  { number: 29, status: 'available' },
];

// ---------- Vídeos das aberturas ----------
/**
 * Cole aqui o link do vídeo de cada número, assim:
 *
 *   7: 'https://www.youtube.com/watch?v=XXXXXXXXXXX',   // YouTube (aparece embutido)
 *   8: '/videos/abertura-08.mp4',                       // arquivo em public/videos/
 *   9: 'https://www.tiktok.com/@Glentcg/video/123',     // outro site (vira botão "Assistir")
 *
 * Número sem link fica como "Vídeo em breve".
 */
export const VIDEO_URLS: Record<number, string> = {
  // 1: 'https://www.youtube.com/watch?v=XXXXXXXXXXX',
};
