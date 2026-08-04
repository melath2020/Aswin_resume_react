export interface DesignItem {
  id: string;
  title: string;
  image: string;
  url: string;
  accentClass: string;
}

export const designs: DesignItem[] = [
  {
    id: 'resume',
    title: 'Resume : Aswin S',
    image: '/assets/portfolio/resumemock.jpg',
    url: 'https://www.behance.net/gallery/155805559/Resume-Aswin-s',
    accentClass: 'aswin-resume',
  },
  {
    id: 'business-card',
    title: 'Business Card : Aswin S',
    image: '/assets/portfolio/business.jpg',
    url: 'https://www.behance.net/gallery/155805687/Business-Card',
    accentClass: 'aswin-business',
  },
  {
    id: 'poster-pixel',
    title: 'Poster - Pixelcomp',
    image: '/assets/portfolio/poster-pixel.jpg',
    url: 'https://www.behance.net/gallery/155806509/poster-pixelcomp',
    accentClass: 'poster-pixel',
  },
  {
    id: 'social-post',
    title: 'Social Media Post',
    image: '/assets/portfolio/pixel-poster.jpg',
    url: 'https://www.behance.net/gallery/155817535/Social-Media-Post',
    accentClass: 'post-social-media',
  },
];
