export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  logo: string;
  accentClass: 'whoofey' | 'pixelcomp' | 'cubix';
}

export const experience: ExperienceItem[] = [
  {
    id: 'whoofey',
    company: 'Whoofey Ads - Kochi',
    role: 'Junior Frontend Developer',
    period: 'Sep 2021 - Nov 2021',
    logo: '/assets/logos/whoofey.jpg',
    accentClass: 'whoofey',
  },
  {
    id: 'pixelcomp',
    company: 'Pixelcomp - Calicut',
    role: 'Frontend Developer and Designer',
    period: 'Feb 2022 - Sep 2023',
    logo: '/assets/logos/pixelcomp.jpg',
    accentClass: 'pixelcomp',
  },
  {
    id: 'cubix',
    company: 'Cubix Software - Dubai',
    role: 'Software Frontend Developer',
    period: 'Oct 2023 - Jan 16 2024',
    logo: '/assets/logos/cubix-softwarae.png',
    accentClass: 'cubix',
  },
  {
    id: 'ayata',
    company: 'AyataCommerce - Kochi',
    role: 'Software Engineer',
    period: 'April 2024 - Present',
    logo: '/assets/logos/ayatacommerce.jpg',
    accentClass: 'pixelcomp',
  },
];
