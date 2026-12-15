import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar';
import ScrollShowcase from './components/ScrollShowcase';
import PhilosophySection from './components/PhilosophySection';
import CoachSection from './components/CoachSection';
import ProgramsSection from './components/ProgramsSection';
import FacilitySection from './components/FacilitySection';
import TestimonialsSection from './components/TestimonialsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [selectedProgram, setSelectedProgram] = useState('');
  const [navVisible, setNavVisible] = useState(false);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  const scrollToContact = (programTitle = '') => {
    if (programTitle) {
      setSelectedProgram(programTitle);
    }
    const el = document.querySelector('#contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar visible={navVisible} onBookClick={() => scrollToContact()} />
      <main>
        {/* Header opens directly with the zero-crop scroll animation */}
        <ScrollShowcase onCompletionChange={setNavVisible} />
        <PhilosophySection onBookClick={() => scrollToContact()} />
        <CoachSection onBookClick={() => scrollToContact('Competition Powerlifting')} />
        <ProgramsSection onSelectProgram={(title) => scrollToContact(title)} />
        <FacilitySection />
        <TestimonialsSection />
        <ContactSection preselectedGoal={selectedProgram} />
      </main>
      <Footer />
    </div>
  );
}
