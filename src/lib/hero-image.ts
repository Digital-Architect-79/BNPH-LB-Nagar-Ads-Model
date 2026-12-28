import { getImage } from 'astro:assets';
import { place } from '@/data/images';
import type { Photo } from '@/data/pages';

const widths = [480, 640, 828, 1080];

/**
 * The hero photo in the sizes browsers may pick from. On phones it sits behind an almost solid wash,
 * so a small file looks the same as a large one: `sizes` asks for less than the screen's width there.
 */
export async function heroImage(photo: Photo) {
  const src = place(photo);
  const make = (format: 'avif' | 'webp', quality: number) => getImage({ src, format, quality, widths: [...widths.filter((width) => width < src.width), src.width], width: src.width });
  const [avif, webp] = await Promise.all([make('avif', 50), make('webp', 72)]);
  return {
    avif: avif.srcSet.attribute,
    webp: webp.srcSet.attribute,
    fallback: webp.src,
    width: src.width,
    height: src.height,
    sizes: '(min-width: 1024px) 100vw, 280px',
  };
}
