import { Sun, Moon, Phone, Languages } from 'lucide-react';
import { PAGE_TITLES, STUDIO_HOTLINE } from '../data/studioData';
import type { PageId, ThemeMode } from '../types/studio';
import { StudioBrandLogo } from './StudioBrandLogo';

interface TopBarProps {
  activePage: PageId;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onNavigate: (page: PageId) => void;
}

const MOBILE_JUMP_LINKS: { id: PageId; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'videos', label: 'Videos' },
  { id: 'library', label: 'Books & PDFs' },
  { id: 'guides', label: 'Guides' },
  { id: 'regional', label: 'Regional' },
  { id: 'creators', label: 'Craft Lab' },
  { id: 'storyboard', label: 'Shot List' },
  { id: 'tips', label: 'Tips Hub' },
  { id: 'leads', label: 'Join' },
];

export function TopBar({ activePage, theme, onToggleTheme, onNavigate }: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 bg-surface/95 backdrop-blur border-b border-outline-variant/60">
      {/* Desktop Header */}
      <div className="hidden lg:flex items-center justify-between gap-6 px-8 py-3.5">
        <div className="flex items-center gap-3 min-w-0">
          <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-on-accent-container bg-accent-container px-2.5 py-1 rounded-md whitespace-nowrap shrink-0">
            <Languages className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Tamil, English &amp; Subtitled</span>
          </span>
          <span className="text-outline-variant" aria-hidden="true">·</span>
          <span className="font-body text-[13px] text-on-surface-variant truncate">
            {PAGE_TITLES[activePage]}
          </span>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle Day or Dark theme"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-surface-container text-on-surface hover:bg-surface-high border border-outline-variant/60 transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-primary"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-primary" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4 text-primary" aria-hidden="true" />
            )}
            <span className="font-body text-[13px] font-semibold">
              {theme === 'dark' ? 'Dark Theme' : 'Day Theme'}
            </span>
          </button>

          <a
            href={`tel:${STUDIO_HOTLINE}`}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-surface-container text-on-surface hover:bg-surface-high transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <Phone className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
            <span className="font-mono text-[12px] font-medium tabular-nums">{STUDIO_HOTLINE}</span>
          </a>

          <button
            type="button"
            onClick={() => onNavigate('leads')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-primary text-on-primary hover:bg-primary-container transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 font-body text-[13px] font-semibold focus-visible:outline-2 focus-visible:outline-primary"
          >
            Join Study Track
          </button>
        </div>
      </div>

      {/* Mobile Header + Horizontal Section Jump Strip */}
      <div className="lg:hidden">
        <div className="px-4 py-2.5 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => onNavigate('overview')}
            className="flex items-center gap-2.5 min-w-0 text-left cursor-pointer"
          >
            <StudioBrandLogo size="sm" />
            <div className="min-w-0">
              <div className="font-body text-[15px] font-semibold text-on-surface leading-tight truncate">
                Into the Frames
              </div>
              <div className="font-body text-[11px] text-on-surface-variant truncate">
                Mobile Film Studio
              </div>
            </div>
          </button>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="Toggle Day or Dark theme"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-surface-container border border-outline-variant/60 text-on-surface text-[12px] font-semibold cursor-pointer whitespace-nowrap"
            >
              {theme === 'dark' ? (
                <Sun className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
              ) : (
                <Moon className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
              )}
              <span>{theme === 'dark' ? 'Dark' : 'Day'}</span>
            </button>
            <a
              href={`tel:${STUDIO_HOTLINE}`}
              aria-label="Call Studio Hotline"
              className="w-9 h-9 rounded-md bg-primary text-on-primary inline-flex items-center justify-center shrink-0"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <nav
          className="px-4 pb-2 flex items-center gap-1.5 overflow-x-auto no-scrollbar"
          aria-label="Mobile sections"
        >
          {MOBILE_JUMP_LINKS.map((link) => {
            const active = activePage === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => onNavigate(link.id)}
                className={`px-3 py-1 rounded-md text-[12px] font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ${
                  active
                    ? 'bg-secondary-container text-on-secondary-container'
                    : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
