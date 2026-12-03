export interface GalleryMediaItem {
  id: string;
  type: 'image' | 'video';
  src: string;
  poster?: string;
  alt?: string;
}

export const CEO_VISION_IMAGE = '/src/assets/images/ceo_vision_clean_1796324900254.jpg';

/**
 * Easy-to-update Gallery list.
 * You can also upload photos/short .mp4 videos directly into /gallery/ on Hostinger
 * and list them inside /gallery/media.json without rebuilding the site.
 */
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
