import React from 'react';
import { areas } from '../data/areas';
import { baseUrl } from '../lib/base-url';
import { useScrollAnimation } from '../hooks/use-scroll-animation';
import { unsplashSrc, unsplashSrcSet } from '../lib/unsplash';
import type { ResponsiveImage } from '../lib/localImage';

export const CARD_WIDTHS = [400, 600, 900, 1200];

interface AreasGridProps {
  showAskAboutAreaPrompt?: boolean;
  localAreaImages?: Record<string, ResponsiveImage>;
}

const AreasGrid = ({ showAskAboutAreaPrompt = false, localAreaImages = {} }: AreasGridProps) => {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <section className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10 sm:mb-12 md:mb-16">
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-[#0a131e] mb-3 sm:mb-4 px-4">
            Browse by City
          </h2>
          <div className="h-px w-12 sm:w-16 bg-[#b7b7b7] mx-auto mb-4 sm:mb-6" />
          <p className="font-body text-sm sm:text-base lg:text-lg text-gray-600 max-w-2xl mx-auto px-4">
            Explore the markets I work in most often. These pages cover local neighbourhoods, housing types and what buyers and sellers should know before making a move.
          </p>
        </div>

        <div
          ref={ref}
          className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 animate-on-scroll animate-fade-up ${isVisible ? 'visible' : ''}`}
        >
          {areas.map((area) => {
            const localImage = localAreaImages[area.slug];
            return (
            <a
              key={area.slug}
              href={`${baseUrl}/areas/${area.slug}`}
              className="group block overflow-hidden bg-white border border-gray-200 hover:shadow-2xl transition-all duration-500"
            >
              <div className="relative h-48 sm:h-56 overflow-hidden">
                <img
                  src={localImage ? localImage.src : unsplashSrc(area.heroImage, 600)}
                  srcSet={localImage ? localImage.srcSet : unsplashSrcSet(area.heroImage, CARD_WIDTHS)}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  alt={area.name}
                  width={800}
                  height={600}
                  loading="lazy"
                  className="h-full w-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <span className="absolute bottom-3 left-4 font-body text-[11px] uppercase tracking-widest text-white/80">
                  {area.region}
                </span>
              </div>

              <div className="p-5 sm:p-6">
                <h3 className="font-heading text-xl sm:text-2xl font-light text-[#0a131e] mb-2">
                  {area.name}
                </h3>
                <p className="font-body text-sm text-[#6c757d] leading-relaxed mb-4">
                  {area.cardBlurb}
                </p>
                <span className="font-button text-xs tracking-wider text-[#0a131e] group-hover:underline">
                  VIEW {area.name.toUpperCase()}
                </span>
              </div>
            </a>
            );
          })}
        </div>

        {showAskAboutAreaPrompt && (
          <div className="text-center mt-10 sm:mt-12 md:mt-16">
            <h3 className="font-heading text-xl sm:text-2xl font-light text-[#0a131e] mb-2 sm:mb-3">
              Looking Somewhere Else?
            </h3>
            <p className="font-body text-sm sm:text-base text-[#6c757d] max-w-xl mx-auto mb-6 sm:mb-8 px-4">
              These are only some of the areas I serve. Tell me where you are buying or selling and I will let you know how I can help.
            </p>
            <a href={`${baseUrl}/contact`}>
              <button className="rounded-full bg-transparent font-button tracking-wider text-xs sm:text-sm px-8 sm:px-10 py-3.5 sm:py-4 hover:bg-[#0a131e] hover:!text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0a131e] focus-visible:ring-offset-2 transition-colors duration-300" style={{ color: '#0a131e', border: '2px solid #0a131e' }}>
                TELL ME YOUR AREA
              </button>
            </a>
          </div>
        )}
      </div>
    </section>
  );
};

export default AreasGrid;
