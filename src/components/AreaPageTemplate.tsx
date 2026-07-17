import React from 'react';
import type { Area } from '../data/areas';
import AreaHero from './AreaHero';
import AreaOverview from './AreaOverview';
import NeighbourhoodGrid from './NeighbourhoodGrid';
import MarketHighlights from './MarketHighlights';
import BuyerSellerSection from './BuyerSellerSection';
import LocalLifestyleSection from './LocalLifestyleSection';
import NearbyAreas from './NearbyAreas';
import AreaCTA from './AreaCTA';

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
      <MarketHighlights area={area} />
      <BuyerSellerSection area={area} />
      <LocalLifestyleSection area={area} />
      <NearbyAreas otherAreas={otherAreas} />
      <AreaCTA area={area} />
    </>
  );
};

export default AreaPageTemplate;
