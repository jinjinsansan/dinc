import { ToastProvider } from '@/components/Toast';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { Artifacts } from '@/components/Artifacts';
import { LineBand } from '@/components/LineCta';
import { Mission } from '@/components/Mission';
import { Builders } from '@/components/Builders';
import { News } from '@/components/News';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <ToastProvider>
      <Header />
      <main>
        <Hero />
        <Artifacts />
        <LineBand />
        <Mission />
        <Builders />
        <News />
        <Contact />
      </main>
      <Footer />
    </ToastProvider>
  );
}
