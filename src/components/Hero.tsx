import React, { useState, useEffect } from 'react';
import type { ResponsiveImage } from '../lib/localImage';

const cities = ['Cambridge', 'Waterloo', 'Toronto', 'Oakville', 'London', 'Mississauga'];

export interface HeroSlide extends ResponsiveImage {
  alt: string;
}

interface HeroProps {
  slides: HeroSlide[];
}

const Hero = ({ slides }: HeroProps) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [otherSlidesReady, setOtherSlidesReady] = useState(false);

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
    // Slides 2+ sit at inset-0 like slide 1, so native `loading="lazy"` never
    // actually defers them (they're always "in viewport"). Delay mounting
    // their <img> tags so they don't compete with slide 1 for bandwidth
    // while the browser is still determining the LCP element.
    const timer = setTimeout(() => setOtherSlidesReady(true), 2500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 8000);

    return () => clearInterval(timer);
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
          {(index === 0 || otherSlidesReady) && (
            <img
              src={slide.src}
              srcSet={slide.srcSet}
              sizes="100vw"
              alt={slide.alt}
              width={slide.width}
              height={slide.height}
              className="h-full w-full object-cover"
              loading={index === 0 ? 'eager' : 'lazy'}
              fetchPriority={index === 0 ? 'high' : 'low'}
              decoding={index === 0 ? 'sync' : 'async'}
              style={{
                objectPosition: 'center',
                minHeight: '100%',
                minWidth: '100%'
              }}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
        </div>
      ))}

      {/* Mobile content - always visible, no scroll-driven fade */}
      {isMobile && (
        <div className="relative z-10 flex h-full flex-col items-center justify-end gap-4 px-6 pb-8 text-center">
          <div className="flex flex-col items-center gap-2">
            <h1
              className="font-heading text-white"
              style={{
                fontSize: '1.5em',
                fontWeight: 300,
                letterSpacing: '0.02em',
                textShadow: '0 0 0.556em rgba(0, 0, 0, 0.25)',
              }}
            >
              Cambridge &amp; Waterloo Region Real Estate Agent
            </h1>
            <span
              className="font-heading text-white/70"
              style={{
                fontSize: '0.7em',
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
                    fontSize: '0.8em',
                    fontWeight: 300,
                    letterSpacing: '0.04em',
                    padding: '0.3em 0.8em',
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
            href="https://www.realtor.ca/map#Sort=6-D&IndividualId=2063458&IncludePins=1&Currency=CAD"
            target="_blank"
            rel="noreferrer"
            className="group relative bg-transparent font-semibold px-6 py-3 text-sm border border-white overflow-hidden transition-all duration-300"
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              letterSpacing: '0.05em',
            }}
          >
            <span className="relative z-10 inline-block text-white">FIND YOUR DREAM HOME</span>
            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </a>

          <div className="flex gap-2">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-1 transition-all duration-300 ${
                  index === currentSlide ? 'w-6 bg-white' : 'w-1 bg-white/50 hover:bg-white/75'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      )}

      {/* Desktop content - always visible, no scroll-driven fade */}
      {!isMobile && (
        <div className="relative z-10 flex h-full flex-col items-center justify-end gap-6 px-6 pb-14 text-center">
          <h1
            className="font-heading text-white"
            style={{
              fontSize: '1.8em',
              fontWeight: 300,
              letterSpacing: '0.02em',
              textShadow: '0 0 0.556em rgba(0, 0, 0, 0.25)',
            }}
          >
            Cambridge &amp; Waterloo Region Real Estate Agent
          </h1>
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

          <a
            href="https://www.realtor.ca/map#Sort=6-D&IndividualId=2063458&IncludePins=1&Currency=CAD"
            target="_blank"
            rel="noreferrer"
            className="group relative bg-transparent font-semibold px-8 py-4 text-lg border border-white overflow-hidden transition-all duration-300"
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              letterSpacing: '0.05em',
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

          <div className="flex gap-2">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-1 transition-all duration-300 ${
                  index === currentSlide ? 'w-8 bg-white' : 'w-1 bg-white/50 hover:bg-white/75'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default Hero;
