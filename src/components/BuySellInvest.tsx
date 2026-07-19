import React from 'react';
import { baseUrl } from '../lib/base-url';
import { useScrollAnimation } from '../hooks/use-scroll-animation';

const panels = [
  {
    id: 'buy',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop',
    title: 'Buy',
    description: 'Click below to explore our expert tips and personalized buying services.',
    cta: 'Find Your Dream Home!',
    href: `${baseUrl}/buyers`,
  },
  {
    id: 'sell',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1600&auto=format&fit=crop',
    title: 'Sell',
    description: "Maximize your home's value with our proven strategies. Learn more about how we can help you sell quickly and profitably.",
    cta: 'Free Home Evaluation!',
    href: `${baseUrl}/sellers`,
  },
  {
    id: 'invest',
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1600&auto=format&fit=crop',
    title: 'Invest',
    description: 'Discover the secrets to smart real estate investing. Click here to unlock opportunities and grow your portfolio.',
    cta: 'Build Your Net Worth Today!',
    href: `${baseUrl}/contact`,
  },
];

const BuySellInvest = () => {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <section className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 bg-white">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10 md:gap-8 animate-on-scroll animate-fade-up ${isVisible ? 'visible' : ''}`}
      >
        {panels.map((panel) => (
          <div key={panel.id} className="flex flex-col">
            <div className="relative h-64 sm:h-72 md:h-80 overflow-hidden mb-5 sm:mb-6 group">
              <img
                src={panel.image}
                alt={panel.title}
                width={1600}
                height={900}
                loading="lazy"
                className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>

            <h3 className="font-heading text-xl sm:text-2xl font-light text-[#0a131e] mb-2 sm:mb-3">
              {panel.title}
            </h3>

            <p className="font-body text-sm sm:text-base text-[#6c757d] leading-relaxed mb-6 sm:mb-8">
              {panel.description}
            </p>

            <a href={panel.href} className="mt-auto">
              <button
                className="w-full sm:w-auto rounded-full bg-[#0a131e] font-button tracking-wider text-xs sm:text-sm px-6 sm:px-8 py-4 hover:bg-[#1a2330] transition-colors duration-300"
                style={{ color: '#ffffff' }}
              >
                {panel.cta.toUpperCase()}
              </button>
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default BuySellInvest;
