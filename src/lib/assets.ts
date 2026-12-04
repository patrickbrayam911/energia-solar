import type { ImageMetadata } from 'astro';
import type { SceneConfig, SceneFolder } from '../motion/types';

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

/** Camadas de imagem declaradas nas cenas que ainda não têm PNG. */
export function missingLayers(scenes: SceneConfig[]): string[] {
  return scenes.flatMap((scene) =>
    scene.layers
      .filter((layer) => layer.kind === 'image' && !getLayer(scene.folder, layer.image))
      .map((layer) => `${scene.folder}/${layer.kind === 'image' ? layer.image : layer.id}.png`),
  );
}
