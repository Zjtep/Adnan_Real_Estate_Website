import React from 'react';
import { MapPin, MessageCircle, UserCheck } from 'lucide-react';
import { useScrollAnimation } from '../hooks/use-scroll-animation';

const regionGroups = [
  { region: 'Waterloo Region', cities: 'Cambridge, Waterloo' },
  { region: 'Greater Toronto Area', cities: 'Toronto, Oakville, Mississauga' },
  { region: 'Southwestern Ontario', cities: 'London' },
];

const principles = [
  {
    icon: MapPin,
    title: 'Local First',
    description: "Cambridge and the rest of Waterloo Region are where most of my work happens, and where I know the market best.",
  },
  {
    icon: MessageCircle,
    title: "Honest About Range",
    description: "For cities further out, I'll tell you plainly whether it's a good fit for me or better handled by someone closer to it.",
  },
  {
    icon: UserCheck,
    title: 'One Point of Contact',
    description: "Wherever the property is, you deal with me directly from the first call through closing — no hand-offs.",
  },
];

const AreasOverview = () => {
  const { ref: introRef, isVisible: introVisible } = useScrollAnimation(0.2);
  const { ref: gridRef, isVisible: gridVisible } = useScrollAnimation(0.1);

  return (
    <>
      <section className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div
            ref={introRef}
            className={`grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 items-center animate-on-scroll animate-fade-up ${introVisible ? 'visible' : ''}`}
          >
            <div>
              <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-[#0a131e] mb-3 sm:mb-4">
                One Agent, A Few Regions
              </h2>
              <div className="h-px w-12 sm:w-16 bg-[#b7b7b7] mb-4 sm:mb-6" />
              <p className="font-body text-sm sm:text-base text-[#6c757d] leading-relaxed mb-4 sm:mb-6">
                I'm based in Cambridge, and that's where most of my clients are too. But real estate doesn't stop at a city line — buyers relocate for work, sellers move to be closer to family, and investors look wherever the numbers make sense.
              </p>
              <p className="font-body text-sm sm:text-base text-[#6c757d] leading-relaxed">
                Below is where I currently work, grouped by region. If your city isn't listed, get in touch anyway — I may still be able to help, or point you to someone who can.
              </p>
            </div>

            <div className="bg-[#f8f8f8] p-6 sm:p-8 md:p-10 border border-gray-200">
              {regionGroups.map((group, index) => (
                <div key={group.region} className={index !== 0 ? 'mt-5 sm:mt-6 pt-5 sm:pt-6 border-t border-gray-200' : ''}>
                  <h3 className="font-heading text-lg sm:text-xl font-light text-[#0a131e] mb-1">
                    {group.region}
                  </h3>
                  <p className="font-body text-sm text-[#6c757d]">{group.cities}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 bg-[#f8f8f8]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10 sm:mb-12">
            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-light text-[#0a131e] mb-3 sm:mb-4 px-4">
              How I Work Across These Markets
            </h2>
            <div className="h-px w-12 sm:w-16 bg-[#b7b7b7] mx-auto" />
          </div>

          <div
            ref={gridRef}
            className={`grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8 animate-on-scroll animate-fade-up ${gridVisible ? 'visible' : ''}`}
          >
            {principles.map((principle) => {
              const Icon = principle.icon;
              return (
                <div key={principle.title} className="bg-white p-6 sm:p-8 hover:shadow-xl transition-shadow duration-300">
                  <Icon className="w-9 h-9 sm:w-10 sm:h-10 text-[#b7b7b7] mb-4 sm:mb-5" />
                  <h3 className="font-heading text-lg sm:text-xl font-light text-[#0a131e] mb-2 sm:mb-3">
                    {principle.title}
                  </h3>
                  <p className="font-body text-sm text-[#6c757d] leading-relaxed">
                    {principle.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};

export default AreasOverview;
