import React, { useEffect, useState } from 'react';
import { useScrollAnimation } from '../hooks/use-scroll-animation';
import { testimonials } from '../data/testimonials';

const WIDGET_ID = '019f87563e207000842ac5c163cb2ffe8781';
const WIDGET_SCRIPT_ID = `jotform-widget-script-${WIDGET_ID}`;

const Testimonials = () => {
  const { ref, isVisible } = useScrollAnimation(0.2);
  const [widgetLoaded, setWidgetLoaded] = useState(false);

  useEffect(() => {
    const existingScript = document.getElementById(WIDGET_SCRIPT_ID);
    if (existingScript) {
      setWidgetLoaded(true);
      return;
    }

    const script = document.createElement('script');
    script.id = WIDGET_SCRIPT_ID;
    script.src = `https://www.jotform.com/website-widgets/embed/${WIDGET_ID}`;
    script.async = true;
    script.onload = () => setWidgetLoaded(true);
    document.body.appendChild(script);
  }, []);

  return (
    <section className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 bg-[#0a131e] text-white">
      <div className="max-w-5xl mx-auto">
        <div
          ref={ref}
          className={`text-center mb-8 sm:mb-12 md:mb-16 animate-on-scroll animate-fade-up ${isVisible ? 'visible' : ''}`}
        >
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-light tracking-wide mb-2 sm:mb-3 md:mb-4 text-white">
            Client Testimonials
          </h2>
          <div className="h-px w-12 sm:w-16 bg-white mx-auto mb-3 sm:mb-4 md:mb-6" />
          <p className="font-body text-sm sm:text-base md:text-lg text-white/80">
            What clients say about working with Adnan
          </p>
        </div>

        {/*
          JotForm's script renders its own markup (including ~25 review-avatar
          <img> tags with no width/height of their own) asynchronously well
          after this div mounts - measured up to a few seconds, growing from
          0 to ~355px. We don't control that markup, so the CLS-safe fix on
          our side is reserving the space up front instead of letting the
          page jump when it resolves.
        */}
        <div
          id={`JFWebsiteWidget-${WIDGET_ID}`}
          className={widgetLoaded ? 'min-h-[380px]' : 'hidden'}
        />

        {!widgetLoaded && (
          <div className="grid gap-6 sm:gap-8 md:grid-cols-2">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="border border-white/10 rounded-lg p-6 sm:p-8"
              >
                <p className="font-body text-sm sm:text-base leading-relaxed text-white/90 italic mb-4">
                  "{testimonial.text}"
                </p>
                <h4 className="font-heading text-base sm:text-lg text-white">
                  {testimonial.name}
                </h4>
                <p className="font-body text-xs sm:text-sm text-white/60">
                  {testimonial.location}
                </p>
                <div className="flex gap-0.5 mt-2">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-white text-base">★</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="text-center mt-8 sm:mt-10">
          <a
            href="https://www.google.com/maps?cid=2572326089795767621"
            target="_blank"
            rel="noreferrer"
            className="font-body text-sm sm:text-base text-white/80 underline underline-offset-4 hover:text-white transition-colors"
          >
            Read more reviews on Google
          </a>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
