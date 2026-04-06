import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { FeaturedVideoSection } from './components/FeaturedVideoSection';
import { PhilosophySection } from './components/PhilosophySection';
import { ServicesSection } from './components/ServicesSection';

function App() {
  return (
    <>
      <HeroSection />
      <div id="about">
        <AboutSection />
        <FeaturedVideoSection />
      </div>
      <div id="projects">
        <PhilosophySection />
        <ServicesSection />
      </div>
    </>
  );
}

export default App;
