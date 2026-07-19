import React from 'react';
import { Button } from './ui/button';
import { baseUrl } from '../lib/base-url';

// Realtor.ca URL - update this with Adnan's actual profile/listings URL
const realtorAllListingsUrl = "https://www.realtor.ca/agent/2063458/adnan-khan-215-queen-st-w-unit-201b-cambridge-ontario-n3c1g6";

const FeaturedListings = () => {
  return (
    <section className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 bg-white">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light tracking-wide text-[#1a1a1a] mb-3 sm:mb-4 px-4">
          Current Listings
        </h2>
        <div className="h-px w-12 sm:w-16 bg-[#b7b7b7] mx-auto mb-4 sm:mb-6" />
        <p className="font-body text-sm sm:text-base lg:text-lg text-gray-600 mb-4 px-4">
          View up-to-date, active listings in Cambridge and surrounding areas on my Realtor.ca profile.
        </p>
        <p className="font-body text-sm sm:text-base text-gray-600 mb-8 sm:mb-10 px-4">
          I don't publish a curated selection here, because a hand-picked list goes stale the moment something sells or a new property hits the market. Instead, the link below pulls live, current inventory directly from the MLS through my Realtor.ca profile, so what you see is always up to date. If you'd rather have new listings sent to you as they come up, or want a second set of eyes on what's already out there, get in{' '}
          <a href={`${baseUrl}/contact`} className="text-[#0a131e] underline hover:no-underline">
            touch directly
          </a>.
        </p>

        <a href={realtorAllListingsUrl} target="_blank" rel="noreferrer">
          <Button
            size="lg"
            variant="outline"
            className="bg-white hover:bg-[#0a131e] hover:text-white border-2 border-[#0a131e] text-[#0a131e] font-button tracking-wider px-6 sm:px-10 py-4 sm:py-6 text-sm sm:text-base w-full sm:w-auto"
          >
            VIEW ALL LISTINGS
          </Button>
        </a>
      </div>
    </section>
  );
};

export default FeaturedListings;
