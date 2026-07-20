import React from 'react';
import type { Area } from '../data/areas';
import AreaHero from './AreaHero';
import AreaOverview from './AreaOverview';
import NeighbourhoodGrid from './NeighbourhoodGrid';
import BuyerSellerSection from './BuyerSellerSection';
import LocalLifestyleSection from './LocalLifestyleSection';
import NearbyAreas from './NearbyAreas';
import AreaCTA from './AreaCTA';
import VideoSection from './VideoSection';

interface AreaPageTemplateProps {
  area: Area;
  otherAreas: Area[];
}

const AreaPageTemplate = ({ area, otherAreas }: AreaPageTemplateProps) => {
  return (
    <>
      <AreaHero area={area} />
      <AreaOverview area={area} />
      <NeighbourhoodGrid area={area} />
      {area.videoTour && (
        <VideoSection
          videoId={area.videoTour.videoId}
          videoTitle={area.videoTour.videoTitle}
          heading={area.videoTour.heading}
          intro={area.videoTour.intro}
          background="white"
        />
      )}
      <BuyerSellerSection area={area} />
      <LocalLifestyleSection area={area} />
      <NearbyAreas otherAreas={otherAreas} />
      <AreaCTA area={area} />
    </>
  );
};

export default AreaPageTemplate;
