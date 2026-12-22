import Hero from './Homepage/Components/Hero';
import Works from './Homepage/Components/Works';
import Stats from './Homepage/Components/Stats';
import Contact from './Homepage/Components/Contact';

export default function Home() {
  return (
    <main className="bg-[#0a0a0a] text-[#eaeaea] min-h-screen">
      <Hero />
      <Works />
      <Stats />
      <Contact />
    </main>
  );
}
