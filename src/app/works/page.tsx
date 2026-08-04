import type { Metadata } from 'next';
import { Preloader } from '@/components/organisms/Preloader';
import { Header } from '@/components/organisms/Header';
import { WorksFullSection } from '@/components/organisms/WorksFullSection';
import { Footer } from '@/components/organisms/Footer';

export const metadata: Metadata = {
  title: 'Porfolio - Aswin',
};

export default function WorksPage() {
  return (
    <>
      <Preloader />
      <Header basePath="/" brandLabel="Works" />
      <WorksFullSection />
      <Footer />
    </>
  );
}
