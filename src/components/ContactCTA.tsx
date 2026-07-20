import React from 'react';
import { baseUrl } from '../lib/base-url';
import { useScrollAnimation } from '../hooks/use-scroll-animation';

const CONTACT_CTA_IMAGE = '/images/myidealrealtor__1749596416_3652201906422112613_8288248211.jpg';

const ContactCTA = () => {
  const { ref, isVisible } = useScrollAnimation(0.2);

  return (
    <section className="relative h-[50vh] md:h-[60vh] w-full overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={CONTACT_CTA_IMAGE}
          alt="Modern home exterior"
          width={1200}
          height={800}
          loading="lazy"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a131e]/70 via-[#0a131e]/60 to-[#0a131e]/80" />
      </div>

      <div
        ref={ref}
        className={`relative z-10 flex h-full flex-col items-center justify-center px-4 sm:px-6 text-center animate-on-scroll animate-fade-up ${isVisible ? 'visible' : ''}`}
      >
        <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light tracking-wide text-white mb-4 sm:mb-6 px-4">
          Let's Start a Conversation
        </h2>
        <div className="h-px w-16 sm:w-24 mb-4 sm:mb-6 bg-white/50" />
        <p className="font-body text-sm sm:text-base md:text-lg lg:text-xl font-light text-white/90 max-w-3xl mb-6 sm:mb-8 px-4">
          Whether you're buying, selling, or just have questions about the market, I'm here to help.
        </p>
        <a
          href={`${baseUrl}/contact`}
          className="contact-cta-button inline-block font-button text-xs sm:text-sm tracking-wider px-8 sm:px-10 py-3.5 sm:py-4 rounded-md transition-all duration-300 hover:scale-105"
        >
          CONTACT ME TODAY
        </a>
      </div>
    </section>
  );
};

export default ContactCTA;
