import React, { useState } from 'react';
import { Button } from './ui/button';
import { baseUrl } from '../lib/base-url';
import { Award, Handshake, Megaphone, LineChart } from 'lucide-react';

const RELOCATING_IMAGE = '/images/myidealrealtor__1749596416_3652201906422015281_8288248211.jpg';

const benefits = [
  {
    icon: LineChart,
    title: 'Data-Backed Pricing',
    description: "List too high and a home sits, drawing lowball offers once buyers notice. List too low and you leave money on the table. Adnan prices against recent, comparable sales in your specific pocket of Cambridge so the number is defensible from day one."
  },
  {
    icon: Megaphone,
    title: 'A Full Marketing Team',
    description: 'Professional photography, staging guidance, and exposure on both the local and GTA MLS boards, coordinated through the Shaw Realty Group team rather than squeezed in between everything else on one agent\'s plate.'
  },
  {
    icon: Handshake,
    title: 'Skilled Negotiation',
    description: "When an offer comes in, price is only one piece of it. Adnan walks you through closing dates, conditions, and buyer financing so you're comparing offers on their real strength, not just the headline number."
  },
  {
    icon: Award,
    title: 'Local Market Knowledge',
    description: "Galt, Preston, and Hespeler each price differently street to street. Adnan lives in Cambridge and works these neighbourhoods daily, so pricing and marketing decisions are grounded in what's actually moving, not a generic citywide average."
  }
];

const SellersWhy = () => {
  const [isHovering, setIsHovering] = useState(false);

  return (
    <section className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 bg-[#f8f8f8]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-12 md:mb-16">
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-[#0a131e] mb-3 sm:mb-4 px-4">
            Why Sellers Choose Adnan
          </h2>
          <div className="h-px w-12 sm:w-16 bg-[#b7b7b7] mx-auto mb-4 sm:mb-6" />
          <p className="font-body text-sm sm:text-base lg:text-lg text-[#0e1721] max-w-3xl mx-auto px-4">
            Selling a home well takes more than a sign on the lawn. Here's what that looks like in practice.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8 mb-10 sm:mb-12 md:mb-16">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div key={index} className="bg-white p-6 sm:p-8 hover:shadow-xl transition-shadow duration-300">
                <Icon className="w-10 h-10 sm:w-12 sm:h-12 text-[#b7b7b7] mb-4 sm:mb-6" />
                <h3 className="font-heading text-xl sm:text-2xl font-light text-[#0a131e] mb-3 sm:mb-4">
                  {benefit.title}
                </h3>
                <p className="font-body text-sm sm:text-base text-[#0e1721] leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Additional Info Section */}
        <div className="bg-white p-6 sm:p-8 md:p-12 lg:p-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-center">
            <div>
              <h3 className="font-heading text-2xl sm:text-3xl font-light text-[#0a131e] mb-4 sm:mb-6">
                Downsizing, Relocating, or Upgrading?
              </h3>
              <p className="font-body text-sm sm:text-base lg:text-lg text-[#0e1721] leading-relaxed mb-4 sm:mb-6">
                Every seller's situation is a little different. Some are downsizing after the kids move out, some are relocating for work, and some are simply ready for more space. Adnan starts with a conversation about your timeline and goals before recommending a pricing or marketing strategy.
              </p>
              <p className="font-body text-sm sm:text-base lg:text-lg text-[#0e1721] leading-relaxed mb-6 sm:mb-8">
                If you're buying your next home at the same time, he'll help you think through how to sequence the two so you're not carrying two mortgages or scrambling for a place to stay in between.
              </p>
              <a href={`${baseUrl}/contact`}>
                <Button
                  size="lg"
                  className="font-button tracking-wider px-6 sm:px-10 py-4 sm:py-6 text-sm sm:text-base transition-all duration-300 !bg-transparent hover:!bg-[#0a131e] w-full sm:w-auto"
                  style={{
                    backgroundColor: isHovering ? '#0a131e !important' : 'transparent !important',
                    color: isHovering ? 'white' : '#0a131e',
                    borderWidth: '2px',
                    borderColor: isHovering ? 'white' : '#0a131e'
                  }}
                  onMouseEnter={() => setIsHovering(true)}
                  onMouseLeave={() => setIsHovering(false)}
                >
                  DISCUSS YOUR TIMELINE
                </Button>
              </a>
            </div>

            <div className="relative h-[300px] sm:h-[400px] lg:h-[500px] overflow-hidden order-first lg:order-last">
              <img
                src={RELOCATING_IMAGE}
                alt="A Cambridge, Ontario home ready to list"
                width={1200}
                height={800}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SellersWhy;
