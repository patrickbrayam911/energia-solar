import { describe, expect, it } from 'vitest';
import { joinBase } from './url';
import { whatsappLink } from './whatsapp';

describe('joinBase()', () => {
  it('prefixa o base do GitHub Pages', () => {
    expect(joinBase('/energia-solar', '#simulador')).toBe('/energia-solar/#simulador');
    expect(joinBase('/energia-solar/', '/favicon.svg')).toBe('/energia-solar/favicon.svg');
    expect(joinBase('/energia-solar')).toBe('/energia-solar/');
    expect(joinBase('/', '#inicio')).toBe('/#inicio');
  });
});

describe('whatsappLink()', () => {
  it('usa o número fictício e codifica a mensagem', () => {
    expect(whatsappLink('Olá! Teste')).toBe('https://wa.me/5500000000000?text=Ol%C3%A1!%20Teste');
  });
});
