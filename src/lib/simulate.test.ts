import { describe, expect, it } from 'vitest';
import { simulate } from './simulate';
import { money, moneyHundreds, yearsMonths, kwp, integer, percent } from './format';
import type { Region } from '../content/simulator';

// Tabela de docs/SIMULATOR.md → "Casos de teste" (tolerância ±1 na última casa)
const cases: {
  bill: number;
  region: Region;
  monthly: number;
  kwp: number;
  panels: number;
  area: number;
  investment: number;
  payback: number;
  total25: number;
  co2: number;
}[] = [
  { bill: 500, region: 'Sudeste', monthly: 384.63, kwp: 3.97, panels: 7, area: 18.2, investment: 15083, payback: 3.27, total25: 204991, co2: 343 },
  { bill: 250, region: 'Nordeste', monthly: 172.13, kwp: 1.59, panels: 3, area: 7.8, investment: 6027, payback: 2.92, total25: 91736, co2: 153 },
  { bill: 1500, region: 'Sul', monthly: 1234.63, kwp: 14.16, panels: 25, area: 65.0, investment: 53796, payback: 3.63, total25: 658010, co2: 1101 },
];

describe('simulate() — tabela do SIMULATOR.md', () => {
  it.each(cases)('conta R$ $bill · $region', (c) => {
    const r = simulate({ bill: c.bill, region: c.region });
    expect(r.monthlySavings).toBeCloseTo(c.monthly, 1);
    expect(r.systemKwp).toBeCloseTo(c.kwp, 2);
    expect(r.panels).toBe(c.panels);
    expect(r.areaM2).toBeCloseTo(c.area, 1);
    expect(Math.abs(r.investment - c.investment)).toBeLessThanOrEqual(1);
    expect(r.paybackYears).toBeCloseTo(c.payback, 2);
    expect(Math.abs(r.savings25Years - c.total25)).toBeLessThanOrEqual(1);
    expect(Math.abs(r.co2KgYear - c.co2)).toBeLessThanOrEqual(1);
  });

  it('conta abaixo do consumo mínimo não gera economia nem sistema', () => {
    const r = simulate({ bill: 40, region: 'Sul' });
    expect(r.monthlySavings).toBe(0);
    expect(r.panels).toBe(0);
    expect(r.paybackYears).toBe(0);
  });
});

describe('formatação', () => {
  it('saídas do exemplo do SIMULATOR.md (R$ 500, Sudeste)', () => {
    const r = simulate({ bill: 500, region: 'Sudeste' });
    expect(money(r.monthlySavings)).toBe('R$ 385');
    expect(money(r.savings25Years)).toBe('R$ 205 mil');
    expect(yearsMonths(r.paybackYears)).toBe('3 anos e 3 meses');
    expect(kwp(r.systemKwp)).toBe('3,97 kWp');
    expect(integer(r.areaM2)).toBe('18');
    expect(moneyHundreds(r.investment)).toBe('R$ 15.100');
    expect(integer(r.co2KgYear)).toBe('343');
    expect(percent(r.savingsRatio)).toBe('77%');
  });

  it('valores abaixo de 100 mil aparecem inteiros; acima de 1 mi, em milhões', () => {
    expect(money(91736)).toBe('R$ 91.736');
    expect(money(1_234_567)).toBe('R$ 1,2 mi');
  });

  it('anos e meses no singular e sem partes zeradas', () => {
    expect(yearsMonths(1 + 1 / 12)).toBe('1 ano e 1 mês');
    expect(yearsMonths(2)).toBe('2 anos');
    expect(yearsMonths(0.5)).toBe('6 meses');
    expect(yearsMonths(2.99)).toBe('3 anos');
  });
});

import { billFromSlider, clampBill, sliderFromBill } from './bill-scale';

describe('escala do slider da conta', () => {
  it('extremos e ida-e-volta', () => {
    expect(billFromSlider(0)).toBe(100);
    expect(billFromSlider(1000)).toBe(20000);
    for (const bill of [100, 250, 500, 1500, 20000]) {
      expect(Math.abs(billFromSlider(sliderFromBill(bill)) - bill)).toBeLessThanOrEqual(bill * 0.01 + 10);
    }
  });

  it('limita e arredonda para o passo de R$ 10', () => {
    expect(clampBill(37)).toBe(100);
    expect(clampBill(99999)).toBe(20000);
    expect(clampBill(503)).toBe(500);
    expect(clampBill(Number.NaN)).toBe(500);
  });
});
