import React from 'react';
import { baseUrl } from '../lib/base-url';
import { unsplashSrc, unsplashSrcSet } from '../lib/unsplash';

const HOMES_FOR_SALE_HERO_IMAGE =
  'https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&fit=crop';
const REALTOR_SEARCH_URL =
  'https://www.realtor.ca/map#Sort=6-D&IndividualId=2063458&IncludePins=1&Currency=CAD';

const HomesForSaleHero = () => {
  return (
    <section className="relative h-[50vh] md:h-[70vh] w-full overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={unsplashSrc(HOMES_FOR_SALE_HERO_IMAGE)}
          srcSet={unsplashSrcSet(HOMES_FOR_SALE_HERO_IMAGE)}
          sizes="100vw"
          alt="Homes for sale in Cambridge, Ontario"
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
          Cambridge &amp; Waterloo Region
        </span>
        <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-light tracking-wide mb-4 sm:mb-8 text-white">
          Homes for Sale
        </h1>
        <div className="h-px w-16 sm:w-24 bg-[#b7b7b7] mb-4 sm:mb-8" />
        <p className="font-body text-sm sm:text-base md:text-lg lg:text-xl font-light max-w-3xl text-white/90 px-4">
          Search live, up-to-date MLS listings across Cambridge and the Waterloo Region, with Adnan Khan on hand to help you narrow down the right one.
        </p>
        <a href={REALTOR_SEARCH_URL} target="_blank" rel="noreferrer" className="mt-6 sm:mt-8">
          <button
            className="rounded-full bg-white/10 border border-white/40 backdrop-blur-sm font-button tracking-wider text-xs sm:text-sm px-6 sm:px-8 py-3.5 sm:py-4 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a131e] transition-colors duration-300"
            style={{ color: '#ffffff' }}
          >
            SEARCH LIVE LISTINGS
          </button>
        </a>
        <a href={`${baseUrl}/contact`} className="mt-3 sm:mt-4">
          <span className="font-body text-xs sm:text-sm text-white/80 underline underline-offset-2 hover:text-white transition-colors duration-300">
            Or tell Adnan what you're looking for
          </span>
        </a>
      </div>
    </section>
  );
};

export default HomesForSaleHero;
