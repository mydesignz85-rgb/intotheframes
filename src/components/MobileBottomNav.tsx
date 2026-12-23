import { Home, PlaySquare, BookOpen, Compass, Contrast } from 'lucide-react';
import type { PageId } from '../types/studio';

interface MobileBottomNavProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  onToggleTheme: () => void;
}

export function MobileBottomNav({ activePage, onNavigate, onToggleTheme }: MobileBottomNavProps) {
  const items: { id: PageId; label: string; icon: typeof Home }[] = [
    { id: 'overview', label: 'Home', icon: Home },
    { id: 'videos', label: 'Videos', icon: PlaySquare },
    { id: 'library', label: 'Library', icon: BookOpen },
    { id: 'creators', label: 'Craft', icon: Compass },
  ];

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface/95 backdrop-blur border-t border-outline-variant/70 px-2 py-1"
    >
      <div className="max-w-md mx-auto grid grid-cols-5 gap-1">
        {items.map((item) => {
          const Icon = item.icon;
          const active = activePage === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`flex flex-col items-center justify-center py-1.5 rounded-md cursor-pointer transition-colors duration-150 ${
                active ? 'text-primary font-semibold' : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              <Icon className="w-[18px] h-[18px]" aria-hidden="true" />
              <span className="font-body text-[11px] leading-tight mt-0.5">{item.label}</span>
            </button>
          );
        })}
        <button
          type="button"
          onClick={onToggleTheme}
          className="flex flex-col items-center justify-center py-1.5 rounded-md text-on-surface-variant hover:text-primary cursor-pointer transition-colors duration-150"
        >
          <Contrast className="w-[18px] h-[18px]" aria-hidden="true" />
          <span className="font-body text-[11px] leading-tight mt-0.5">Theme</span>
        </button>
      </div>
    </nav>
  );
}
