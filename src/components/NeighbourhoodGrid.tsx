import React from 'react';
import { MessageCircle } from 'lucide-react';
import type { Area } from '../data/areas';
import { baseUrl } from '../lib/base-url';
import { useScrollAnimation } from '../hooks/use-scroll-animation';

interface NeighbourhoodGridProps {
  area: Area;
}

const NeighbourhoodGrid = ({ area }: NeighbourhoodGridProps) => {
  const { ref, isVisible } = useScrollAnimation(0.1);
  const hasNeighbourhoods = area.neighbourhoods.length > 0;

  return (
    <section className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 bg-[#f8f8f8]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10 sm:mb-12">
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-light text-[#0a131e] mb-3 sm:mb-4 px-4">
            Neighbourhoods in {area.name}
          </h2>
          <div className="h-px w-12 sm:w-16 bg-[#b7b7b7] mx-auto" />
        </div>

        {hasNeighbourhoods ? (
          <div
            ref={ref}
            className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 animate-on-scroll animate-fade-up ${isVisible ? 'visible' : ''}`}
          >
            {area.neighbourhoods.map((neighbourhood) => (
              <div
                key={neighbourhood.name}
                className="bg-white p-6 sm:p-8 border border-gray-200 hover:shadow-xl transition-shadow duration-300"
              >
                <h3 className="font-heading text-lg sm:text-xl font-light text-[#0a131e] mb-2 sm:mb-3">
                  {neighbourhood.name}
                </h3>
                <p className="font-body text-sm text-[#6c757d] leading-relaxed">
                  {neighbourhood.description}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <div
            ref={ref}
            className={`max-w-2xl mx-auto bg-white p-8 sm:p-10 border border-gray-200 text-center animate-on-scroll animate-fade-up ${isVisible ? 'visible' : ''}`}
          >
            <MessageCircle className="w-8 h-8 text-[#b7b7b7] mx-auto mb-4" />
            <h3 className="font-heading text-lg sm:text-xl font-light text-[#0a131e] mb-2 sm:mb-3">
              Ask About A Specific Neighbourhood
            </h3>
            <p className="font-body text-sm text-[#6c757d] leading-relaxed mb-6 sm:mb-8">
              Every pocket of {area.name} has its own character, and I'd rather give you a straight answer about the street or area you're looking at than a general overview. Tell me where you're considering and I'll walk you through it.
            </p>
            <a href={`${baseUrl}/contact`}>
              <button
                className="rounded-full bg-[#0a131e] font-button tracking-wider text-xs sm:text-sm px-8 py-3.5 sm:py-4 hover:bg-[#1a2330] transition-colors duration-300"
                style={{ color: '#ffffff' }}
              >
                ASK ADNAN
              </button>
            </a>
          </div>
        )}
      </div>
    </section>
  );
};

export default NeighbourhoodGrid;
