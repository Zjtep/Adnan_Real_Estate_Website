import React from 'react';
import VideoEmbed from './VideoEmbed';
import { videoTours } from '../data/videoTours';
import { useScrollAnimation } from '../hooks/use-scroll-animation';

const VideoGallery = () => {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <section className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 bg-[#f8f8f8]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10 sm:mb-12">
          <span className="font-body text-xs sm:text-sm tracking-widest text-[#0e1721] uppercase">
            Video Tours
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-light text-[#0a131e] mt-3 sm:mt-4 mb-3 sm:mb-4 px-4">
            A Look At A Few Homes
          </h2>
          <div className="h-px w-12 sm:w-16 bg-[#b7b7b7] mx-auto mb-4 sm:mb-6" />
          <p className="font-body text-sm sm:text-base text-[#6c757d] max-w-2xl mx-auto px-4">
            Short walkthroughs from Cambridge and Waterloo, the two areas I work most closely with.
          </p>
        </div>

        <div
          ref={ref}
          className={`grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 animate-on-scroll animate-fade-up ${isVisible ? 'visible' : ''}`}
        >
          {videoTours.map((tour) => (
            <div key={tour.videoId} className="bg-white border border-gray-200 hover:shadow-xl transition-shadow duration-300">
              <VideoEmbed videoId={tour.videoId} videoTitle={tour.videoTitle} />
              <div className="p-5 sm:p-6">
                <p className="font-body text-[11px] uppercase tracking-widest text-[#b7b7b7] mb-1">
                  {tour.location}
                </p>
                <p className="font-body text-sm text-[#0a131e]">
                  {tour.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VideoGallery;
