export type CaseStudy = {
  slug: string;
  title: string;
  kind: string;
  problem?: string;
  role?: string;
  result?: string;
  stack: string[];
  image?: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: 'operations-dashboard',
    title: 'The Bridge',
    kind: 'A centralised control hub for a managed-service team - built so the client and the support team can read the same truth, from two different seats.',
    problem:
      'Without a centralised, real-time view of platform health, both the managed services team and clients relied on manual processes, resulting in slower incident triage and reactive decision-making.',
    role: 'Built responsive dashboard components with atomic design, including incident trend charts, status and priority views, and a live service requests panel.',
    stack: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Zustand',
      'TanStack Query',
      'Chart.js',
      'Lucide Icons',
      'React-Toastify',
    ],
   image: '/assets/the-bridge-card-margin.webp',
    result:
      'Brought incident trends, status, priority and live requests together in one responsive dashboard.',
  },
 
{
  slug: 'ecommerce-commercetools',
  title: 'Composable Commerce Experience',
  kind: 'A modern headless eCommerce experience powered by commercetools, integrating flexible commerce APIs with a responsive React frontend.',
  problem:
    'Traditional monolithic commerce platforms can limit flexibility, scalability and the ability to deliver consistent shopping experiences across multiple channels.',
  role:
    'Worked on frontend development and commercetools integration, building reusable React components and connecting commerce APIs to support product experiences, product data rendering, and dynamic storefront functionality.',
  stack: [
    'React',
    'Next.js',
    'TypeScript',
    'JavaScript',
    'Tailwind CSS',
    'commercetools',
    'Advance Commerce',
    'Coveo AI',
    'Contentstack',
    'Amplience',
    'REST APIs',
    'TanStack Query',
  ],
  image: '/assets/composable-commerce-photo.webp',
  result:
    'Delivered flexible, reusable frontend experiences integrated with commercetools, supporting a composable and API-driven commerce architecture.',
},

];