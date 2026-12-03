# Simulador de economia — especificação

> Valores de referência **fictícios/aproximados** para um projeto de portfólio. Todos ficam em
> `src/content/simulator.ts` (constantes nomeadas), nunca espalhados no código.

## Entradas

| Campo | Tipo | Padrão | Limites |
|---|---|---|---|
| `conta` — valor médio da conta de luz (R$/mês) | slider + input numérico | 500 | 100 – 20.000 (passo 10) |
| `regiao` — região do Brasil | botões/segmented | Sudeste | Norte, Nordeste, Centro-Oeste, Sudeste, Sul |
| `perfil` — tipo de imóvel | botões | Residencial | Residencial, Comercial, Rural (só muda o texto do CTA) |

## Constantes

```ts
export const SIM = {
  TARIFA_KWH: 0.95,          // R$/kWh com tributos
  CONSUMO_MINIMO_KWH: 50,    // custo de disponibilidade (bifásico)
  FATOR_COMPENSACAO: 0.85,   // perda média da Lei 14.300 (fio B), simplificada
  PERFORMANCE_RATIO: 0.80,   // perdas do sistema
  POTENCIA_PAINEL_W: 580,
  AREA_PAINEL_M2: 2.6,
  CUSTO_POR_KWP: 3800,       // R$ instalado
  INFLACAO_TARIFA: 0.05,     // ao ano
  DEGRADACAO_PAINEL: 0.005,  // ao ano
  CO2_KG_POR_KWH: 0.06,
  ANOS: 25,
  HSP: { Norte: 4.8, Nordeste: 5.6, 'Centro-Oeste': 5.4, Sudeste: 5.0, Sul: 4.5 }, // horas de sol pleno/dia
} as const;
```

## Fórmulas

```
consumoKwh      = conta / TARIFA_KWH
compensavelKwh  = max(consumoKwh − CONSUMO_MINIMO_KWH, 0)
economiaMensal  = compensavelKwh × TARIFA_KWH × FATOR_COMPENSACAO
potenciaKwp     = compensavelKwh / (HSP[regiao] × 30 × PERFORMANCE_RATIO)
paineis         = ceil(potenciaKwp × 1000 / POTENCIA_PAINEL_W)
areaM2          = paineis × AREA_PAINEL_M2
investimento    = potenciaKwp × CUSTO_POR_KWP
paybackAnos     = investimento / (economiaMensal × 12)
economia25      = Σ_{a=0..24} economiaMensal × 12 × (1+INFLACAO)^a × (1−DEGRADACAO)^a
co2KgAno        = compensavelKwh × 12 × CO2_KG_POR_KWH
percentual      = economiaMensal / conta            // exibido como "até X% de economia"
```

## Saídas exibidas

1. **Economia mensal** (destaque, número animado com contagem) — `R$ 385/mês`
2. Economia em 25 anos — `R$ 205 mil`
3. Retorno do investimento — `3 anos e 3 meses`
4. Sistema: `3,97 kWp · 7 painéis · 18 m²`
5. Investimento estimado — `R$ 15.100` (arredondar para centena)
6. CO₂ evitado — `343 kg/ano`

Formatação: `Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })`;
valores ≥ 100 mil → "R$ 205 mil"; payback em "X anos e Y meses".

## Casos de teste (valores esperados)

| conta | região | economiaMensal | kWp | painéis | área | investimento | payback | economia25 | CO₂/ano |
|---|---|---|---|---|---|---|---|---|---|
| 500 | Sudeste | 384,63 | 3,97 | 7 | 18,2 | 15.083 | 3,27 | 204.991 | 343 |
| 250 | Nordeste | 172,13 | 1,59 | 3 | 7,8 | 6.027 | 2,92 | 91.736 | 153 |
| 1500 | Sul | 1.234,63 | 14,16 | 25 | 65,0 | 53.796 | 3,63 | 658.010 | 1.101 |

A lógica fica em uma função pura `simulate(input): Result` em `src/lib/simulate.ts`, testada com
**Vitest** contra esta tabela (tolerância ±1 nas casas decimais).

## Integração com o CTA (WhatsApp)

O botão "Quero esse orçamento" monta a mensagem com o resultado e abre o WhatsApp:

```
https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}
```
```
Olá! Fiz a simulação no site da Lumen Solar:
• Conta média: R$ 500
• Região: Sudeste
• Perfil: Residencial
• Sistema estimado: 3,97 kWp (7 painéis)
Gostaria de um orçamento.
```

## Implementação

- TS puro em `<script>` do componente Astro (sem framework de UI) — é a única parte com estado.
- Recalcula no `input` (sem botão "calcular"); `aria-live="polite"` na área de resultado.
- Aviso abaixo: *"Simulação estimada com valores de referência. Projeto fictício de portfólio."*
