export interface VideoTourItem {
  videoId: string;
  videoTitle: string;
  location: string;
  caption: string;
}

export const videoTours: VideoTourItem[] = [
  {
    videoId: 'V8VuR2pqfFg',
    videoTitle: 'A walkthrough of a home on Blossomfield Crescent in Galt, Cambridge',
    location: 'Galt, Cambridge',
    caption: 'Blossomfield Crescent, in the west end of Galt.',
  },
  {
    videoId: 'gicXr7FltDQ',
    videoTitle: 'A walkthrough of a townhome on Hespeler Road in Cambridge',
    location: 'Hespeler, Cambridge',
    caption: 'A townhome tour on Hespeler Road.',
  },
  {
    videoId: 'bpg9smr2XbM',
    videoTitle: 'A walkthrough of a home on Redfox Road in Waterloo',
    location: 'Waterloo',
    caption: 'Redfox Road, an established, family-oriented street.',
  },
  {
    videoId: 'c3_rxGUrw_I',
    videoTitle: 'A walkthrough of a home on White Pine Crescent in Waterloo',
    location: 'Waterloo',
    caption: 'White Pine Crescent, another quiet Waterloo street.',
  },
];
