import { Hero } from '@/components/Hero';
import { Marquee } from '@/components/Marquee';
import { Features } from '@/components/Features';
import { About } from '@/components/About';
import { Classes } from '@/components/Classes';
import { Gallery } from '@/components/Gallery';
import { Trainers } from '@/components/Trainers';
import { Pricing } from '@/components/Pricing';

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <About />
      <Features />
      <Classes />
      <Gallery limit={6} enableFilters={false} />
      <Trainers />
      <Pricing />
    </>
  );
}