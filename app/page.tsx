import Sprite from '@/components/Sprite';
import Loader from '@/components/Loader';
import Chrome from '@/components/Chrome';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsApp from '@/components/WhatsApp';
import Overlays from '@/components/Overlays';
import Effects from '@/components/Effects';
import Hero from '@/components/sections/Hero';
import Marquee from '@/components/sections/Marquee';
import Services from '@/components/sections/Services';
import Work from '@/components/sections/Work';
import Featured from '@/components/sections/Featured';
import Ai from '@/components/sections/Ai';
import Experience from '@/components/sections/Experience';
import Stack from '@/components/sections/Stack';
import About from '@/components/sections/About';
import Process from '@/components/sections/Process';
import Contact from '@/components/sections/Contact';
import projects from '@/lib/projects.json';

export default function Home() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: "document.body.classList.add('is-loading');" }} />
      <Sprite />
      <Loader />
      <Chrome />
      <Header />
      <main id="top">
        <Hero />
        <Marquee />
        <Services />
        <Work />
        <Featured />
        <Ai />
        <Experience />
        <Stack />
        <About />
        <Process />
        <Contact />
      </main>
      <Footer />
      <WhatsApp />
      <Overlays />
      <script
        type="application/json"
        id="projects-data"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projects).replace(/</g, '\\u003c') }}
      />
      <Effects />
    </>
  );
}
