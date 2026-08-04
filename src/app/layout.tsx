import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Aswin Sudhakaran',
  description:
    'Highly creative and multitalented Developer with extensive experience in Frontend technologies, Graphic Designing, Multimedia & problem-solving.',
  icons: {
    icon: '/assets/fevicom.PNG',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://cdn.jsdelivr.net/npm/bootstrap@5.2.1/dist/css/bootstrap.min.css"
          rel="stylesheet"
          integrity="sha384-iYQeCzEYFbKjA/T2uDLTpkwGzCiq6soy8tYaI1GyVh/UjpbCx/TYkiZhlZB6+fzT"
          crossOrigin="anonymous"
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Lato:wght@400;700&family=Montserrat:ital,wght@0,300;0,400;0,600;0,700;0,800;1,200;1,300;1,500;1,600;1,700;1,800&family=Oswald:wght@400;500&family=Poppins:ital,wght@0,400;0,500;0,700;1,400&family=Urbanist:wght@300&display=swap"
          rel="stylesheet"
        />
        <script src="https://kit.fontawesome.com/ecfd9b3c91.js" crossOrigin="anonymous" async />
        <script
          src="https://cdn.jsdelivr.net/npm/bootstrap@5.2.1/dist/js/bootstrap.bundle.min.js"
          integrity="sha384-u1OknCvxWvY5kfmNBILK2hRnQC3Pr17a+RTT6rIHI7NnikvbZlHgTPOOmMi466C8"
          crossOrigin="anonymous"
          async
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
