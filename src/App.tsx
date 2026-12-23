import { useCallback, useEffect, useState } from 'react';
import { Lock } from 'lucide-react';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { MobileBottomNav } from './components/MobileBottomNav';
import { OverviewSection } from './components/OverviewSection';
import { LibrarySection } from './components/LibrarySection';
import { RegionalSection } from './components/RegionalSection';
import { CraftLabSection } from './components/CraftLabSection';
import { StoryboardSection } from './components/StoryboardSection';
import { LeadsSection } from './components/LeadsSection';
import { AdminSection } from './components/AdminSection';
import { GuidesSection } from './components/GuidesSection';
import { VideosSection } from './components/VideosSection';
import { TipsSection } from './components/TipsSection';
import { CsvModal } from './components/CsvModal';
import { ReferenceModal } from './components/ReferenceModal';
import { STUDIO_HOTLINE } from './data/studioData';
import {
  loadChecklistIds,
  loadInterviewNotes,
  loadLeads,
  loadPrefLang,
  loadShots,
  loadStudiedIds,
  loadTheme,
  saveChecklistIds,
  saveInterviewNotes,
  saveLeads,
  savePrefLang,
  saveShots,
  saveStudiedIds,
  saveTheme,
} from './lib/storage';
import type {
  LeadItem,
  LeadStatus,
  PageId,
  PrefLanguage,
  ReferenceDocType,
  ShotItem,
  ShotStatus,
  ThemeMode,
} from './types/studio';

const STATUS_CYCLE: Record<ShotStatus, ShotStatus> = {
  Planned: 'Ready',
  Ready: 'Shot',
  Shot: 'Planned',
};

export default function App() {
  const [theme, setThemeState] = useState<ThemeMode>(() => loadTheme());
  const [prefLang, setPrefLangState] = useState<PrefLanguage>(() => loadPrefLang());
  const [activePage, setActivePage] = useState<PageId>('overview');
  const [studiedIds, setStudiedIds] = useState<string[]>(() => loadStudiedIds());
  const [checkedIds, setCheckedIds] = useState<string[]>(() => loadChecklistIds());
  const [interviewNotes, setInterviewNotes] = useState<Record<string, string>>(() =>
    loadInterviewNotes()
  );
  const [shots, setShots] = useState<ShotItem[]>(() => loadShots());
  const [leads, setLeads] = useState<LeadItem[]>(() => loadLeads());
  const [showAdmin, setShowAdmin] = useState<boolean>(false);
  const [csvOpen, setCsvOpen] = useState<boolean>(false);
  const [referenceDoc, setReferenceDoc] = useState<ReferenceDocType>(null);

  // Sync dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    saveTheme(theme);
  }, [theme]);

  const handleSetTheme = useCallback((mode: ThemeMode) => {
    setThemeState(mode);
  }, []);

  const handleToggleTheme = useCallback(() => {
    setThemeState((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const handleSetPrefLang = useCallback((lang: PrefLanguage) => {
    setPrefLangState(lang);
    savePrefLang(lang);
  }, []);

  // Scroll spy for active section highlight
  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>('main section[id^="page-"]');
    if (!sections.length || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id.replace('page-', '') as PageId;
            setActivePage(id);
          }
        });
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [showAdmin]);

  // Keyboard shortcuts: Esc closes modals, Alt+A opens private admin sheet
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setCsvOpen(false);
        setReferenceDoc(null);
      } else if (e.altKey && (e.key === 'a' || e.key === 'A')) {
        e.preventDefault();
        setShowAdmin(true);
        window.setTimeout(() => {
          document.getElementById('page-admin')?.scrollIntoView({ behavior: 'smooth' });
        }, 50);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavigate = useCallback((page: PageId) => {
    if (page === 'admin') {
      setShowAdmin(true);
    }
    setActivePage(page);
    window.setTimeout(() => {
      const target = document.getElementById(`page-${page}`);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 20);
  }, []);

  const handleToggleStudied = useCallback((id: string) => {
    setStudiedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      saveStudiedIds(next);
      return next;
    });
  }, []);

  const handleToggleCheck = useCallback((id: string) => {
    setCheckedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      saveChecklistIds(next);
      return next;
    });
  }, []);

  const handleSaveInterviewNote = useCallback((videoId: string, note: string) => {
    setInterviewNotes((prev) => {
      const next = { ...prev, [videoId]: note };
      saveInterviewNotes(next);
      return next;
    });
  }, []);

  const handleSaveShot = useCallback((updated: ShotItem) => {
    setShots((prev) => {
      const next = prev.map((s) => (s.id === updated.id ? updated : s));
      saveShots(next);
      return next;
    });
  }, []);

  const handleAddShot = useCallback((): ShotItem => {
    const newShot: ShotItem = {
      id: `shot-${Date.now()}`,
      num: `${String(shots.length + 1).padStart(2, '0')}A`,
      scene: 'Scene 01',
      angle: 'Medium Shot (MS)',
      lens: '50mm Prime',
      movement: 'Static Tripod',
      duration: 5,
      action: 'New cinema frame — describe blocking and framing.',
      status: 'Planned',
    };
    setShots((prev) => {
      const next = [...prev, newShot];
      saveShots(next);
      return next;
    });
    return newShot;
  }, [shots.length]);

  const handleDeleteShot = useCallback((id: string) => {
    setShots((prev) => {
      if (prev.length <= 1) return prev;
      const next = prev.filter((s) => s.id !== id);
      saveShots(next);
      return next;
    });
  }, []);

  const handleCycleShotStatus = useCallback((id: string) => {
    setShots((prev) => {
      const next = prev.map((s) =>
        s.id === id ? { ...s, status: STATUS_CYCLE[s.status] } : s
      );
      saveShots(next);
      return next;
    });
  }, []);

  const handleAddLead = useCallback((data: Omit<LeadItem, 'id' | 'date' | 'status'>) => {
    const lead: LeadItem = {
      ...data,
      id: `ITF-${Math.floor(1000 + Math.random() * 9000)}`,
      date: new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      status: 'New',
    };
    setLeads((prev) => {
      const next = [lead, ...prev];
      saveLeads(next);
      return next;
    });
  }, []);

  const handleUpdateLeadStatus = useCallback((id: string, status: LeadStatus) => {
    setLeads((prev) => {
      const next = prev.map((l) => (l.id === id ? { ...l, status } : l));
      saveLeads(next);
      return next;
    });
  }, []);

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-surface text-on-surface">
      <Sidebar
        activePage={activePage}
        studiedCount={studiedIds.length}
        shotCount={shots.length}
        onNavigate={handleNavigate}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <TopBar
          activePage={activePage}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          onNavigate={handleNavigate}
        />

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 lg:py-8 pb-24 lg:pb-10 flex flex-col gap-12 max-w-6xl w-full mx-auto">
          <OverviewSection
            theme={theme}
            prefLang={prefLang}
            shotCount={shots.length}
            leadsCount={leads.length}
            onSetTheme={handleSetTheme}
            onSetPrefLang={handleSetPrefLang}
            onNavigate={handleNavigate}
          />

          <LibrarySection
            studiedIds={studiedIds}
            onToggleStudied={handleToggleStudied}
            onOpenReference={setReferenceDoc}
          />

          <RegionalSection onOpenReference={setReferenceDoc} />

          <CraftLabSection
            onNavigate={handleNavigate}
            onOpenReference={setReferenceDoc}
          />

          <StoryboardSection
            shots={shots}
            onSaveShot={handleSaveShot}
            onAddShot={handleAddShot}
            onDeleteShot={handleDeleteShot}
            onCycleStatus={handleCycleShotStatus}
          />

          <LeadsSection onAddLead={handleAddLead} />

          {showAdmin && (
            <AdminSection
              leads={leads}
              onClose={() => setShowAdmin(false)}
              onUpdateLeadStatus={handleUpdateLeadStatus}
              onOpenCsv={() => setCsvOpen(true)}
            />
          )}

          <GuidesSection
            checkedIds={checkedIds}
            onToggleCheck={handleToggleCheck}
            onOpenReference={setReferenceDoc}
          />

          <VideosSection
            interviewNotes={interviewNotes}
            onSaveNote={handleSaveInterviewNote}
          />

          <TipsSection onOpenReference={setReferenceDoc} />
        </main>

        {/* Footer */}
        <footer className="bg-surface border-t border-outline-variant/60 px-6 py-5 pb-20 lg:pb-5">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
              <span className="font-headline text-[20px] text-on-surface">Into the Frames</span>
              <span className="text-outline-variant" aria-hidden="true">·</span>
              <span className="font-body text-[12px] text-on-surface-variant">
                Dynamic Single-Page Filmmaking Studio (Tamil, English &amp; Subtitled)
              </span>
            </div>

            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => handleNavigate('admin')}
                className="inline-flex items-center gap-1 font-body text-[12px] text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                title="Open Private Admin Leads Sheet (Alt+A)"
              >
                <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Admin</span>
              </button>
              <a
                href={`tel:${STUDIO_HOTLINE}`}
                className="font-mono text-[12px] text-primary tabular-nums hover:underline"
              >
                {STUDIO_HOTLINE}
              </a>
            </div>
          </div>
        </footer>
      </div>

      <MobileBottomNav
        activePage={activePage}
        onNavigate={handleNavigate}
        onToggleTheme={handleToggleTheme}
      />

      <CsvModal open={csvOpen} leads={leads} onClose={() => setCsvOpen(false)} />

      <ReferenceModal doc={referenceDoc} onClose={() => setReferenceDoc(null)} />
    </div>
  );
}
