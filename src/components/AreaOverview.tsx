import React from 'react';
import { MapPin, Compass, UserCheck } from 'lucide-react';
import type { Area } from '../data/areas';
import { baseUrl } from '../lib/base-url';
import { useScrollAnimation } from '../hooks/use-scroll-animation';

interface AreaOverviewProps {
  area: Area;
}

const AreaOverview = ({ area }: AreaOverviewProps) => {
  const { ref: bodyRef, isVisible: bodyVisible } = useScrollAnimation(0.2);

  return (
    <>
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-4">
            <div className="flex items-center gap-3 justify-center sm:justify-start">
              <MapPin className="w-5 h-5 text-[#b7b7b7] flex-shrink-0" />
              <div>
                <p className="font-body text-[11px] uppercase tracking-widest text-[#b7b7b7]">Region</p>
                <p className="font-body text-sm text-[#0a131e]">{area.region}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 justify-center sm:justify-start sm:border-x sm:border-gray-100 sm:px-6">
              <Compass className="w-5 h-5 text-[#b7b7b7] flex-shrink-0" />
              <div>
                <p className="font-body text-[11px] uppercase tracking-widest text-[#b7b7b7]">Character</p>
                <p className="font-body text-sm text-[#0a131e]">{area.tagline}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 justify-center sm:justify-start">
              <UserCheck className="w-5 h-5 text-[#b7b7b7] flex-shrink-0" />
              <div>
                <p className="font-body text-[11px] uppercase tracking-widest text-[#b7b7b7]">Point Of Contact</p>
                <p className="font-body text-sm text-[#0a131e]">Direct with Adnan</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div
            ref={bodyRef}
            className={`grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-10 md:gap-12 animate-on-scroll animate-fade-up ${bodyVisible ? 'visible' : ''}`}
          >
            <div className="lg:col-span-2">
              <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-light text-[#0a131e] mb-4 sm:mb-6">
                What Makes {area.name} Different
              </h2>
              <p className="font-body text-sm sm:text-base text-[#6c757d] leading-relaxed mb-6 sm:mb-8">
                {area.paragraphs[0]}
              </p>
              <div className="h-px w-12 bg-[#b7b7b7] mb-6 sm:mb-8" />
              {area.paragraphs.slice(1).map((paragraph, index) => (
                <p
                  key={index}
                  className="font-body text-sm sm:text-base text-[#6c757d] leading-relaxed mb-4 sm:mb-6"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="lg:col-span-1">
              <div className="lg:sticky lg:top-28 space-y-5 sm:space-y-6">
                <div className="relative h-48 sm:h-56 overflow-hidden">
                  <img
                    src={area.secondaryImage}
                    alt={`${area.name} area`}
                    width={1200}
                    height={800}
                    loading="lazy"
                    className="h-full w-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  />
                </div>

                <div className="bg-[#f8f8f8] p-6 sm:p-8 border border-gray-200">
                  <h3 className="font-heading text-lg sm:text-xl font-light text-[#0a131e] mb-1">
                    Who This Suits
                  </h3>
                  <p className="font-body text-sm text-[#6c757d] leading-relaxed mb-6 sm:mb-8">
                    {area.focus}
                  </p>

                  <a href={`${baseUrl}/contact`} className="block mb-3">
                    <button
                      className="w-full rounded-full bg-[#0a131e] font-button tracking-wider text-xs sm:text-sm px-6 py-3.5 sm:py-4 hover:bg-[#1a2330] transition-colors duration-300"
                      style={{ color: '#ffffff' }}
                    >
                      ASK ABOUT {area.name.toUpperCase()}
                    </button>
                  </a>
                  <a href={`${baseUrl}/search`} className="block">
                    <button
                      className="w-full rounded-full bg-transparent font-button tracking-wider text-xs sm:text-sm px-6 py-3.5 sm:py-4 hover:bg-[#0a131e] hover:!text-white transition-colors duration-300"
                      style={{ color: '#0a131e', border: '2px solid #0a131e' }}
                    >
                      SEARCH HOMES
                    </button>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default AreaOverview;
