import React from 'react';
import { areas } from '../data/areas';
import { baseUrl } from '../lib/base-url';
import { useScrollAnimation } from '../hooks/use-scroll-animation';
import RegionGroup from './RegionGroup';

const regionCityNames: { title: string; cities: string[] }[] = [
  { title: 'Waterloo Region', cities: ['Cambridge', 'Waterloo', 'Kitchener', 'Guelph'] },
  { title: 'Greater Toronto Area', cities: ['Toronto', 'Mississauga', 'Oakville', 'Burlington', 'Milton'] },
  { title: 'Southwestern Ontario', cities: ['London', 'Brantford', 'Woodstock'] },
];

const getAreaHref = (cityName: string) => {
  const area = areas.find((item) => item.name === cityName);
  return area ? `${baseUrl}/areas/${area.slug}` : undefined;
};

const regionGroups = regionCityNames.map((group) => ({
  title: group.title,
  cities: group.cities.map((name) => ({ name, href: getAreaHref(name) })),
}));

const AreasOverview = () => {
  const { ref: introRef, isVisible: introVisible } = useScrollAnimation(0.2);

  return (
    <section className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 bg-white">
      <div
        ref={introRef}
        className={`max-w-7xl mx-auto animate-on-scroll animate-fade-up ${introVisible ? 'visible' : ''}`}
      >
        <div className="max-w-3xl mb-10 sm:mb-12 md:mb-16">
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-[#0a131e] mb-3 sm:mb-4">
            Based in Cambridge. Working Across Ontario.
          </h2>
          <div className="h-px w-12 sm:w-16 bg-[#b7b7b7] mb-4 sm:mb-6" />
          <p className="font-body text-sm sm:text-base text-[#6c757d] leading-relaxed mb-8 sm:mb-10">
            Most of my work is in Waterloo Region and the Greater Toronto Area, but I help buyers and sellers throughout Ontario. The cities below are only some of the markets I cover. If your area isn't listed, reach out and tell me where you are looking.
          </p>
          <a href={`${baseUrl}/contact`} className="inline-block mt-2">
            <button className="rounded-full bg-transparent font-button tracking-wider text-xs sm:text-sm px-8 sm:px-10 py-3.5 sm:py-4 hover:bg-[#0a131e] hover:!text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0a131e] focus-visible:ring-offset-2 transition-colors duration-300" style={{ color: '#0a131e', border: '2px solid #0a131e' }}>
              TELL ME WHERE YOU'RE LOOKING
            </button>
          </a>
        </div>

        <div className="bg-[#f8f8f8] p-6 sm:p-10 md:p-14 border border-gray-200">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-8 md:gap-12">
            {regionGroups.map((group) => (
              <RegionGroup key={group.title} title={group.title} cities={group.cities} />
            ))}
          </div>
          <div className="mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-gray-200">
            <p className="font-body text-sm sm:text-base text-[#6c757d]">
              Looking somewhere else in Ontario?{' '}
              <a
                href={`${baseUrl}/contact`}
                className="text-[#0a131e] underline underline-offset-2 hover:text-[#6c757d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0a131e] focus-visible:ring-offset-2 rounded-sm transition-colors duration-200"
              >
                Get in touch
              </a>{' '}
              and tell me the area.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AreasOverview;
