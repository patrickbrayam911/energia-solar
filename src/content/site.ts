/**
 * Todo o texto da página — espelha docs/CONTENT.md (fonte da verdade).
 * Componentes não têm texto fixo: leem daqui.
 */

export type SectionId =
  | 'inicio'
  | 'como-funciona'
  | 'beneficios'
  | 'simulador'
  | 'para-quem'
  | 'contato';

export interface Link {
  label: string;
  /** Âncora (ex.: '#simulador') — montar com url() de src/lib/url.ts */
  href: `#${SectionId}`;
}

export interface Step {
  title: string;
  text: string;
}

/** Ícones Lucide usados nos cards (mapeados em components/sections/Benefits.astro). */
export type BenefitIcon = 'piggy-bank' | 'trending-up' | 'house' | 'shield-check' | 'leaf' | 'zap';

export interface Benefit {
  icon: BenefitIcon;
  title: string;
  text: string;
}

export interface Stat {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
}

export type AudienceId = 'residential' | 'commercial' | 'rural';

export interface AudienceCard {
  id: AudienceId;
  title: string;
  text: string;
  linkLabel: string;
  whatsappMessage: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const site = {
  brand: {
    name: 'Lumen Solar',
    logoText: 'Lumen',
    slogan: 'Energia do sol, economia para você.',
  },

  whatsapp: {
    /** Fictício e inválido de propósito. */
    number: '5500000000000',
    defaultMessage: 'Olá! Vim pelo site da Lumen Solar e quero saber mais sobre energia solar.',
  },

  meta: {
    title: 'Lumen Solar — Energia solar com economia de até 95%',
    description:
      'Gere sua própria energia limpa e reduza sua conta de luz em até 95%. Simule sua economia em segundos.',
    ogImage: 'og-image.jpg',
    ogImageAlt: 'Casa com painéis solares em colinas ao amanhecer, com o título “Energia do sol, economia para você.”',
    themeColor: '#0B1A33',
    lang: 'pt-BR',
    locale: 'pt_BR',
  },

  header: {
    nav: [
      { label: 'Como funciona', href: '#como-funciona' },
      { label: 'Benefícios', href: '#beneficios' },
      { label: 'Simulador', href: '#simulador' },
      { label: 'Para quem', href: '#para-quem' },
    ] satisfies Link[],
    cta: { label: 'Simular economia', href: '#simulador' } satisfies Link,
    menuOpenLabel: 'Abrir menu',
    menuCloseLabel: 'Fechar menu',
    navLabel: 'Principal',
    menuLabel: 'Menu',
  },

  a11y: {
    skipLink: 'Pular para o conteúdo',
  },

  hero: {
    id: 'inicio',
    eyebrow: 'Energia solar residencial e empresarial',
    title: 'Energia do sol, economia para você.',
    subtitle:
      'Gere sua própria energia limpa e reduza sua conta de luz em até 95%. Projeto, instalação e homologação — tudo com a gente.',
    primaryCta: { label: 'Simular minha economia', href: '#simulador' } satisfies Link,
    secondaryCta: { label: 'Como funciona', href: '#como-funciona' } satisfies Link,
    socialProof: ['★ 4,9', '+2.000 sistemas instalados', '25 anos de garantia nos painéis'],
    scrollHint: 'Role para ver o dia nascer',
  },

  howItWorks: {
    id: 'como-funciona',
    title: 'Do sol para a sua tomada em 4 passos',
    subtitle: 'Simples, silencioso e sem manutenção complicada.',
    steps: [
      {
        title: 'O sol ilumina os painéis',
        text: 'As células fotovoltaicas transformam a luz do sol em energia elétrica, mesmo em dias nublados.',
      },
      {
        title: 'O inversor converte',
        text: 'O inversor transforma a corrente contínua dos painéis na energia que você usa em casa.',
      },
      {
        title: 'Você consome energia limpa',
        text: 'Aparelhos, iluminação e chuveiro funcionam com a energia gerada no seu telhado.',
      },
      {
        title: 'O excedente vira crédito',
        text: 'O que sobra vai para a rede e vira créditos na sua conta por até 60 meses.',
      },
    ] satisfies Step[],
  },

  benefits: {
    id: 'beneficios',
    title: 'Por que ir para o solar agora',
    cards: [
      {
        icon: 'piggy-bank',
        title: 'Até 95% de economia',
        text: 'Sua conta de luz cai para a taxa mínima da distribuidora.',
      },
      {
        icon: 'trending-up',
        title: 'Retorno em 3 a 5 anos',
        text: 'Depois disso, a energia é praticamente gratuita por mais de 20 anos.',
      },
      {
        icon: 'house',
        title: 'Imóvel mais valorizado',
        text: 'Imóveis com energia solar valem mais e vendem mais rápido.',
      },
      {
        icon: 'shield-check',
        title: '25 anos de garantia',
        text: 'Painéis com garantia de performance e monitoramento pelo app.',
      },
      {
        icon: 'leaf',
        title: 'Energia 100% limpa',
        text: 'Menos CO₂ na atmosfera, sem barulho e sem poluição.',
      },
      {
        icon: 'zap',
        title: 'Proteção contra aumentos',
        text: 'Fique livre dos reajustes e bandeiras tarifárias.',
      },
    ] satisfies Benefit[],
    stats: [
      { value: 2000, suffix: '+', label: 'sistemas' },
      { value: 18, suffix: ' MWp', label: 'instalados' },
      { value: 40, prefix: 'R$ ', suffix: ' mi', label: 'economizados pelos clientes' },
    ] satisfies Stat[],
  },

  simulator: {
    id: 'simulador',
    title: 'Quanto você vai economizar?',
    subtitle: 'Informe o valor médio da sua conta de luz e veja na hora.',
    labels: {
      bill: 'Valor médio da conta',
      billSlider: 'Ajustar valor da conta',
      region: 'Sua região',
      profile: 'Tipo de imóvel',
    },
    profiles: { residential: 'Residencial', commercial: 'Comercial', rural: 'Rural' },
    perMonth: '/mês',
    resultTitle: 'Você pode economizar',
    ratio: (pct: string) => `até ${pct} da sua conta de luz`,
    results: {
      savings25: 'Economia em 25 anos',
      payback: 'Retorno do investimento',
      system: 'Sistema estimado',
      investment: 'Investimento estimado',
      co2: 'CO₂ evitado',
    },
    system: (kwp: string, panels: number, area: string) =>
      `${kwp} · ${panels} ${panels === 1 ? 'painel' : 'painéis'} · ${area} m²`,
    co2: (kg: string) => `${kg} kg/ano`,
    /** Resumo lido pelo leitor de tela (aria-live) depois que o usuário para de mexer. */
    announce: (monthly: string, payback: string) =>
      `Economia estimada de ${monthly} por mês, com retorno do investimento em ${payback}.`,
    cta: 'Quero esse orçamento no WhatsApp',
    whatsappMessage: (d: { bill: string; region: string; profile: string; system: string }) =>
      [
        'Olá! Fiz a simulação no site da Lumen Solar:',
        `• Conta média: ${d.bill}`,
        `• Região: ${d.region}`,
        `• Perfil: ${d.profile}`,
        `• Sistema estimado: ${d.system}`,
        'Gostaria de um orçamento.',
      ].join('\n'),
    disclaimer: 'Simulação estimada com valores de referência. Projeto fictício de portfólio.',
  },

  audience: {
    id: 'para-quem',
    title: 'Energia solar para cada necessidade',
    cards: [
      {
        id: 'residential',
        title: 'Residencial',
        text: 'Reduza a conta da sua casa e ganhe independência energética.',
        linkLabel: 'Falar sobre minha casa',
        whatsappMessage: 'Olá! Quero saber sobre energia solar para casa.',
      },
      {
        id: 'commercial',
        title: 'Comercial',
        text: 'Corte custos fixos do seu negócio e aumente sua margem.',
        linkLabel: 'Falar sobre minha empresa',
        whatsappMessage: 'Olá! Quero saber sobre energia solar para empresa.',
      },
      {
        id: 'rural',
        title: 'Rural',
        text: 'Energia para irrigação, ordenha e armazenagem, onde a rede não chega bem.',
        linkLabel: 'Falar sobre minha propriedade',
        whatsappMessage: 'Olá! Quero saber sobre energia solar para propriedade rural.',
      },
    ] satisfies AudienceCard[],
  },

  finalCta: {
    id: 'contato',
    title: 'O sol já nasceu para você. E continua brilhando à noite.',
    subtitle:
      'Com baterias, sua casa segue abastecida mesmo depois do pôr do sol. Fale com um especialista e receba seu projeto gratuito.',
    cta: 'Falar com um especialista',
    microcopy: ['Resposta em até 1 hora útil', 'Sem compromisso'],
    faqTitle: 'Perguntas frequentes',
    faq: [
      {
        question: 'Funciona em dias nublados?',
        answer: 'Sim. A geração cai, mas não para — e o sistema é dimensionado pela média anual.',
      },
      {
        question: 'Preciso trocar o telhado?',
        answer: 'Na maioria dos casos, não. Fazemos uma vistoria técnica gratuita antes.',
      },
      {
        question: 'E se eu gerar mais do que consumo?',
        answer: 'O excedente vira crédito na distribuidora, válido por 60 meses.',
      },
      {
        question: 'Quanto tempo leva a instalação?',
        answer: 'A instalação leva de 1 a 3 dias; a homologação na distribuidora, cerca de 30 dias.',
      },
    ] satisfies FaqItem[],
  },

  footer: {
    columns: {
      nav: 'Navegação',
      contact: 'Contato',
      hours: 'Horário',
    },
    email: 'contato@lumensolar.exemplo',
    whatsappLabel: 'WhatsApp',
    hours: 'Seg–Sex, 8h–18h',
    legal: '© 2026 Lumen Solar — marca fictícia, projeto de portfólio por Patrick Borges · Ilustrações geradas com IA',
  },
} as const;
