import React from 'react';
import { areas } from '../data/areas';
import { baseUrl } from '../lib/base-url';
import { useScrollAnimation } from '../hooks/use-scroll-animation';
import { unsplashSrc, unsplashSrcSet } from '../lib/unsplash';
import type { ResponsiveImage } from '../lib/localImage';

export const TILE_WIDTHS = [200, 300, 400, 600];

interface AreasPreviewProps {
  localAreaImages?: Record<string, ResponsiveImage>;
}

const AreasPreview = ({ localAreaImages = {} }: AreasPreviewProps) => {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <section className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 bg-[#f8f8f8]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10 sm:mb-12 md:mb-16">
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-[#0a131e] mb-3 sm:mb-4 px-4">
            Where I Work
          </h2>
          <div className="h-px w-12 sm:w-16 bg-[#b7b7b7] mx-auto mb-4 sm:mb-6" />
          <p className="font-body text-sm sm:text-base lg:text-lg text-gray-600 max-w-2xl mx-auto px-4">
            Based in Cambridge, active across Waterloo Region, the Greater Toronto Area, and southwestern Ontario.
          </p>
        </div>

        <div
          ref={ref}
          className={`grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 md:gap-6 mb-8 sm:mb-10 md:mb-12 animate-on-scroll animate-fade-up ${isVisible ? 'visible' : ''}`}
        >
          {areas.map((area) => {
            const localImage = localAreaImages[area.slug];
            return (
            <a
              key={area.slug}
              href={`${baseUrl}/areas/${area.slug}`}
              className="group relative block h-32 sm:h-40 overflow-hidden"
            >
              <img
                src={localImage ? localImage.src : unsplashSrc(area.heroImage, 400)}
                srcSet={localImage ? localImage.srcSet : unsplashSrcSet(area.heroImage, TILE_WIDTHS)}
                sizes="(min-width: 1024px) 16vw, (min-width: 768px) 33vw, 50vw"
                alt={area.name}
                width={1920}
                height={1080}
                loading="lazy"
                className="h-full w-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/25 transition-colors duration-300" />
              <span className="absolute inset-0 flex items-center justify-center font-heading text-sm sm:text-base font-light tracking-wide text-white text-center px-1">
                {area.name}
              </span>
            </a>
            );
          })}
        </div>

        <div className="text-center">
          <a href={`${baseUrl}/areas`}>
            <button
              className="rounded-full bg-transparent font-button tracking-wider text-xs sm:text-sm px-8 sm:px-10 py-3.5 sm:py-4 hover:bg-[#0a131e] hover:!text-white transition-colors duration-300"
              style={{ color: '#0a131e', border: '2px solid #0a131e' }}
            >
              VIEW ALL AREAS
            </button>
          </a>
        </div>
      </div>
    </section>
  );
};

export default AreasPreview;
