import React from 'react';
import type { Guide } from '../data/guides';
import { unsplashSrc, unsplashSrcSet } from '../lib/unsplash';
import type { ResponsiveImage } from '../lib/localImage';

interface GuidePostHeroProps {
  guide: Guide;
  localHeroImage?: ResponsiveImage;
}

const formatDate = (dateStr: string) =>
  new Date(`${dateStr}T00:00:00`).toLocaleDateString('en-CA', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

const GuidePostHero = ({ guide, localHeroImage }: GuidePostHeroProps) => {
  return (
    <section className="relative h-[55vh] md:h-[70vh] w-full overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={localHeroImage ? localHeroImage.src : unsplashSrc(guide.heroImage)}
          srcSet={localHeroImage ? localHeroImage.srcSet : unsplashSrcSet(guide.heroImage)}
          sizes="100vw"
          alt={guide.title}
          width={1920}
          height={1080}
          className="h-full w-full object-cover"
          fetchPriority="high"
          loading="eager"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a131e]/75 via-[#0a131e]/50 to-[#0a131e]/85" />
      </div>

      <div className="relative z-10 flex h-full w-full flex-col items-center justify-center px-4 sm:px-6 text-center text-white">
        <span className="w-full font-body text-xs sm:text-sm tracking-widest text-[#b7b7b7] uppercase mb-4 sm:mb-6">
          {guide.category}
        </span>
        <h1 className="w-full font-heading text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-light tracking-wide mb-4 sm:mb-6 text-white max-w-4xl mx-auto">
          {guide.title}
        </h1>
        <div className="h-px w-16 sm:w-24 bg-[#b7b7b7] mb-4 sm:mb-6" />
        <p className="w-full font-body text-xs sm:text-sm text-white/80 tracking-wide">
          By {guide.author} &middot; {formatDate(guide.publishDate)} &middot; {guide.readTime}
        </p>
      </div>
    </section>
  );
};

export default GuidePostHero;
