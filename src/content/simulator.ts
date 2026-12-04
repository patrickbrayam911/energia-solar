/**
 * Constantes do simulador — docs/SIMULATOR.md. Valores de referência fictícios/aproximados
 * (projeto de portfólio). Toda a matemática usa só o que está aqui.
 */

export const REGIONS = ['Norte', 'Nordeste', 'Centro-Oeste', 'Sudeste', 'Sul'] as const;
export type Region = (typeof REGIONS)[number];

export const PROFILES = ['residential', 'commercial', 'rural'] as const;
export type Profile = (typeof PROFILES)[number];

export const SIM = {
  TARIFA_KWH: 0.95, // R$/kWh com tributos
  CONSUMO_MINIMO_KWH: 50, // custo de disponibilidade (bifásico)
  FATOR_COMPENSACAO: 0.85, // perda média da Lei 14.300 (fio B), simplificada
  PERFORMANCE_RATIO: 0.8, // perdas do sistema
  POTENCIA_PAINEL_W: 580,
  AREA_PAINEL_M2: 2.6,
  CUSTO_POR_KWP: 3800, // R$ instalado
  INFLACAO_TARIFA: 0.05, // ao ano
  DEGRADACAO_PAINEL: 0.005, // ao ano
  CO2_KG_POR_KWH: 0.06,
  ANOS: 25,
  /** Horas de sol pleno por dia */
  HSP: { Norte: 4.8, Nordeste: 5.6, 'Centro-Oeste': 5.4, Sudeste: 5.0, Sul: 4.5 } satisfies Record<Region, number>,
} as const;

/** Limites e valores iniciais dos campos. */
export const BILL = { min: 100, max: 20000, step: 10, default: 500 } as const;
export const DEFAULT_REGION: Region = 'Sudeste';
export const DEFAULT_PROFILE: Profile = 'residential';
