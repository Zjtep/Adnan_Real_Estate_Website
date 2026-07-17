import React from 'react';
import { Car, Home, Trees, Users } from 'lucide-react';
import type { Area } from '../data/areas';
import { useScrollAnimation } from '../hooks/use-scroll-animation';

interface LocalLifestyleSectionProps {
  area: Area;
}

const icons = [Car, Home, Trees, Users];

const LocalLifestyleSection = ({ area }: LocalLifestyleSectionProps) => {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <section className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10 sm:mb-12">
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-light text-[#0a131e] mb-3 sm:mb-4 px-4">
            Life in {area.name}
          </h2>
          <div className="h-px w-12 sm:w-16 bg-[#b7b7b7] mx-auto" />
        </div>

        <div
          ref={ref}
          className={`grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8 animate-on-scroll animate-fade-up ${isVisible ? 'visible' : ''}`}
        >
          {area.lifestyle.map((facet, index) => {
            const Icon = icons[index % icons.length];
            return (
              <div
                key={facet.label}
                className="bg-[#f8f8f8] p-6 sm:p-8 border border-gray-200"
              >
                <Icon className="w-8 h-8 text-[#b7b7b7] mb-4" />
                <h3 className="font-heading text-lg sm:text-xl font-light text-[#0a131e] mb-2 sm:mb-3">
                  {facet.label}
                </h3>
                <p className="font-body text-sm text-[#6c757d] leading-relaxed">
                  {facet.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default LocalLifestyleSection;
