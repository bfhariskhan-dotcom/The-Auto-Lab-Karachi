export interface GalleryMediaItem {
  id: string;
  type: 'image' | 'video';
  src: string;
  poster?: string;
  alt?: string;
}

export const CEO_VISION_IMAGE =
  'https://i.postimg.cc/RCYV3yBH/Whats-App-Image-2026-12-04-at-4-54-18-AM.jpg';

export const WORKSHOP_GOOGLE_MAPS_LINK =
  'https://maps.app.goo.gl/veuetrGe5peBe3Nk8?g_st=ic';

export const WORKSHOP_GOOGLE_MAPS_EMBED =
  'https://maps.google.com/maps?q=The+Auto+Lab,+shop+%23+2,+near+Umm+e+Hassan+masjid,+Bagh-e-Malir+Block+A,+Karachi&ftid=0x3eb3396a2711fbb3:0xcbd6a9c184165cae&t=&z=16&ie=UTF8&iwloc=&output=embed';

export const GALLERY_ITEMS: GalleryMediaItem[] = [
  {
    id: 'gal-1',
    type: 'image',
    src: 'https://i.postimg.cc/JnGG4vnP/Whats-App-Image-2026-12-03-at-4-35-40-PM.jpg',
    alt: 'The Auto Lab Karachi workshop inspection',
  },
  {
    id: 'gal-2',
    type: 'image',
    src: 'https://i.postimg.cc/ZRCCK2Rj/Whats-App-Image-2026-12-03-at-4-35-44-PM.jpg',
    alt: 'European engine bay servicing at The Auto Lab',
  },
  {
    id: 'gal-3',
    type: 'image',
    src: 'https://i.postimg.cc/B6XXQk6p/Whats-App-Image-2026-12-03-at-4-35-50-PM.jpg',
    alt: 'Suspension and chassis bay work',
  },
  {
    id: 'gal-4',
    type: 'image',
    src: 'https://i.postimg.cc/vBccHkB0/Whats-App-Image-2026-12-03-at-4-37-53-PM.jpg',
    alt: 'The Auto Lab workshop floor',
  },
];
