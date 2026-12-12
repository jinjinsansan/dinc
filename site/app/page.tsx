import { GradientDefs } from '@/components/Logo';
import { ToastProvider } from '@/components/Toast';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { LineCta } from '@/components/LineCta';
import { Mission } from '@/components/Mission';
import { Artifacts } from '@/components/Artifacts';
import { Company } from '@/components/Company';
import { News } from '@/components/News';
import { Builders } from '@/components/Builders';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <ToastProvider>
      <GradientDefs />
      <Header />
      <main>
        <Hero />
        <Artifacts />
        <section id="line" style={{ padding: '80px 30px', borderBottom: '1px solid var(--line)' }}>
          <div style={{ maxWidth: 1100, margin: '0 auto' }}>
            <LineCta />
          </div>
        </section>
        <Mission />
        <Builders />
        <Company />
        <News />
        <Contact />
      </main>
      <Footer />
    </ToastProvider>
  );
}
