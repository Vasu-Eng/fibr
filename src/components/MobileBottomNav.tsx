import { Droplets, FlaskConical, Info, Handshake } from 'lucide-react';
import { PageView } from '../types';

interface MobileBottomNavProps {
  activePage: PageView;
  activeSection: string | null;
  onNavigate: (page: PageView, sectionId?: string) => void;
}

export function MobileBottomNav({
  activePage,
  activeSection,
  onNavigate,
}: MobileBottomNavProps) {
  const isWater = activePage === 'home' && activeSection !== 'ingredients';
  const isScience = activePage === 'home' && activeSection === 'ingredients';

  return (
    <nav
      className="lg:hidden fixed bottom-0 left-0 w-full z-40 pb-safe bg-surface/90 backdrop-blur-xl border-t border-surface-container-high/60 shadow-[0_-1px_8px_rgba(0,0,0,0.04)]"
      aria-label="Mobile Quick Navigation"
    >
      <div className="flex justify-around items-center h-14 px-2">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className={`flex flex-col items-center justify-center gap-0.5 min-w-[64px] h-11 transition-colors cursor-pointer ${
            isWater ? 'text-secondary font-semibold' : 'text-on-surface-variant'
          }`}
        >
          <Droplets className="w-5 h-5" />
          <span className="text-[10px] tracking-wider uppercase">Water</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('home', 'ingredients')}
          className={`flex flex-col items-center justify-center gap-0.5 min-w-[64px] h-11 transition-colors cursor-pointer ${
            isScience ? 'text-secondary font-semibold' : 'text-on-surface-variant'
          }`}
        >
          <FlaskConical className="w-5 h-5" />
          <span className="text-[10px] tracking-wider uppercase">Science</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('about')}
          className={`flex flex-col items-center justify-center gap-0.5 min-w-[64px] h-11 transition-colors cursor-pointer ${
            activePage === 'about' ? 'text-secondary font-semibold' : 'text-on-surface-variant'
          }`}
        >
          <Info className="w-5 h-5" />
          <span className="text-[10px] tracking-wider uppercase">About</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className={`flex flex-col items-center justify-center gap-0.5 min-w-[64px] h-11 transition-colors cursor-pointer ${
            activePage === 'contact' ? 'text-secondary font-semibold' : 'text-on-surface-variant'
          }`}
        >
          <Handshake className="w-5 h-5" />
          <span className="text-[10px] tracking-wider uppercase">Partners</span>
        </button>
      </div>
    </nav>
  );
}
