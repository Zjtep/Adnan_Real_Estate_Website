import React from 'react';
import VideoEmbed from './VideoEmbed';
import { useScrollAnimation } from '../hooks/use-scroll-animation';

interface VideoSectionProps {
  videoId: string;
  videoTitle: string;
  heading?: string;
  intro?: string;
  thumbnail?: string;
  background?: 'white' | 'muted';
}

const VideoSection = ({
  videoId,
  videoTitle,
  heading,
  intro,
  thumbnail,
  background = 'white',
}: VideoSectionProps) => {
  const { ref, isVisible } = useScrollAnimation(0.15);

  const bgClass = background === 'muted' ? 'bg-[#f8f8f8]' : 'bg-white';

  return (
    <section className={`py-12 sm:py-16 md:py-24 px-4 sm:px-6 ${bgClass}`}>
      <div className="max-w-4xl mx-auto">
        {heading && (
          <div className="text-center mb-8 sm:mb-10">
            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-light text-[#0a131e] mb-3 sm:mb-4 px-4">
              {heading}
            </h2>
            <div className="h-px w-12 sm:w-16 bg-[#b7b7b7] mx-auto mb-4 sm:mb-6" />
            {intro && (
              <p className="font-body text-sm sm:text-base text-[#6c757d] leading-relaxed max-w-2xl mx-auto px-4">
                {intro}
              </p>
            )}
          </div>
        )}

        <div
          ref={ref}
          className={`animate-on-scroll animate-fade-up ${isVisible ? 'visible' : ''}`}
        >
          <VideoEmbed videoId={videoId} videoTitle={videoTitle} thumbnail={thumbnail} />
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
