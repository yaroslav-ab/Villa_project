import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import PhilosophySection from './components/PhilosophySection';
import ArchitectureGallery from './components/ArchitectureGallery';
import ConstructionAnimation from './components/ConstructionAnimation';
import InteriorSelector from './components/InteriorSelector';
import VillaConfigurations from './components/VillaConfigurations';
import PricingSection from './components/PricingSection';
import ConstructionTimeline from './components/ConstructionTimeline';
import AboutSection from './components/AboutSection';
import FAQSection from './components/FAQSection';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--warm-white)' }}>
      {/* Fixed Navigation */}
      <Navbar />

      {/* Page sections */}
      <main id="main-content">
        {/* 1. Hero */}
        <HeroSection />

        {/* 2. Philosophy */}
        <PhilosophySection />

        {/* 3. Architecture */}
        <ArchitectureGallery />

        {/* 4. Construction Animation — scroll-driven experience */}
        <ConstructionAnimation />

        {/* 5. Interior finishing options */}
        <InteriorSelector />

        {/* 6. Villa configurations */}
        <VillaConfigurations />

        {/* 7. Pricing + Payment calculator */}
        <PricingSection />

        {/* 8. Construction process timeline */}
        <ConstructionTimeline />

        {/* 9. About */}
        <AboutSection />

        {/* 10. FAQ */}
        <FAQSection />

        {/* 11. Contact */}
        <ContactForm />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
