import { useState } from 'react';
import {
  PlayCircle,
  Compass,
  Contrast,
  Sun,
  Moon,
  CheckCircle2,
  Circle,
  Play,
  ExternalLink,
  BookOpen,
  Library,
  PlaySquare,
  Globe,
  Clapperboard,
  FilePenLine,
  ArrowRight,
  Lightbulb,
} from 'lucide-react';
import {
  GUIDES_DATA,
  REGIONAL_DATA,
  RESOURCES,
  RULE_OF_SIX,
  TIPS_HUB,
  VIDEOS_DATA,
} from '../data/studioData';
import type { PageId, PrefLanguage, ThemeMode } from '../types/studio';

interface OverviewSectionProps {
  theme: ThemeMode;
  prefLang: PrefLanguage;
  shotCount: number;
  leadsCount: number;
  onSetTheme: (mode: ThemeMode) => void;
  onSetPrefLang: (lang: PrefLanguage) => void;
  onNavigate: (page: PageId) => void;
}

const FEATURED_IDS = ['vid-1', 'vid-4', 'vid-5', 'vid-7', 'vid-8'];
const PREF_LANGS: PrefLanguage[] = ['Tamil & English', 'Tamil Only', 'Subtitled World'];

export function OverviewSection({
  theme,
  prefLang,
  shotCount,
  leadsCount,
  onSetTheme,
  onSetPrefLang,
  onNavigate,
}: OverviewSectionProps) {
  const [dashVideoId, setDashVideoId] = useState<string>('vid-1');
  const [embedActive, setEmbedActive] = useState<boolean>(false);

  const activeVideo = VIDEOS_DATA.find((v) => v.id === dashVideoId) ?? VIDEOS_DATA[0];

  const handleSelectDashVideo = (id: string) => {
    setDashVideoId(id);
    setEmbedActive(false);
  };

  const modules: {
    id: PageId;
    title: string;
    meta: string;
    desc: string;
    cta: string;
    icon: typeof BookOpen;
  }[] = [
    {
      id: 'library',
      title: 'Videos, Books & PDFs',
      meta: `${RESOURCES.length} Items`,
      desc: 'Filterable YouTube interviews, video essays, free Tamil & English books, 16 camera angles, and Save the Cat beats.',
      cta: 'Open Study Library',
      icon: BookOpen,
    },
    {
      id: 'guides',
      title: 'Filmmaking Guides',
      meta: `${GUIDES_DATA.length} Guides`,
      desc: 'Stage-by-stage field manuals, pre-shoot readiness checklist, and free software & gear resources.',
      cta: 'Open Guides Hub',
      icon: Library,
    },
    {
      id: 'videos',
      title: 'Video & Interviews',
      meta: `${VIDEOS_DATA.length} Sources`,
      desc: 'Curated YouTube director & DOP interviews, video essay channels, chapters, and study notes.',
      cta: 'Open Video Hub',
      icon: PlaySquare,
    },
    {
      id: 'tips',
      title: 'Tips & Quick Hub',
      meta: `${TIPS_HUB.length} Tips`,
      desc: 'Actionable on-set rules, lighting ratios, free software tools, and instant studio reference sheets.',
      cta: 'Open Tips Hub',
      icon: Lightbulb,
    },
    {
      id: 'regional',
      title: 'Regional Cinema Hub',
      meta: `${REGIONAL_DATA.length} Sessions`,
      desc: 'Kollywood (Tamil), Mollywood (Malayalam), Pan-India, Hollywood, and subtitled World Cinema interviews.',
      cta: 'Open Regional Hub',
      icon: Globe,
    },
    {
      id: 'creators',
      title: 'Craft & Beats Lab',
      meta: 'Interactive',
      desc: 'Interactive 16 Camera Angles simulator, Save the Cat 15 Story Beats explorer, and craft channels.',
      cta: 'Open Craft Lab',
      icon: Compass,
    },
    {
      id: 'storyboard',
      title: 'Shot List Editor',
      meta: 'Live Editor',
      desc: 'Dynamic cinema-frame cards, table view, status cycling, and live shot inspector saved locally.',
      cta: 'Open Shot List',
      icon: Clapperboard,
    },
    {
      id: 'leads',
      title: 'Lead Capture Form',
      meta: 'Live Sync',
      desc: 'Collect visitor name, phone number, email, and filmmaking need with Admin Leads Sheet sync.',
      cta: 'Open Lead Form',
      icon: FilePenLine,
    },
  ];

  return (
    <section id="page-overview" className="scroll-mt-24 flex flex-col gap-7">
      {/* Asymmetric Bento Hero */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-7 bg-surface-lowest rounded-xl p-6 lg:p-8 border border-outline-variant/60 flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-2 text-[12px] font-semibold">
              <span className="text-primary">All-in-One Filmmaking Platform</span>
              <span className="text-outline-variant" aria-hidden="true">·</span>
              <span className="text-success">Zero-Cost Open Library</span>
            </div>
            <h1 className="font-display text-[36px] sm:text-[46px] lg:text-[54px] leading-[1.08] tracking-[-0.02em] text-on-surface font-normal">
              Study cinema craft in one dynamic studio.
            </h1>
            <p className="font-body text-[15px] lg:text-[16px] leading-relaxed text-on-surface-variant max-w-[60ch]">
              YouTube masterclasses, free Tamil &amp; English books, Kollywood &amp; Mollywood creator breakdowns, interactive 16-angle framing, 15 story beats, shot list editor, and live leads tracking.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('library')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-primary text-on-primary hover:bg-primary-container transition-colors duration-150 cursor-pointer font-body text-[14px] font-semibold whitespace-nowrap"
            >
              <PlayCircle className="w-[18px] h-[18px]" aria-hidden="true" />
              <span>Explore Study Library</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('creators')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-surface-container text-on-surface hover:bg-surface-high border border-outline-variant/50 transition-colors duration-150 cursor-pointer font-body text-[14px] font-semibold whitespace-nowrap"
            >
              <Compass className="w-[18px] h-[18px]" aria-hidden="true" />
              <span>Open Craft &amp; Beats Lab</span>
            </button>
          </div>
        </div>

        {/* Rule of Six Live Breakdown Widget */}
        <div className="lg:col-span-5 bg-inverse-surface text-inverse-on-surface rounded-xl p-6 border border-outline-variant/30 flex flex-col justify-between gap-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="font-body text-[12px] font-semibold text-inverse-primary">
                Walter Murch Framework
              </span>
              <h2 className="font-headline text-[30px] leading-tight text-inverse-on-surface font-normal mt-0.5">
                The Rule of Six
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('creators')}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-primary-container text-on-primary-container font-mono text-[12px] hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Interactive</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="flex flex-col gap-3">
            {RULE_OF_SIX.slice(0, 3).map((item) => (
              <div key={item.rank} className="flex flex-col gap-1.5">
                <div className="flex justify-between font-mono text-[12px]">
                  <span>
                    {item.rank}. {item.name}
                  </span>
                  <span className="tabular-nums text-inverse-primary">{item.pct}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-white/15 overflow-hidden">
                  <div
                    className={`h-full rounded-full ${item.colorClass}`}
                    style={{ width: `${item.pct}%` }}
                  />
                </div>
              </div>
            ))}

            <div className="grid grid-cols-3 gap-2 pt-2">
              {RULE_OF_SIX.slice(3).map((item) => (
                <div
                  key={item.rank}
                  className="p-2.5 rounded-md bg-white/8 border border-white/10 font-mono text-[11px] text-inverse-on-surface/90 text-center tabular-nums"
                >
                  {item.name} {item.pct}%
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Day & Dark Studio Theme Settings Bar + Preferred Language */}
      <div className="bg-surface-lowest rounded-xl p-5 border border-outline-variant/60 flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-10 h-10 rounded-lg bg-secondary-container text-on-secondary-container inline-flex items-center justify-center shrink-0">
              <Contrast className="w-5 h-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h2 className="font-body text-[16px] font-semibold text-on-surface">
                Studio Appearance · Day &amp; Dark Theme
              </h2>
              <p className="font-body text-[13px] text-on-surface-variant">
                Switch between Day (Crisp Gallery) and Dark (Night Studio) modes across desktop &amp; mobile.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:flex items-center gap-2.5 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => onSetTheme('light')}
              className={`inline-flex items-center justify-between gap-3 px-4 py-2.5 rounded-lg bg-[#F7FAF9] text-[#181C1C] font-body text-[13px] font-semibold cursor-pointer transition-all whitespace-nowrap ${
                theme === 'light'
                  ? 'border-2 border-[#005154]'
                  : 'border border-outline-variant opacity-80 hover:opacity-100'
              }`}
            >
              <span className="inline-flex items-center gap-2">
                <Sun className="w-4 h-4 text-[#005154]" aria-hidden="true" />
                <span>Day Theme</span>
              </span>
              {theme === 'light' ? (
                <CheckCircle2 className="w-4 h-4 text-[#005154]" aria-hidden="true" />
              ) : (
                <Circle className="w-4 h-4 text-[#6F7979]/50" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => onSetTheme('dark')}
              className={`inline-flex items-center justify-between gap-3 px-4 py-2.5 rounded-lg bg-[#101414] text-[#E3E7E7] font-body text-[13px] font-semibold cursor-pointer transition-all whitespace-nowrap ${
                theme === 'dark'
                  ? 'border-2 border-[#87D3D6]'
                  : 'border border-outline-variant opacity-85 hover:opacity-100'
              }`}
            >
              <span className="inline-flex items-center gap-2">
                <Moon className="w-4 h-4 text-[#87D3D6]" aria-hidden="true" />
                <span>Dark Theme</span>
              </span>
              {theme === 'dark' ? (
                <CheckCircle2 className="w-4 h-4 text-[#87D3D6]" aria-hidden="true" />
              ) : (
                <Circle className="w-4 h-4 text-[#889393]/60" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Preferred Audio / Subtitles selector from mobile design */}
        <div className="pt-3.5 border-t border-outline-variant/45 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-[13px]">
            <span className="font-semibold text-on-surface">Preferred Audio / Subtitles:</span>
            <span className="font-mono text-[12px] text-primary">{prefLang}</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {PREF_LANGS.map((lang) => {
              const active = prefLang === lang;
              return (
                <button
                  key={lang}
                  type="button"
                  onClick={() => onSetPrefLang(lang)}
                  className={`px-3 py-1 rounded-md font-body text-[12px] font-semibold cursor-pointer transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {lang}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 4 Live KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-surface-lowest rounded-lg p-5 border border-outline-variant/60 flex flex-col gap-1">
          <span className="font-body text-[12px] font-semibold text-on-surface-variant">
            Videos &amp; Free Books
          </span>
          <span className="font-headline text-[32px] leading-tight text-on-surface tabular-nums font-normal">
            {RESOURCES.length}
          </span>
          <span className="font-body text-[12px] text-on-surface-variant">
            Tamil, English &amp; Subtitled
          </span>
        </div>

        <div className="bg-surface-lowest rounded-lg p-5 border border-outline-variant/60 flex flex-col gap-1">
          <span className="font-body text-[12px] font-semibold text-on-surface-variant">
            Regional Masterclasses
          </span>
          <span className="font-headline text-[32px] leading-tight text-on-surface tabular-nums font-normal">
            {REGIONAL_DATA.length}
          </span>
          <span className="font-body text-[12px] text-on-surface-variant">
            Kollywood, Mollywood &amp; Global
          </span>
        </div>

        <div className="bg-surface-lowest rounded-lg p-5 border border-outline-variant/60 flex flex-col gap-1">
          <span className="font-body text-[12px] font-semibold text-on-surface-variant">
            Active Shot List
          </span>
          <span className="font-headline text-[32px] leading-tight text-primary tabular-nums font-normal">
            {shotCount}
          </span>
          <span className="font-body text-[12px] text-on-surface-variant">
            16 Camera Angles Ready
          </span>
        </div>

        <div className="bg-surface-lowest rounded-lg p-5 border border-outline-variant/60 flex flex-col gap-1">
          <span className="font-body text-[12px] font-semibold text-on-surface-variant">
            Captured Studio Leads
          </span>
          <span className="font-headline text-[32px] leading-tight text-success tabular-nums font-normal">
            {leadsCount}
          </span>
          <span className="font-body text-[12px] text-success">
            Synced locally to Admin Sheet
          </span>
        </div>
      </div>

      {/* Featured Video Spotlight & Direct Hyperlinks */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-7 bg-surface-lowest rounded-xl border border-outline-variant/60 p-5 flex flex-col justify-between gap-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <span className="font-body text-[12px] font-semibold text-primary">
                Featured Video Spotlight
              </span>
              <h2 className="font-body text-[19px] font-semibold text-on-surface leading-snug mt-0.5">
                <a
                  href={activeVideo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary hover:underline underline-offset-2"
                >
                  {activeVideo.title}
                </a>
              </h2>
            </div>
            <a
              href={activeVideo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-primary text-on-primary hover:bg-primary-container font-body text-[12px] font-semibold whitespace-nowrap shrink-0 transition-colors"
            >
              <span>Watch on YouTube</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="aspect-video w-full rounded-lg overflow-hidden bg-inverse-surface text-inverse-on-surface border border-outline-variant/30 relative flex flex-col justify-between p-5 cinema-grid-bg">
            {embedActive ? (
              <iframe
                src={`https://www.youtube.com/embed/${activeVideo.videoId}?autoplay=1`}
                className="absolute inset-0 w-full h-full border-0 z-20"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                title={activeVideo.title}
              />
            ) : (
              <>
                <div className="flex items-center justify-between gap-2 z-10 text-[12px]">
                  <span className="px-2.5 py-0.5 rounded bg-primary-container text-on-primary-container font-body font-semibold">
                    {activeVideo.type === 'channel' ? 'Video Essay' : 'YouTube Interview'} · {activeVideo.lang}
                  </span>
                  <span className="font-mono text-inverse-primary tabular-nums">
                    {activeVideo.duration} · HD
                  </span>
                </div>

                <div className="my-auto flex flex-col items-center text-center gap-2.5 z-10">
                  <button
                    type="button"
                    onClick={() => setEmbedActive(true)}
                    className="w-14 h-14 rounded-full bg-primary text-on-primary hover:bg-primary-container flex items-center justify-center shadow-lg transition-transform duration-150 hover:scale-105 cursor-pointer"
                    aria-label="Play featured video inline"
                  >
                    <Play className="w-6 h-6 ml-0.5 fill-current" aria-hidden="true" />
                  </button>
                  <p className="font-mono text-[12px] text-inverse-primary">{activeVideo.channel}</p>
                </div>

                <div className="flex items-center justify-between gap-2 z-10 font-mono text-[11px] text-inverse-on-surface/80">
                  <span>Public YouTube Source</span>
                  <button
                    type="button"
                    onClick={() => setEmbedActive(true)}
                    className="underline hover:text-inverse-primary cursor-pointer"
                  >
                    Load Inline Player
                  </button>
                </div>
              </>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {FEATURED_IDS.map((fid) => {
              const v = VIDEOS_DATA.find((x) => x.id === fid);
              if (!v) return null;
              const active = v.id === dashVideoId;
              return (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => handleSelectDashVideo(v.id)}
                  className={`px-3 py-1 rounded-md font-body text-[12px] font-semibold cursor-pointer transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-low text-on-surface-variant hover:bg-surface-container hover:text-on-surface'
                  }`}
                >
                  {v.channel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Direct Video Hyperlinks */}
        <div className="lg:col-span-5 bg-surface-lowest rounded-xl border border-outline-variant/60 p-5 flex flex-col gap-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className="font-body text-[19px] font-semibold text-on-surface">
                Direct Video Hyperlinks
              </h2>
              <p className="font-body text-[13px] text-on-surface-variant">
                Verified public YouTube interviews &amp; craft essays
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('videos')}
              className="font-body text-[12px] font-semibold text-primary hover:underline cursor-pointer shrink-0 whitespace-nowrap"
            >
              Full Theater →
            </button>
          </div>

          <ul className="flex flex-col gap-2 flex-1">
            {VIDEOS_DATA.slice(0, 7).map((v) => (
              <li
                key={v.id}
                className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-md bg-surface-low border border-outline-variant/45 hover:border-primary transition-colors duration-150"
              >
                <button
                  type="button"
                  onClick={() => handleSelectDashVideo(v.id)}
                  className="min-w-0 flex-1 flex items-center gap-2 text-left text-on-surface hover:text-primary cursor-pointer"
                >
                  <PlaySquare className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                  <span className="font-body text-[13px] font-medium truncate">{v.title}</span>
                </button>
                <a
                  href={v.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[11px] text-on-surface-variant hover:text-primary shrink-0 tabular-nums whitespace-nowrap"
                  title="Open on YouTube"
                >
                  {v.lang} · {v.duration}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Unified Studio Modules Directory */}
      <div className="flex flex-col gap-4">
        <div>
          <h2 className="font-headline text-[30px] text-on-surface font-normal">
            Unified Studio Modules
          </h2>
          <p className="font-body text-[14px] text-on-surface-variant">
            Jump to any interactive tool or study hub inside this single-page platform.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {modules.map((mod) => {
            const Icon = mod.icon;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => onNavigate(mod.id)}
                className="bg-surface-lowest rounded-lg p-5 border border-outline-variant/60 hover:border-primary transition-colors duration-150 text-left flex flex-col justify-between gap-4 cursor-pointer h-full group"
              >
                <div className="flex flex-col gap-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="w-9 h-9 rounded-md bg-secondary-container text-on-secondary-container inline-flex items-center justify-center shrink-0">
                      <Icon className="w-[18px] h-[18px]" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[11px] font-medium text-primary tabular-nums">
                      {mod.meta}
                    </span>
                  </div>
                  <h3 className="font-body text-[17px] font-semibold text-on-surface group-hover:text-primary transition-colors">
                    {mod.title}
                  </h3>
                  <p className="font-body text-[13px] text-on-surface-variant leading-relaxed">
                    {mod.desc}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 font-body text-[13px] font-semibold text-primary">
                  <span>{mod.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
