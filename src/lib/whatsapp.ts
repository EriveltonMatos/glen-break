import { EVENT_CONFIG } from '../data/breakData';
import { brl, pad } from './utils';

export function buildOrderMessage(numbers: number[], name: string): string {
  const list = numbers.map(pad).join(', ');
  const total = brl(numbers.length * EVENT_CONFIG.pricePerSlot);
  return `Olá Glen! Quero garantir os números [${list}] no Break de Natal UPC Espeon Day (Total: ${total}). Meu nome/@: ${name}.`;
}

export function buildWhatsAppUrl(text: string): string {
  return `https://wa.me/${EVENT_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
