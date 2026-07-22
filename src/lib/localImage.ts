import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';

const RESPONSIVE_WIDTHS = [640, 768, 1024, 1536, 1920];

export interface ResponsiveImage {
  src: string;
  srcSet: string;
  width: number;
  height: number;
}

export async function buildResponsiveImage(
  source: ImageMetadata,
  widths: number[] = RESPONSIVE_WIDTHS
): Promise<ResponsiveImage> {
  const variants = await Promise.all(
    widths.map((width) => getImage({ src: source, width }))
  );
  const srcSet = variants
    .map((variant, i) => `${variant.src} ${widths[i]}w`)
    .join(', ');
  const largest = variants[variants.length - 1];

  return {
    src: largest.src,
    srcSet,
    width: largest.attributes.width,
    height: largest.attributes.height,
  };
}
