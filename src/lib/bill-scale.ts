import { BILL } from '../content/simulator';

/**
 * Escala logarítmica do slider da conta: R$ 100–20.000 em 0–1000 posições.
 * Linear, os valores comuns (R$ 200–1.000) ficariam espremidos no começo da barra.
 */
export const SLIDER_STEPS = 1000;
const ratio = Math.log(BILL.max / BILL.min);

export function clampBill(value: number): number {
  if (!Number.isFinite(value)) return BILL.default;
  const stepped = Math.round(value / BILL.step) * BILL.step;
  return Math.min(BILL.max, Math.max(BILL.min, stepped));
}

export function billFromSlider(position: number): number {
  return clampBill(BILL.min * Math.exp((position / SLIDER_STEPS) * ratio));
}

export function sliderFromBill(bill: number): number {
  return Math.round((Math.log(clampBill(bill) / BILL.min) / ratio) * SLIDER_STEPS);
}
