import React from 'react';
import { baseUrl } from '../lib/base-url';
import { unsplashSrc, unsplashSrcSet } from '../lib/unsplash';

const AREAS_HERO_IMAGE = 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&fit=crop';

const AreasHero = () => {
  return (
    <section className="relative h-[50vh] md:h-[70vh] w-full overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={unsplashSrc(AREAS_HERO_IMAGE)}
          srcSet={unsplashSrcSet(AREAS_HERO_IMAGE)}
          sizes="100vw"
          alt="Ontario neighbourhoods Adnan Khan serves"
          width={1920}
          height={1080}
          className="h-full w-full object-cover"
          fetchPriority="high"
          loading="eager"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a131e]/70 via-[#0a131e]/50 to-[#0a131e]/80" />
      </div>

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 sm:px-6 text-center text-white">
        <span className="font-body text-xs sm:text-sm tracking-widest text-[#b7b7b7] uppercase mb-4 sm:mb-6">
          Where I Work
        </span>
        <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-light tracking-wide mb-4 sm:mb-8 text-white">
          Areas I Serve
        </h1>
        <div className="h-px w-16 sm:w-24 bg-[#b7b7b7] mb-4 sm:mb-8" />
        <p className="font-body text-sm sm:text-base md:text-lg lg:text-xl font-light max-w-3xl text-white/90 px-4">
          Based in Cambridge and helping buyers and sellers across Waterloo Region, the Greater Toronto Area and communities throughout Ontario.
        </p>
        <a href={`${baseUrl}/contact`} className="mt-6 sm:mt-8">
          <button className="rounded-full bg-white/10 border border-white/40 backdrop-blur-sm font-button tracking-wider text-xs sm:text-sm px-6 sm:px-8 py-3.5 sm:py-4 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a131e] transition-colors duration-300" style={{ color: '#ffffff' }}>
            TELL ME WHERE YOU'RE LOOKING
          </button>
        </a>
      </div>
    </section>
  );
};

export default AreasHero;
