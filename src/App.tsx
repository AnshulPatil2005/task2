import { useEffect } from 'react';
import Lenis from 'lenis';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { FeaturedSection } from './components/sections/FeaturedSection';
import { CategoryFilter } from './components/sections/CategoryFilter';
import { EquipmentGrid } from './components/sections/EquipmentGrid';
import { AboutSection } from './components/sections/AboutSection';
import { CTASection } from './components/sections/CTASection';
import { ModelViewer } from './components/3d/ModelViewer';

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen bg-gym-black">
      <Header />
      <main>
        <Hero />
        <FeaturedSection />
        <CategoryFilter />
        <EquipmentGrid />
        <AboutSection />
        <CTASection />
      </main>
      <Footer />
      <ModelViewer />
    </div>
  );
}

export default App;
