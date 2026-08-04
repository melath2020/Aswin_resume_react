import { Preloader } from '@/components/organisms/Preloader';
import { Header } from '@/components/organisms/Header';
import { HeroSection } from '@/components/organisms/HeroSection';
import { PdfSection } from '@/components/organisms/PdfSection';
import { AboutSection } from '@/components/organisms/AboutSection';
import { ExperienceSection } from '@/components/organisms/ExperienceSection';
import { WorksSection } from '@/components/organisms/WorksSection';
import { ContactSection } from '@/components/organisms/ContactSection';
import { Footer } from '@/components/organisms/Footer';
import { TechSlider } from '@/components/organisms/TechSlider';

export default function Home() {
  return (
    <>
      <Preloader />
      <Header brandLabel="Asw." />
      <HeroSection />
       <TechSlider />
      <PdfSection />
      <AboutSection />
      <ExperienceSection />
      <WorksSection />
      <ContactSection />
      <Footer />
    </>
  );
}
