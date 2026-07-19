import React from 'react';
import SearchFilters from './SearchFilters';
import { ExternalLink } from 'lucide-react';
import { Button } from './ui/button';
import { baseUrl } from '../lib/base-url';

// Realtor.ca URL - update this with Adnan's actual profile/search URL
const realtorSearchUrl = "https://www.realtor.ca/agent/2063458/adnan-khan-215-queen-st-w-unit-201b-cambridge-ontario-n3c1g6";

const PropertySearch = () => {
  return (
    <div className="container mx-auto px-4 py-8 sm:py-12">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Filters Sidebar - Hidden on mobile, shown as floating panel */}
        <div className="hidden lg:block lg:col-span-1">
          <div className="sticky top-24">
            <SearchFilters onSearch={() => {}} />
          </div>
        </div>

        {/* Mobile Filters - Floating button */}
        <div className="lg:hidden">
          <SearchFilters onSearch={() => {}} />
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#0a131e] mb-4">
            Search Live MLS Listings
          </h2>
          <p className="font-body text-[#6c757d] text-sm sm:text-base leading-relaxed mb-4">
            Set your criteria using the filters, then use the "Search Properties" button to run it against
            live MLS inventory through my Realtor.ca profile. Results there update directly from the MLS
            feed, so pricing and availability are always current, unlike a static list that goes stale the
            moment something sells.
          </p>
          <p className="font-body text-[#6c757d] text-sm sm:text-base leading-relaxed mb-6">
            Prefer a more hands-on search? Send me your must-haves, budget, and target area directly and
            I'll put together a shortlist myself and flag anything new before it's widely seen.
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <a href={realtorSearchUrl} target="_blank" rel="noreferrer">
              <Button
                size="lg"
                className="w-full sm:w-auto font-button tracking-wider bg-[#0a131e] hover:bg-[#1a2330] px-8"
              >
                <span className="!text-white font-medium flex items-center gap-2">
                  Search Live MLS Listings
                  <ExternalLink className="w-4 h-4" />
                </span>
              </Button>
            </a>
            <a href={`${baseUrl}/contact`}>
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto font-button tracking-wider border-2 border-[#0a131e] text-[#0a131e] hover:bg-[#0a131e] hover:text-white px-8"
              >
                Tell Me What You're Looking For
              </Button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertySearch;
