import { SIM, type Region } from '../content/simulator';

export interface SimInput {
  /** Valor médio da conta de luz, R$/mês */
  bill: number;
  region: Region;
}

export interface SimResult {
  consumptionKwh: number;
  compensableKwh: number;
  monthlySavings: number;
  /** Fração da conta economizada (0–1) */
  savingsRatio: number;
  systemKwp: number;
  panels: number;
  areaM2: number;
  investment: number;
  paybackYears: number;
  savings25Years: number;
  co2KgYear: number;
}

/** Função pura — fórmulas de docs/SIMULATOR.md. */
export function simulate({ bill, region }: SimInput): SimResult {
  const consumptionKwh = bill / SIM.TARIFA_KWH;
  const compensableKwh = Math.max(consumptionKwh - SIM.CONSUMO_MINIMO_KWH, 0);
  const monthlySavings = compensableKwh * SIM.TARIFA_KWH * SIM.FATOR_COMPENSACAO;
  const systemKwp = compensableKwh / (SIM.HSP[region] * 30 * SIM.PERFORMANCE_RATIO);
  const panels = Math.ceil((systemKwp * 1000) / SIM.POTENCIA_PAINEL_W);
  const investment = systemKwp * SIM.CUSTO_POR_KWP;
  const yearly = monthlySavings * 12;

  let savings25Years = 0;
  for (let year = 0; year < SIM.ANOS; year++) {
    savings25Years += yearly * (1 + SIM.INFLACAO_TARIFA) ** year * (1 - SIM.DEGRADACAO_PAINEL) ** year;
  }

  return {
    consumptionKwh,
    compensableKwh,
    monthlySavings,
    savingsRatio: bill > 0 ? monthlySavings / bill : 0,
    systemKwp,
    panels,
    areaM2: panels * SIM.AREA_PAINEL_M2,
    investment,
    paybackYears: yearly > 0 ? investment / yearly : 0,
    savings25Years,
    co2KgYear: compensableKwh * 12 * SIM.CO2_KG_POR_KWH,
  };
}
