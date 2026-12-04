import { site } from '../content/site';

/** Link `wa.me` com a mensagem já preenchida. */
export function whatsappLink(message: string = site.whatsapp.defaultMessage): string {
  return `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(message)}`;
}
