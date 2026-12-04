/** Formatação pt-BR das saídas do simulador (docs/SIMULATOR.md → "Saídas exibidas"). */

const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
const int = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 0 });
const dec2 = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/** Espaço normal no lugar do NBSP do Intl (deixa textos e testes previsíveis). */
const clean = (s: string) => s.replace(/ /g, ' ');

/** R$ 385 · R$ 91.736 · R$ 205 mil · R$ 1,2 mi */
export function money(value: number): string {
  if (value >= 1_000_000) {
    return `R$ ${clean(new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 1 }).format(value / 1_000_000))} mi`;
  }
  if (value >= 100_000) return `R$ ${int.format(Math.round(value / 1000))} mil`;
  return clean(brl.format(Math.round(value)));
}

/** Investimento arredondado para a centena: 15.083 → R$ 15.100 */
export function moneyHundreds(value: number): string {
  return money(Math.round(value / 100) * 100);
}

/** 3,27 → "3 anos e 3 meses" */
export function yearsMonths(years: number): string {
  let y = Math.floor(years);
  let m = Math.round((years - y) * 12);
  if (m === 12) {
    y += 1;
    m = 0;
  }
  const yy = y === 1 ? '1 ano' : `${y} anos`;
  const mm = m === 1 ? '1 mês' : `${m} meses`;
  if (y === 0) return mm;
  if (m === 0) return yy;
  return `${yy} e ${mm}`;
}

export const kwp = (value: number) => `${dec2.format(value)} kWp`;
export const integer = (value: number) => int.format(Math.round(value));
export const percent = (ratio: number) => `${Math.round(ratio * 100)}%`;
