import React from 'react';
import { TrendingUp } from 'lucide-react';
import type { Area } from '../data/areas';
import { baseUrl } from '../lib/base-url';
import { useScrollAnimation } from '../hooks/use-scroll-animation';

interface MarketHighlightsProps {
  area: Area;
}

const MarketHighlights = ({ area }: MarketHighlightsProps) => {
  const { ref, isVisible } = useScrollAnimation(0.1);
  const hasStats = area.marketStats.length > 0;

  return (
    <section className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10 sm:mb-12">
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-light text-[#0a131e] mb-3 sm:mb-4 px-4">
            {area.name} Market Snapshot
          </h2>
          <div className="h-px w-12 sm:w-16 bg-[#b7b7b7] mx-auto" />
        </div>

        {hasStats ? (
          <div
            ref={ref}
            className={`grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 md:gap-8 animate-on-scroll animate-fade-up ${isVisible ? 'visible' : ''}`}
          >
            {area.marketStats.map((stat) => (
              <div
                key={stat.label}
                className="bg-[#f8f8f8] p-6 sm:p-8 border border-gray-200 text-center"
              >
                <p className="font-heading text-3xl sm:text-4xl font-light text-[#0a131e] mb-2">
                  {stat.value}
                </p>
                <p className="font-body text-xs sm:text-sm uppercase tracking-widest text-[#b7b7b7] mb-1">
                  {stat.label}
                </p>
                {stat.note && (
                  <p className="font-body text-xs text-[#6c757d]">{stat.note}</p>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div
            ref={ref}
            className={`max-w-2xl mx-auto bg-[#f8f8f8] p-8 sm:p-10 border border-gray-200 text-center animate-on-scroll animate-fade-up ${isVisible ? 'visible' : ''}`}
          >
            <TrendingUp className="w-8 h-8 text-[#b7b7b7] mx-auto mb-4" />
            <h3 className="font-heading text-lg sm:text-xl font-light text-[#0a131e] mb-2 sm:mb-3">
              Current Figures Available On Request
            </h3>
            <p className="font-body text-sm text-[#6c757d] leading-relaxed mb-6 sm:mb-8">
              I keep a close eye on pricing and activity in {area.name}, but I don't publish numbers here that go stale. Ask me directly for a current read on prices, inventory, and how long homes are taking to sell.
            </p>
            <a href={`${baseUrl}/contact`}>
              <button
                className="rounded-full bg-[#0a131e] font-button tracking-wider text-xs sm:text-sm px-8 py-3.5 sm:py-4 hover:bg-[#1a2330] transition-colors duration-300"
                style={{ color: '#ffffff' }}
              >
                GET CURRENT NUMBERS
              </button>
            </a>
          </div>
        )}
      </div>
    </section>
  );
};

export default MarketHighlights;
