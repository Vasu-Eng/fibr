import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Language, PageView } from '../types';
import { UI_COPY } from '../data/content';
import { FibrLogo } from './FibrLogo';

interface HeaderProps {
  activePage: PageView;
  activeSection: string | null;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onNavigate: (page: PageView, sectionId?: string) => void;
}

export function Header({
  activePage,
  activeSection,
  language,
  onLanguageChange,
  onNavigate,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const copy = UI_COPY[language];

  const handleLinkClick = (page: PageView, sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigate(page, sectionId);
  };

  const isSectionActive = (id: string) => activePage === 'home' && activeSection === id;

  return (
    <header className="fixed top-0 left-0 w-full z-50 pt-safe bg-surface-container-lowest/90 backdrop-blur-xl border-b border-surface-container-high/60 shadow-[0_1px_8px_rgba(11,37,69,0.04)]">
      <div className="h-16 lg:h-20 max-w-[1280px] mx-auto px-5 lg:px-6 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary rounded-md"
        >
          <FibrLogo className="w-8 h-8 shrink-0" />
          <span className="font-display text-xl font-semibold tracking-tight text-primary">
            FIBR
          </span>
        </button>

        {/* Zone 2: 5 concise single-line text links */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Primary Navigation">
          <button
            type="button"
            onClick={() => handleLinkClick('home', 'how-it-works')}
            className={`text-xs font-semibold uppercase tracking-[0.06em] py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isSectionActive('how-it-works')
                ? 'text-primary border-b-2 border-primary'
                : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            {copy.navHow}
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('home', 'ingredients')}
            className={`text-xs font-semibold uppercase tracking-[0.06em] py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isSectionActive('ingredients')
                ? 'text-primary border-b-2 border-primary'
                : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            {copy.navIngredients}
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('home', 'faq')}
            className={`text-xs font-semibold uppercase tracking-[0.06em] py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isSectionActive('faq')
                ? 'text-primary border-b-2 border-primary'
                : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            {copy.navFaq}
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('about')}
            className={`text-xs font-semibold uppercase tracking-[0.06em] py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activePage === 'about'
                ? 'text-primary border-b-2 border-primary'
                : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            {copy.navAbout}
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('contact')}
            className={`text-xs font-semibold uppercase tracking-[0.06em] py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activePage === 'contact'
                ? 'text-primary border-b-2 border-primary'
                : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            {copy.navContact}
          </button>
        </nav>

        {/* Zone 3: Language Toggle + Primary Action */}
        <div className="flex items-center gap-2.5 lg:gap-4 shrink-0">
          <div
            className="flex items-center bg-surface-container-low rounded-lg p-1"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              className={`text-[11px] font-semibold tracking-wider px-2.5 py-1 rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                language === 'en'
                  ? 'bg-surface-container-lowest text-primary shadow-[0_1px_4px_rgba(11,37,69,0.06)]'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('hi')}
              className={`text-[11px] font-semibold tracking-wider px-2.5 py-1 rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                language === 'hi'
                  ? 'bg-surface-container-lowest text-primary shadow-[0_1px_4px_rgba(11,37,69,0.06)]'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              HI
            </button>
          </div>

          <button
            type="button"
            onClick={() => handleLinkClick('home', 'waitlist')}
            className="inline-flex items-center justify-center bg-primary text-on-primary text-xs font-semibold uppercase tracking-[0.06em] px-4 lg:px-5 h-10 rounded-lg hover:bg-primary-container transition-colors shadow-[0_4px_20px_-2px_rgba(11,37,69,0.12)] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copy.joinWaitlist}
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden w-11 h-11 flex items-center justify-center rounded-lg text-primary hover:bg-surface-container-low transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-surface-container-high bg-surface-container-lowest px-5 py-4 shadow-lg">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            <button
              type="button"
              onClick={() => handleLinkClick('home', 'how-it-works')}
              className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold text-on-surface hover:bg-surface-container-low transition-colors cursor-pointer"
            >
              {copy.navHow}
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('home', 'ingredients')}
              className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold text-on-surface hover:bg-surface-container-low transition-colors cursor-pointer"
            >
              {copy.navIngredients}
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('home', 'faq')}
              className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold text-on-surface hover:bg-surface-container-low transition-colors cursor-pointer"
            >
              {copy.navFaq}
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('about')}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                activePage === 'about'
                  ? 'bg-surface-container text-primary'
                  : 'text-on-surface hover:bg-surface-container-low'
              }`}
            >
              {copy.navAbout}
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('contact')}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                activePage === 'contact'
                  ? 'bg-surface-container text-primary'
                  : 'text-on-surface hover:bg-surface-container-low'
              }`}
            >
              {copy.navContact}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
