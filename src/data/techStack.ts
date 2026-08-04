export interface TechItem {
  id: string;
  label: string;
  icon: string;
}

export const techStack: TechItem[] = [
  { id: 'react', label: 'React', icon: 'fa-brands fa-react' },
  { id: 'nextjs', label: 'Next.js', icon: 'fa-solid fa-n' }, // Replace with logo asset if available
  { id: 'typescript', label: 'TypeScript', icon: 'fa-solid fa-code' },
  { id: 'javascript', label: 'JavaScript', icon: 'fa-brands fa-js' },
  { id: 'html5', label: 'HTML5', icon: 'fa-brands fa-html5' },
  { id: 'css3', label: 'CSS3', icon: 'fa-brands fa-css3-alt' },
  { id: 'tailwind', label: 'Tailwind CSS', icon: 'fa-brands fa-css3-alt' },
  { id: 'mui', label: 'Material UI', icon: 'fa-solid fa-layer-group' },
  { id: 'chartjs', label: 'Chart.js', icon: 'fa-solid fa-chart-pie' },
  { id: 'zustand', label: 'Zustand', icon: 'fa-solid fa-box-open' },
  { id: 'tanstack', label: 'TanStack Query', icon: 'fa-solid fa-database' },
  { id: 'node', label: 'Node.js', icon: 'fa-brands fa-node-js' },
  { id: 'express', label: 'Express.js', icon: 'fa-solid fa-server' },
  { id: 'fastify', label: 'Fastify', icon: 'fa-solid fa-bolt' },
  { id: 'mongodb', label: 'MongoDB', icon: 'fa-solid fa-leaf' },
  { id: 'git', label: 'Git', icon: 'fa-brands fa-git-alt' },
  { id: 'github', label: 'GitHub', icon: 'fa-brands fa-github' },
  { id: 'vite', label: 'Vite', icon: 'fa-solid fa-bolt' },
];