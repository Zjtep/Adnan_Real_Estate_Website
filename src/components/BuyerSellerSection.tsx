import React from 'react';
import { Search, Handshake } from 'lucide-react';
import type { Area } from '../data/areas';
import { baseUrl } from '../lib/base-url';
import { useScrollAnimation } from '../hooks/use-scroll-animation';

interface BuyerSellerSectionProps {
  area: Area;
}

const BuyerSellerSection = ({ area }: BuyerSellerSectionProps) => {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <section className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 bg-[#f8f8f8]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10 sm:mb-12">
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-light text-[#0a131e] mb-3 sm:mb-4 px-4">
            Buying Or Selling In {area.name}
          </h2>
          <div className="h-px w-12 sm:w-16 bg-[#b7b7b7] mx-auto" />
        </div>

        <div
          ref={ref}
          className={`grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8 animate-on-scroll animate-fade-up ${isVisible ? 'visible' : ''}`}
        >
          <div className="bg-white p-6 sm:p-8 md:p-10 border border-gray-200 hover:shadow-xl transition-shadow duration-300 flex flex-col">
            <Search className="w-9 h-9 sm:w-10 sm:h-10 text-[#b7b7b7] mb-4 sm:mb-5" />
            <h3 className="font-heading text-xl sm:text-2xl font-light text-[#0a131e] mb-3 sm:mb-4">
              Buying in {area.name}
            </h3>
            <p className="font-body text-sm sm:text-base text-[#6c757d] leading-relaxed mb-6 sm:mb-8">
              {area.buyerNote}
            </p>
            <a href={`${baseUrl}/buyers`} className="mt-auto">
              <button
                className="w-full sm:w-auto rounded-full bg-[#0a131e] font-button tracking-wider text-xs sm:text-sm px-6 sm:px-8 py-3.5 sm:py-4 hover:bg-[#1a2330] transition-colors duration-300"
                style={{ color: '#ffffff' }}
              >
                START BUYING
              </button>
            </a>
          </div>

          <div className="bg-white p-6 sm:p-8 md:p-10 border border-gray-200 hover:shadow-xl transition-shadow duration-300 flex flex-col">
            <Handshake className="w-9 h-9 sm:w-10 sm:h-10 text-[#b7b7b7] mb-4 sm:mb-5" />
            <h3 className="font-heading text-xl sm:text-2xl font-light text-[#0a131e] mb-3 sm:mb-4">
              Selling in {area.name}
            </h3>
            <p className="font-body text-sm sm:text-base text-[#6c757d] leading-relaxed mb-6 sm:mb-8">
              {area.sellerNote}
            </p>
            <a href={`${baseUrl}/sellers`} className="mt-auto">
              <button
                className="w-full sm:w-auto rounded-full bg-transparent font-button tracking-wider text-xs sm:text-sm px-6 sm:px-8 py-3.5 sm:py-4 hover:bg-[#0a131e] hover:!text-white transition-colors duration-300"
                style={{ color: '#0a131e', border: '2px solid #0a131e' }}
              >
                START SELLING
              </button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BuyerSellerSection;
