# Conteúdo da página (PT-BR)

> Fonte da verdade dos textos. Na implementação, tudo isto vai para `src/content/site.ts`
> (objeto tipado) — componentes nunca têm texto fixo.
> Marca fictícia: **Lumen Solar**. Tom: otimista, claro, direto; "você".

## Global

- **Marca:** Lumen Solar
- **Slogan:** Energia do sol, economia para você.
- **WhatsApp:** `WHATSAPP_NUMBER = '5500000000000'` (fictício e inválido de propósito — trocar só se quiser)
- **Mensagem padrão do WhatsApp:** "Olá! Vim pelo site da Lumen Solar e quero saber mais sobre energia solar."

## SEO / Meta

- `<title>`: Lumen Solar — Energia solar com economia de até 95%
- `description`: Gere sua própria energia limpa e reduza sua conta de luz em até 95%. Simule sua economia em segundos.
- `og:image`: `public/og-image.jpg` (1200×630, composição do Hero)
- `lang="pt-BR"`, `theme-color: #0B1A33`

## Header (fixo, fica translúcido após o scroll)

- Logo: texto "Lumen" + ícone de sol (SVG simples feito no código)
- Navegação (âncoras): Como funciona `#como-funciona` · Benefícios `#beneficios` · Simulador `#simulador` · Para quem `#para-quem`
- Botão: **Simular economia** → `#simulador`
- Mobile: menu hambúrguer (dialog acessível)

---

## 1. Hero `#inicio`

- **Eyebrow:** ENERGIA SOLAR RESIDENCIAL E EMPRESARIAL
- **Título (H1):** Energia do sol, economia para você.
- **Subtítulo:** Gere sua própria energia limpa e reduza sua conta de luz em até 95%. Projeto, instalação e homologação — tudo com a gente.
- **CTA primário:** Simular minha economia → `#simulador`
- **CTA secundário:** Como funciona → `#como-funciona`
- **Prova social (linha abaixo):** ★ 4,9 · +2.000 sistemas instalados · 25 anos de garantia nos painéis
- **Indicador de scroll:** "Role para ver o dia nascer"

## 2. Como funciona `#como-funciona`

- **Título (H2):** Do sol para a sua tomada em 4 passos
- **Subtítulo:** Simples, silencioso e sem manutenção complicada.

| # | Título | Texto |
|---|---|---|
| 1 | O sol ilumina os painéis | As células fotovoltaicas transformam a luz do sol em energia elétrica, mesmo em dias nublados. |
| 2 | O inversor converte | O inversor transforma a corrente contínua dos painéis na energia que você usa em casa. |
| 3 | Você consome energia limpa | Aparelhos, iluminação e chuveiro funcionam com a energia gerada no seu telhado. |
| 4 | O excedente vira crédito | O que sobra vai para a rede e vira créditos na sua conta por até 60 meses. |

## 3. Benefícios `#beneficios`

- **Título (H2):** Por que ir para o solar agora
- **Cards (ícone Lucide · título · texto):**
  1. `piggy-bank` · **Até 95% de economia** · Sua conta de luz cai para a taxa mínima da distribuidora.
  2. `trending-up` · **Retorno em 3 a 5 anos** · Depois disso, a energia é praticamente gratuita por mais de 20 anos.
  3. `house` · **Imóvel mais valorizado** · Imóveis com energia solar valem mais e vendem mais rápido.
  4. `shield-check` · **25 anos de garantia** · Painéis com garantia de performance e monitoramento pelo app.
  5. `leaf` · **Energia 100% limpa** · Menos CO₂ na atmosfera, sem barulho e sem poluição.
  6. `zap` · **Proteção contra aumentos** · Fique livre dos reajustes e bandeiras tarifárias.
- **Números (contadores animados):** 2.000+ sistemas · 18 MWp instalados · R$ 40 mi economizados pelos clientes

## 4. Simulador `#simulador`

- **Título (H2):** Quanto você vai economizar?
- **Subtítulo:** Informe o valor médio da sua conta de luz e veja na hora.
- **Labels:** Valor médio da conta · Sua região · Tipo de imóvel
- **Resultado:** "Você pode economizar" + valor mensal em destaque + demais saídas (ver `SIMULATOR.md`)
- **CTA:** Quero esse orçamento no WhatsApp
- **Aviso:** Simulação estimada com valores de referência. Projeto fictício de portfólio.

## 5. Para quem `#para-quem`

- **Título (H2):** Energia solar para cada necessidade

| Card | Título | Texto | Link |
|---|---|---|---|
| residential | Residencial | Reduza a conta da sua casa e ganhe independência energética. | Falar sobre minha casa |
| commercial | Comercial | Corte custos fixos do seu negócio e aumente sua margem. | Falar sobre minha empresa |
| rural | Rural | Energia para irrigação, ordenha e armazenagem, onde a rede não chega bem. | Falar sobre minha propriedade |

Cada link abre o WhatsApp com mensagem: "Olá! Quero saber sobre energia solar para {casa | empresa | propriedade rural}."

## 6. CTA final `#contato`

- **Título (H2):** O sol já nasceu para você. E continua brilhando à noite.
- **Subtítulo:** Com baterias, sua casa segue abastecida mesmo depois do pôr do sol. Fale com um especialista e receba seu projeto gratuito.
- **CTA:** Falar com um especialista (WhatsApp)
- **Microtexto:** Resposta em até 1 hora útil · Sem compromisso

## FAQ (dentro do CTA final, acordeão `<details>`)

1. **Funciona em dias nublados?** Sim. A geração cai, mas não para — e o sistema é dimensionado pela média anual.
2. **Preciso trocar o telhado?** Na maioria dos casos, não. Fazemos uma vistoria técnica gratuita antes.
3. **E se eu gerar mais do que consumo?** O excedente vira crédito na distribuidora, válido por 60 meses.
4. **Quanto tempo leva a instalação?** A instalação leva de 1 a 3 dias; a homologação na distribuidora, cerca de 30 dias.

## Rodapé

- Logo + slogan
- Colunas: **Navegação** (âncoras) · **Contato** (WhatsApp, contato@lumensolar.exemplo) · **Horário** (Seg–Sex, 8h–18h)
- Linha final: © 2026 Lumen Solar — **marca fictícia, projeto de portfólio** por Patrick Borges · Ilustrações geradas com IA
