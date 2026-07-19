import React, { useState, useEffect } from 'react';

const cities = ['Cambridge', 'Waterloo', 'Toronto', 'Oakville', 'London', 'Mississauga'];

const slides = [
  {
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=80&auto=format',
    mobileImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1080&q=75&auto=format',
    alt: 'Modern Luxury Home Exterior'
  },
  {
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&q=80&auto=format',
    mobileImage: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1080&q=75&auto=format',
    alt: 'Elegant Living Room Interior'
  },
  {
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1920&q=80&auto=format',
    mobileImage: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1080&q=75&auto=format',
    alt: 'Beautiful Kitchen Design'
  },
  {
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1920&q=80&auto=format',
    mobileImage: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1080&q=75&auto=format',
    alt: 'Stunning Home at Sunset'
  },
  {
    image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1920&q=80&auto=format',
    mobileImage: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1080&q=75&auto=format',
    alt: 'Contemporary Living Space'
  },
  {
    image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1920&q=80&auto=format',
    mobileImage: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1080&q=75&auto=format',
    alt: 'Luxury Bedroom Suite'
  },
  {
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1920&q=80&auto=format',
    mobileImage: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1080&q=75&auto=format',
    alt: 'Elegant Property Exterior'
  }
];

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Check if mobile
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 8000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setScrolled(scrollPosition > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative w-full overflow-hidden bg-gray-900 h-screen">
      {/* Image Backgrounds */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <picture>
            <source 
              media="(max-width: 767px)" 
              srcSet={slide.mobileImage}
            />
            <source 
              media="(min-width: 768px)" 
              srcSet={slide.image}
            />
            <img
              src={slide.image}
              alt={slide.alt}
              width={1920}
              height={1080}
              className="h-full w-full object-cover"
              loading={index === 0 ? 'eager' : 'lazy'}
              style={{
                objectPosition: 'center',
                minHeight: '100%',
                minWidth: '100%'
              }}
            />
          </picture>
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
        </div>
      ))}

      {/* Mobile content - simplified, always visible, no scroll-driven fade */}
      {isMobile && (
        <div className="relative z-10 flex h-full flex-col items-center justify-end gap-5 px-6 pb-20 text-center">
          <div className="flex flex-col items-center gap-3">
            <span
              className="font-heading text-white/70"
              style={{
                fontSize: '0.75em',
                fontWeight: 400,
                letterSpacing: '0.3em',
                textTransform: 'uppercase',
                textShadow: '0 0 0.556em rgba(0, 0, 0, 0.25)',
              }}
            >
              Serving
            </span>
            <div className="flex flex-wrap items-center justify-center gap-2 px-2">
              {cities.map((city) => (
                <span
                  key={city}
                  className="font-heading text-white border border-white/40 rounded-full"
                  style={{
                    fontSize: '0.85em',
                    fontWeight: 300,
                    letterSpacing: '0.04em',
                    padding: '0.35em 0.9em',
                    backgroundColor: 'rgba(255, 255, 255, 0.06)',
                    textShadow: '0 0 0.556em rgba(0, 0, 0, 0.25)',
                  }}
                >
                  {city}
                </span>
              ))}
            </div>
          </div>

          <a
            href="/listings"
            className="group relative bg-transparent font-semibold px-6 py-3 text-sm border border-white overflow-hidden transition-all duration-300"
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              letterSpacing: '0.05em',
            }}
          >
            <span className="relative z-10 inline-block text-white">FIND YOUR DREAM HOME</span>
            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </a>
        </div>
      )}

      {/* Content - Changes on scroll - Desktop only */}
      {!isMobile && (
        <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
          {/* City Names - Visible at top, fades out on scroll */}
          <div
            className={`flex flex-col items-center gap-5 transition-opacity duration-500 ${scrolled ? 'opacity-0' : 'opacity-100'}`}
            style={{
              paddingTop: '75vh',
              width: '100%',
            }}
          >
            <span
              className="font-heading"
              style={{
                fontSize: '0.9em',
                fontWeight: 400,
                letterSpacing: '0.35em',
                textTransform: 'uppercase',
                color: 'rgba(255, 255, 255, 0.75)',
                textShadow: '0 0 0.556em rgba(0, 0, 0, 0.25)',
              }}
            >
              Serving
            </span>
            <div
              className="flex flex-wrap items-center justify-center gap-3 px-6"
              style={{ maxWidth: '56em' }}
            >
              {cities.map((city) => (
                <span
                  key={city}
                  className="font-heading border border-white/40 rounded-full"
                  style={{
                    fontSize: '1.1em',
                    fontWeight: 300,
                    letterSpacing: '0.06em',
                    color: '#ffffff',
                    padding: '0.5em 1.4em',
                    backgroundColor: 'rgba(255, 255, 255, 0.06)',
                    textShadow: '0 0 0.556em rgba(0, 0, 0, 0.25)',
                  }}
                >
                  {city}
                </span>
              ))}
            </div>
          </div>

          {/* Button - Fades in on scroll */}
          <div 
            className={`absolute inset-0 flex flex-col items-center justify-center transition-opacity duration-500 ${
              scrolled ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <a
              href="/listings"
              className="group relative bg-transparent font-semibold px-8 py-4 text-lg border border-white overflow-hidden transition-all duration-300"
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                letterSpacing: '0.05em',
                color: '#ffffff !important'
              }}
            >
              <span 
                className="relative z-10 inline-block transition-all duration-300"
                style={{ color: '#ffffff' }}
              >
                FIND YOUR DREAM HOME
              </span>
              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </a>
          </div>
        </div>
      )}

      {/* Slide Indicators - Positioned at bottom on mobile */}
      <div className={`absolute ${isMobile ? 'bottom-4' : 'bottom-6'} left-1/2 transform -translate-x-1/2 flex gap-2 z-20`}>
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-1 transition-all duration-300 ${
              index === currentSlide 
                ? `${isMobile ? 'w-6' : 'w-8'} bg-white` 
                : 'w-1 bg-white/50 hover:bg-white/75'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;
