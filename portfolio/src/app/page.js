import Hero from './Homepage/Components/Hero';
import Marquee from './Components/Marquee';
import Works from './Homepage/Components/Works';
import Stats from './Homepage/Components/Stats';
import TechStack from './Homepage/Components/Techstack';
import Contact from './Homepage/Components/Contact';

export default function Home() {
  return (
    <main className="min-h-screen bg-bg text-ink">
      <Hero />
      <Marquee />
      <Works />
      <Stats />
      <TechStack />
      <Contact />
    </main>
  );
}
