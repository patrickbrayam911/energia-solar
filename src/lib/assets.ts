import type { ImageMetadata } from 'astro';
import type { ImageLayer, SceneConfig, SceneFolder } from '../motion/types';

/**
 * Carrega todas as camadas existentes sem importar nenhum PNG diretamente:
 * camada que ainda não existe → null → <Layer> desenha um placeholder.
 */
const files = import.meta.glob<ImageMetadata>('/src/assets/scenes/*/*.png', {
  eager: true,
  import: 'default',
});

export function getLayer(folder: SceneFolder, name: string): ImageMetadata | null {
  return files[`/src/assets/scenes/${folder}/${name}.png`] ?? null;
}

export interface ResolvedLayer {
  img: ImageMetadata | null;
  filter?: string;
  /** true = usando a imagem de outra cena (layer.fallback) */
  borrowed: boolean;
}

/** PNG próprio → fallback de outra cena (com filtro) → null (placeholder). */
export function resolveLayer(folder: SceneFolder, layer: ImageLayer): ResolvedLayer {
  const own = getLayer(folder, layer.image);
  if (own) return { img: own, filter: layer.filter, borrowed: false };
  if (layer.fallback) {
    const other = getLayer(layer.fallback.folder, layer.fallback.image);
    if (other) {
      const filter = [layer.filter, layer.fallback.filter].filter(Boolean).join(' ') || undefined;
      return { img: other, filter, borrowed: true };
    }
  }
  return { img: null, borrowed: false };
}

/** Camadas de imagem sem PNG próprio: `placeholder` ou `emprestada` (usando fallback). */
export function missingLayers(scenes: SceneConfig[]): { file: string; borrowed: boolean }[] {
  return scenes.flatMap((scene) =>
    scene.layers.flatMap((layer) => {
      if (layer.kind !== 'image') return [];
      const { img, borrowed } = resolveLayer(scene.folder, layer);
      return img && !borrowed ? [] : [{ file: `${scene.folder}/${layer.image}.png`, borrowed }];
    }),
  );
}
