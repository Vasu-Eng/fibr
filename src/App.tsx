import { useCallback, useEffect, useState } from 'react';
import { Language, PageView } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { MobileBottomNav } from './components/MobileBottomNav';
import { HomeView } from './components/HomeView';
import { AboutView } from './components/AboutView';
import { ContactView } from './components/ContactView';

export default function App() {
  const [activePage, setActivePage] = useState<PageView>('home');
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [pendingScrollId, setPendingScrollId] = useState<string | null>(null);
  const [language, setLanguage] = useState<Language>('en');
  const [waitlistCount, setWaitlistCount] = useState<number>(3428);

  const handleNavigate = useCallback((page: PageView, sectionId?: string) => {
    setActivePage(page);
    setActiveSection(sectionId ?? null);

    if (sectionId) {
      setPendingScrollId(sectionId);
    } else {
      setPendingScrollId(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    if (!pendingScrollId || activePage !== 'home') return;

    const timer = window.setTimeout(() => {
      const target = document.getElementById(pendingScrollId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      setPendingScrollId(null);
    }, 60);

    return () => window.clearTimeout(timer);
  }, [activePage, pendingScrollId]);

  const handleWaitlistSuccess = useCallback(() => {
    setWaitlistCount((prev) => prev + 1);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Header
        activePage={activePage}
        activeSection={activeSection}
        language={language}
        onLanguageChange={setLanguage}
        onNavigate={handleNavigate}
      />

      <main className="w-full pt-16 lg:pt-20 flex-1">
        {activePage === 'home' && (
          <HomeView
            language={language}
            waitlistCount={waitlistCount}
            onWaitlistSuccess={handleWaitlistSuccess}
          />
        )}
        {activePage === 'about' && (
          <AboutView language={language} onWaitlistSuccess={handleWaitlistSuccess} />
        )}
        {activePage === 'contact' && (
          <ContactView language={language} onNavigate={handleNavigate} />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
      <MobileBottomNav
        activePage={activePage}
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />
    </div>
  );
}
