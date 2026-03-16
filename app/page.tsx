import ScrollyCanvas from '@/components/ScrollyCanvas';
import Overlay from '@/components/Overlay';
import Projects from '@/components/Projects';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Contact from '@/components/Contact';

export default function Home() {
  return (
    <main className="bg-black">
      <Overlay />
      <ScrollyCanvas />
      <Projects />
      <About />
      <Skills />
      <Contact />
    </main>
  );
}