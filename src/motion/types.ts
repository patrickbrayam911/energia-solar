/**
 * Configuração declarativa das cenas (ARCHITECTURE.md §3).
 * As configs são usadas no build (Astro) para renderizar as camadas; no navegador o motor
 * lê só os data-attributes gerados (data-depth, data-effect…), então nada disto vai para o bundle.
 */

/** Pasta da cena em src/assets/scenes/ */
export type SceneFolder =
  | '01-hero'
  | '02-como-funciona'
  | '03-beneficios'
  | '04-simulador'
  | '05-para-quem'
  | '06-cta-por-do-sol';

export type LayerEffect = 'parallax' | 'rise' | 'none';

/** Forma do placeholder usado quando o PNG da camada ainda não existe. */
export type PlaceholderShape = 'sun' | 'clouds' | 'mountains' | 'hills' | 'house' | 'foliage' | 'object';

interface BaseLayer {
  id: string;
  /** -1 (fundo) … 0 (conteúdo) … +1 (primeiro plano) */
  depth: number;
  effect?: LayerEffect;
  /** Classes de posicionamento (Tailwind) dentro do palco da cena. */
  class?: string;
  /** false = camada removida em telas < 1024px. Padrão: true */
  mobile?: boolean;
}

export interface ImageLayer extends BaseLayer {
  kind: 'image';
  /** Nome do PNG sem extensão: src/assets/scenes/<folder>/<image>.png */
  image: string;
  placeholder: PlaceholderShape;
  /** Proporção reservada para o placeholder (ex.: '21/9'). */
  aspect: string;
  /** Repete a imagem lado a lado (nuvens). */
  repeatX?: boolean;
  /** Espelha horizontalmente (reaproveitar uma camada no outro lado). */
  flipX?: boolean;
  /** Atributo `sizes` do <Picture>. Padrão: 100vw */
  sizes?: string;
}

export interface CssLayer extends BaseLayer {
  kind: 'css';
  /** Classe CSS que desenha a camada (ex.: 'sun-dawn'). */
  css: string;
}

/** O conteúdo (texto) — sempre depth 0, vem do <slot /> do Scene.astro. */
export interface ContentLayer extends BaseLayer {
  kind: 'content';
  depth: 0;
}

export type LayerConfig = ImageLayer | CssLayer | ContentLayer;

export interface SceneConfig {
  /** id da <section> (âncora) */
  id: string;
  folder: SceneFolder;
  /** Altura total da seção; > 100svh cria o "pin" (palco sticky). */
  height: string;
  pin: boolean;
  /** Deslocamento máximo do parallax, em fração da altura da tela. */
  intensity: number;
  layers: LayerConfig[];
}
