import { buildResponsiveImage, type ResponsiveImage } from './localImage';
import cambridgeHero from '../assets/content/area-cambridge.jpeg';
import waterlooHero from '../assets/content/area-waterloo.jpeg';
import torontoHero from '../assets/content/area-toronto.jpeg';
import oakvilleHero from '../assets/content/area-oakville.jpeg';
import londonHero from '../assets/content/area-london.jpeg';
import mississaugaHero from '../assets/content/area-mississauga.jpeg';
import type { ImageMetadata } from 'astro';

const AREA_HERO_SOURCES: Record<string, ImageMetadata> = {
  cambridge: cambridgeHero,
  waterloo: waterlooHero,
  toronto: torontoHero,
  oakville: oakvilleHero,
  london: londonHero,
  mississauga: mississaugaHero,
};

export async function getAreaHeroImages(
  widths?: number[]
): Promise<Record<string, ResponsiveImage>> {
  const entries = await Promise.all(
    Object.entries(AREA_HERO_SOURCES).map(
      async ([slug, source]) => [slug, await buildResponsiveImage(source, widths)] as const
    )
  );
  return Object.fromEntries(entries);
}
