interface Props {
  className?: string;
  variant?: 'default' | 'contact';
}

const links = [
  {
    href: 'https://www.linkedin.com/in/aswin-s-896058207/',
    icon: 'fa-brands fa-linkedin',
  },
  {
    href: 'https://www.behance.net/aswins12',
    icon: 'fa-brands fa-square-behance',
  },
  {
    href: 'https://www.instagram.com/aswin_sreez/',
    icon: 'fa-brands fa-square-instagram',
  },
];

const contactExtraLinks = [
  { href: 'https://github.com/melath2020', icon: 'fa-brands fa-github' },
  {
    href: 'https://gitlab.com/aswinsudhakaran',
    icon: 'fa-brands fa-square-gitlab',
  },
];

export function SocialLinks({ className, variant = 'default' }: Props) {
  const allLinks =
    variant === 'contact' ? [...links, ...contactExtraLinks] : links;

  return (
    <div className={`flex items-center gap-3 ${className ?? ''}`}>
      {allLinks.map((l) => (
        <a
          key={l.href}
          href={l.href}
          className='href'
          target='_blank'
          rel='noopener noreferrer'>
          <i className={l.icon} />
        </a>
      ))}
    </div>
  );
}
