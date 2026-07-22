import React, { useEffect } from 'react';
import { useScrollAnimation } from '../hooks/use-scroll-animation';

const WIDGET_ID = '019f873106c870008bfc3eac6dcdb9737e97';
const WIDGET_SCRIPT_ID = `jotform-widget-script-${WIDGET_ID}`;

const Testimonials = () => {
  const { ref, isVisible } = useScrollAnimation(0.2);

  useEffect(() => {
    if (document.getElementById(WIDGET_SCRIPT_ID)) return;

    const script = document.createElement('script');
    script.id = WIDGET_SCRIPT_ID;
    script.src = `https://www.jotform.com/website-widgets/embed/${WIDGET_ID}`;
    script.async = true;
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

        <div id={`JFWebsiteWidget-${WIDGET_ID}`} />
      </div>
    </section>
  );
};

export default Testimonials;
