import {
  LayoutDashboard,
  BookOpen,
  Library,
  PlaySquare,
  Lightbulb,
  Globe,
  Compass,
  Clapperboard,
  FilePenLine,
  Phone,
} from 'lucide-react';
import { GUIDES_DATA, REGIONAL_DATA, RESOURCES, STUDIO_HOTLINE, TIPS_HUB, VIDEOS_DATA } from '../data/studioData';
import type { PageId } from '../types/studio';
import { StudioBrandLogo } from './StudioBrandLogo';

interface SidebarProps {
  activePage: PageId;
  studiedCount: number;
  shotCount: number;
  onNavigate: (page: PageId) => void;
}

const NAV_ITEMS: { id: PageId; label: string; icon: typeof LayoutDashboard; countKey?: string }[] = [
  { id: 'overview', label: 'Studio Overview', icon: LayoutDashboard },
  { id: 'library', label: 'Videos & Books', icon: BookOpen, countKey: 'library' },
  { id: 'guides', label: 'Filmmaking Guides', icon: Library, countKey: 'guides' },
  { id: 'videos', label: 'Video & Interviews', icon: PlaySquare, countKey: 'videos' },
  { id: 'tips', label: 'Tips & Quick Hub', icon: Lightbulb, countKey: 'tips' },
  { id: 'regional', label: 'Regional Cinema', icon: Globe, countKey: 'regional' },
  { id: 'creators', label: 'Craft & Beats Lab', icon: Compass, countKey: 'creators' },
  { id: 'storyboard', label: 'Shot List Editor', icon: Clapperboard, countKey: 'shots' },
  { id: 'leads', label: 'Lead Capture', icon: FilePenLine },
];

export function Sidebar({ activePage, studiedCount, shotCount, onNavigate }: SidebarProps) {
  const pct = Math.round((studiedCount / RESOURCES.length) * 100);

  const getCount = (key?: string): number | null => {
    switch (key) {
      case 'library':
        return RESOURCES.length;
      case 'guides':
        return GUIDES_DATA.length;
      case 'videos':
        return VIDEOS_DATA.length;
      case 'tips':
        return TIPS_HUB.length;
      case 'regional':
        return REGIONAL_DATA.length;
      case 'creators':
        return 16;
      case 'shots':
        return shotCount;
      default:
        return null;
    }
  };

  return (
    <aside className="hidden lg:flex lg:flex-col w-64 shrink-0 bg-surface-low border-r border-outline-variant/60 sticky top-0 h-screen overflow-y-auto">
      <div className="p-5 flex flex-col gap-5 flex-1">
        {/* Brand Mark */}
        <button
          type="button"
          onClick={() => onNavigate('overview')}
          className="flex items-center gap-3 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-primary rounded-md"
        >
          <StudioBrandLogo />
          <div className="flex flex-col min-w-0">
            <span className="font-body text-[16px] font-semibold text-on-surface leading-tight truncate">
              Into the Frames
            </span>
            <span className="font-body text-[12px] text-on-surface-variant truncate">
              Dynamic Film Studio
            </span>
          </div>
        </button>

        {/* Study Progress Card */}
        <div className="bg-surface-lowest rounded-lg p-3.5 border border-outline-variant/60 flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="font-body text-[12px] font-semibold text-on-surface-variant">
              Study Progress
            </span>
            <span className="font-mono text-[12px] font-medium text-primary tabular-nums">
              {pct}%
            </span>
          </div>
          <div className="w-full h-2 rounded-full bg-surface-container overflow-hidden">
            <div
              className="h-full bg-primary rounded-full transition-all duration-200"
              style={{ width: `${pct}%` }}
            />
          </div>
          <span className="font-body text-[12px] text-on-surface-variant tabular-nums">
            {studiedCount} of {RESOURCES.length} modules studied
          </span>
        </div>

        {/* Navigation Links */}
        <nav className="flex flex-col gap-1" aria-label="Studio navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            const count = getCount(item.countKey);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`inline-flex items-center justify-between gap-2.5 px-3 py-2 rounded-md text-left transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-primary ${
                  isActive
                    ? 'bg-secondary-container text-on-secondary-container font-semibold'
                    : 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface'
                }`}
              >
                <span className="inline-flex items-center gap-2.5 min-w-0">
                  <Icon className="w-[17px] h-[17px] shrink-0" aria-hidden="true" />
                  <span className="font-body text-[13px] truncate">{item.label}</span>
                </span>
                {count !== null && (
                  <span className="font-mono text-[11px] font-medium tabular-nums opacity-85 shrink-0">
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Studio Hotline Card */}
        <div className="mt-auto flex flex-col gap-2 bg-surface-lowest rounded-lg p-4 border border-outline-variant/60">
          <div className="flex items-center gap-2 text-on-surface-variant">
            <Phone className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
            <span className="font-body text-[12px] font-semibold">Studio Hotline</span>
          </div>
          <a
            href={`tel:${STUDIO_HOTLINE}`}
            className="font-mono text-[13px] font-medium text-primary tabular-nums hover:underline"
          >
            {STUDIO_HOTLINE}
          </a>
          <p className="font-body text-[12px] text-on-surface-variant leading-relaxed">
            Tamil, English &amp; Subtitled World Cinema study support.
          </p>
        </div>
      </div>
    </aside>
  );
}
