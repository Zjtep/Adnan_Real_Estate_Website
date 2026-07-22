import React from 'react';
import { Button } from './ui/button';
import { baseUrl } from '../lib/base-url';
import { useScrollAnimation } from '../hooks/use-scroll-animation';
import { Search, Bell, ClipboardList } from 'lucide-react';

const REALTOR_SEARCH_URL =
  'https://www.realtor.ca/map#Sort=6-D&IndividualId=2063458&IncludePins=1&Currency=CAD';

const features = [
  {
    icon: Search,
    title: 'Live MLS Search',
    description:
      "Every listing on Realtor.ca is pulled directly from the MLS, so what you see is what's actually on the market right now, not a static page that goes stale between updates.",
  },
  {
    icon: Bell,
    title: 'Custom Search Alerts',
    description:
      "Tell Adnan your budget, must-haves, and preferred neighbourhoods, and he'll set up a saved search that flags new listings the moment they hit the market.",
  },
  {
    icon: ClipboardList,
    title: 'A Curated Shortlist',
    description:
      'Rather than scrolling through hundreds of results, Adnan can hand you a short, honest list of homes worth actually seeing, based on what he knows about the streets and buildings behind the listing photos.',
  },
];

const HomesForSaleOverview = () => {
  const { ref, isVisible } = useScrollAnimation(0.2);

  return (
    <section className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 bg-white">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto animate-on-scroll animate-fade-up ${isVisible ? 'visible' : ''}`}
      >
        <div className="max-w-3xl mb-10 sm:mb-12 md:mb-16">
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-[#0a131e] mb-3 sm:mb-4">
            Why This Page Doesn't Show a Listing Grid
          </h2>
          <div className="h-px w-12 sm:w-16 bg-[#b7b7b7] mb-4 sm:mb-6" />
          <p className="font-body text-sm sm:text-base text-[#6c757d] leading-relaxed mb-4 sm:mb-6">
            A lot of real estate websites publish a page of "current listings" that quietly falls out of date the moment a home sells, which ends up wasting a buyer's time more than it helps. Instead, this page connects you straight to Adnan's live Realtor.ca search, the same MLS feed used by every agent in Cambridge and the Waterloo Region, so the homes you see are always current.
          </p>
          <p className="font-body text-sm sm:text-base text-[#6c757d] leading-relaxed mb-8 sm:mb-10">
            You're welcome to browse it on your own, but most buyers get more out of telling Adnan what they're looking for first. He can set up a saved search, flag homes before they're widely seen, and give you a straight read on a listing before you spend a Saturday touring it.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <a href={REALTOR_SEARCH_URL} target="_blank" rel="noreferrer">
              <Button
                size="lg"
                className="font-button tracking-wider px-6 sm:px-10 py-4 sm:py-6 text-sm sm:text-base transition-all duration-300 !bg-transparent hover:!bg-[#0a131e] hover:!text-white w-full sm:w-auto"
                style={{
                  color: '#0a131e',
                  borderWidth: '2px',
                  borderColor: '#0a131e',
                }}
              >
                SEARCH LIVE LISTINGS
              </Button>
            </a>
            <a href={`${baseUrl}/contact`}>
              <Button
                size="lg"
                className="font-button tracking-wider px-6 sm:px-10 py-4 sm:py-6 text-sm sm:text-base transition-all duration-300 !bg-[#0a131e] hover:!bg-[#1a2330] !text-white w-full sm:w-auto"
              >
                TELL ADNAN WHAT YOU WANT
              </Button>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div key={feature.title} className="bg-[#f8f8f8] p-6 sm:p-8 border border-gray-200">
                <Icon className="w-8 h-8 sm:w-10 sm:h-10 text-[#b7b7b7] mb-4 sm:mb-6" />
                <h3 className="font-heading text-lg sm:text-xl font-light text-[#0a131e] mb-2 sm:mb-3">
                  {feature.title}
                </h3>
                <p className="font-body text-sm sm:text-base text-[#0e1721] leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HomesForSaleOverview;
