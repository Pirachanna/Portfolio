import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ServicesSection } from './components/ServicesSection';
import { SkillsSection } from './components/SkillsSection';

const TRACKED_SECTIONS = ['home', 'about', 'services', 'skill', 'portfolio', 'contact'];

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [replayKeys, setReplayKeys] = useState<Record<string, number>>({});

  const handleNavigate = useCallback((sectionId: string) => {
    setActiveSection(sectionId);
    setReplayKeys((prev) => ({
      ...prev,
      [sectionId]: (prev[sectionId] ?? 0) + 1,
      ...(sectionId === 'about' ? { services: (prev.services ?? 0) + 1 } : {}),
    }));
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 180;
      let current = 'home';

      for (const id of TRACKED_SECTIONS) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (scrollPosition >= el.offsetTop) {
          current = id === 'services' ? 'about' : id;
        }
      }

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 60
      ) {
        current = 'contact';
      }

      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#090e1d] text-slate-100">
      <Header activeSection={activeSection} onNavigate={handleNavigate} />
      <main>
        <HeroSection replayKey={replayKeys.home ?? 0} />
        <AboutSection replayKey={replayKeys.about ?? 0} />
        <ServicesSection replayKey={replayKeys.services ?? 0} />
        <SkillsSection replayKey={replayKeys.skill ?? 0} />
        <PortfolioSection replayKey={replayKeys.portfolio ?? 0} />
        <ContactSection replayKey={replayKeys.contact ?? 0} />
      </main>
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
