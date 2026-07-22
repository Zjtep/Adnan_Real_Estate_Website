import React from 'react';
import type { Area } from '../data/areas';
import { baseUrl } from '../lib/base-url';
import { unsplashSrc, unsplashSrcSet } from '../lib/unsplash';
import type { ResponsiveImage } from '../lib/localImage';

interface AreaHeroProps {
  area: Area;
  localHeroImage?: ResponsiveImage;
}

const AreaHero = ({ area, localHeroImage }: AreaHeroProps) => {
  return (
    <section className="relative h-[60vh] md:h-[80vh] w-full overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={localHeroImage ? localHeroImage.src : unsplashSrc(area.heroImage)}
          srcSet={localHeroImage ? localHeroImage.srcSet : unsplashSrcSet(area.heroImage)}
          sizes="100vw"
          alt={`${area.name}, Ontario`}
          width={1920}
          height={1080}
          className="h-full w-full object-cover"
          fetchPriority="high"
          loading="eager"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a131e]/70 via-[#0a131e]/45 to-[#0a131e]/85" />
      </div>

      <div className="relative z-10 flex h-full w-full flex-col items-center justify-center px-4 sm:px-6 text-center text-white">
        <span className="w-full font-body text-xs sm:text-sm tracking-widest text-[#b7b7b7] uppercase mb-4 sm:mb-6">
          {area.region} &middot; {area.tagline}
        </span>
        <h1 className="w-full font-heading text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-light tracking-wide mb-4 sm:mb-6 text-white">
          {area.name}, Ontario
        </h1>
        <div className="h-px w-16 sm:w-24 bg-[#b7b7b7] mb-4 sm:mb-6" />
        <p className="w-full font-body text-sm sm:text-base md:text-lg font-light max-w-2xl text-white/90 px-4 mb-6 sm:mb-8">
          {area.cardBlurb}
        </p>
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
          <a href={`${baseUrl}/buyers`}>
            <button
              className="w-full sm:w-auto rounded-full bg-[#0a131e] font-button tracking-wider text-xs sm:text-sm px-8 py-3.5 sm:py-4 hover:bg-[#1a2330] transition-colors duration-300"
              style={{ color: '#ffffff' }}
            >
              BUYING IN {area.name.toUpperCase()}
            </button>
          </a>
          <a href={`${baseUrl}/sellers`}>
            <button
              className="w-full sm:w-auto rounded-full bg-white/10 backdrop-blur-sm font-button tracking-wider text-xs sm:text-sm px-8 py-3.5 sm:py-4 hover:bg-white/20 transition-colors duration-300"
              style={{ color: '#ffffff', border: '1px solid rgba(255,255,255,0.5)' }}
            >
              SELLING IN {area.name.toUpperCase()}
            </button>
          </a>
        </div>
      </div>
    </section>
  );
};

export default AreaHero;
