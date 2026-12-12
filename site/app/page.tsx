import './top.css';
import { ToastProvider } from '@/components/Toast';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Hero, Business, Services, Community, Media, NewsAndCompany, ContactBand } from '@/components/top/Sections';
import { Contact } from '@/components/Contact';

export default function Home() {
  return (
    <>
      <Header />
      <div className="dt">
        <ToastProvider>
        <main>
          <Hero />
          <Business />
          <Services />
          <Community />
          <Media />
          <NewsAndCompany />
          <ContactBand />
          <Contact />
        </main>
        </ToastProvider>
      </div>
      <Footer />
    </>
  );
}
