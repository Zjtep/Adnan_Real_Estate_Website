import React from 'react';

export interface RegionGroupCity {
  name: string;
  href?: string;
}

interface RegionGroupProps {
  title: string;
  cities: RegionGroupCity[];
}

const RegionGroup = ({ title, cities }: RegionGroupProps) => {
  return (
    <div>
      <h3 className="font-heading text-xl sm:text-2xl font-light text-[#0a131e] mb-4 sm:mb-5">
        {title}
      </h3>
      <ul className="space-y-3 sm:space-y-4">
        {cities.map((city) => (
          <li key={city.name}>
            {city.href ? (
              <a
                href={city.href}
                className="font-body text-base sm:text-lg text-[#6c757d] hover:text-[#0a131e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0a131e] focus-visible:ring-offset-2 rounded-sm transition-colors duration-200 inline-block"
              >
                {city.name}
              </a>
            ) : (
              <span className="font-body text-base sm:text-lg text-[#6c757d]">{city.name}</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RegionGroup;
