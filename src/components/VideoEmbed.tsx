import React, { useState } from 'react';
import { Play } from 'lucide-react';
import { AspectRatio } from './ui/aspect-ratio';

interface VideoEmbedProps {
  videoId: string;
  videoTitle: string;
  thumbnail?: string;
  className?: string;
}

const VideoEmbed = ({ videoId, videoTitle, thumbnail, className = '' }: VideoEmbedProps) => {
  const [playing, setPlaying] = useState(false);

  return (
    <div className={`relative w-full overflow-hidden border border-gray-200 ${className}`}>
      <AspectRatio ratio={16 / 9}>
        {playing ? (
          <iframe
            className="h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
            title={videoTitle}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group relative h-full w-full"
            aria-label={`Play video: ${videoTitle}`}
          >
            <img
              src={thumbnail ?? `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
              alt={videoTitle}
              width={1280}
              height={720}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-[#0a131e]/25 group-hover:bg-[#0a131e]/15 transition-colors duration-300" />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-white/95 shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Play className="w-5 h-5 sm:w-6 sm:h-6 text-[#0a131e] ml-0.5" fill="#0a131e" />
              </span>
            </span>
          </button>
        )}
      </AspectRatio>
    </div>
  );
};

export default VideoEmbed;
