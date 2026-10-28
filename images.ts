// Gerado por scripts/optimize-images.py. Nao edite a mao: ajuste o script e rode de novo.
import type { SyntheticEvent } from 'react';

// Para cada WebP: largura e altura do arquivo principal e as larguras menores disponiveis.
const manifest: Record<string, readonly [number, number, readonly number[]]> = {
  '/img/krystal-studio.webp': [1024, 1024, []],
  '/img/about-1.webp': [681, 1024, [480]],
  '/img/about-2.webp': [820, 1024, [480]],
  '/img/course-locution.webp': [1024, 1024, [480, 800]],
  '/img/course-oratory.webp': [1024, 1024, [480, 800]],
  '/img/course-journalism.webp': [1024, 1024, [480, 800]],
  '/img/course-podcast.webp': [1024, 1024, [480, 800]],
  '/img/director.webp': [915, 1024, [480, 800]],
  '/img/graduado-nuevo.webp': [871, 1122, [160, 480]],
  '/img/graduado-1.webp': [848, 1024, [160, 480]],
  '/img/graduado-2.webp': [796, 1024, [160, 480]],
  '/img/graduado-3.webp': [848, 1024, [160, 480]],
  '/img/graduado-9b562520.webp': [896, 1090, [160, 480]],
  '/img/logo.webp': [288, 288, [128, 192]],
};

/**
 * Atributos de <img> para uma imagem de public/img: src, srcSet, sizes, width e height.
 * width/height reservam o espaco antes do carregamento (sem CLS); o CSS continua
 * definindo o tamanho exibido. Caminhos fora do manifesto voltam so com src.
 */
export function imageProps(src: string, sizes?: string) {
  const entry = manifest[src];
  if (!entry) return { src };
  const [width, height, smaller] = entry;
  if (!sizes || smaller.length === 0) return { src, width, height };
  const base = src.replace(/\.webp$/, '');
  const srcSet = [...smaller.map(w => `${base}-${w}.webp ${w}w`), `${src} ${width}w`].join(', ');
  return { src, srcSet, sizes, width, height };
}

/** onError que troca a imagem pelo fallback uma unica vez (sem srcset, para o fallback valer). */
export function fallbackTo(url: string) {
  return (e: SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    if (img.dataset.fallback) return;
    img.dataset.fallback = '1';
    img.removeAttribute('srcset');
    img.src = url;
  };
}
