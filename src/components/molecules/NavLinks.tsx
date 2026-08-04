interface NavLinksProps {
  className?: string;
  basePath?: string; // '' for home page anchors, 'index.html' for other pages linking back
}

const navItems = [
  { hash: '#HOME', label: 'Home' },
  { hash: '#ABOUTUS', label: 'About Me' },
  { hash: '#EXPERIENCE', label: 'Experience' },
  { hash: '#WORKS', label: 'Works' },
  { hash: '#CONTACT', label: 'Contact Me' },
];

export function NavLinks({ className, basePath = '' }: NavLinksProps) {
  return (
    <div className={className}>
      {navItems.map((item) => (
        <a key={item.hash} href={`${basePath}${item.hash}`}>
          {item.label}
        </a>
      ))}
    </div>
  );
}
