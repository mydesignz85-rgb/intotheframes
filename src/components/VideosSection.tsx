import { useEffect, useState } from 'react';
import { Play, ExternalLink, PlaySquare } from 'lucide-react';
import { VIDEOS_DATA } from '../data/studioData';
import type { VideoItem } from '../types/studio';

interface VideosSectionProps {
  interviewNotes: Record<string, string>;
  onSaveNote: (videoId: string, note: string) => void;
}

const TYPE_LABELS: Record<VideoItem['type'], string> = {
  interview: 'YouTube Interview',
  channel: 'Video Essay Channel',
  breakdown: 'Scene Breakdown',
};

export function VideosSection({ interviewNotes, onSaveNote }: VideosSectionProps) {
  const [selectedVideoId, setSelectedVideoId] = useState<string>('vid-1');
  const [activeChapterIdx, setActiveChapterIdx] = useState<number>(0);
  const [embedActive, setEmbedActive] = useState<boolean>(false);
  const [activeType, setActiveType] = useState<'all' | VideoItem['type']>('all');
  const [langFilter, setLangFilter] = useState<string>('all');
  const [savedToast, setSavedToast] = useState<boolean>(false);

  const selected = VIDEOS_DATA.find((v) => v.id === selectedVideoId) ?? VIDEOS_DATA[0];

  useEffect(() => {
    setActiveChapterIdx(0);
    setEmbedActive(false);
  }, [selectedVideoId]);

  const filtered = VIDEOS_DATA.filter(
    (v) =>
      (activeType === 'all' || v.type === activeType) &&
      (langFilter === 'all' || v.lang === langFilter)
  );

  const handleNoteChange = (val: string) => {
    onSaveNote(selected.id, val);
    setSavedToast(true);
    window.setTimeout(() => setSavedToast(false), 1200);
  };

  return (
    <section id="page-videos" className="scroll-mt-24 pt-10 border-t border-outline-variant/60 flex flex-col gap-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="font-headline text-[34px] lg:text-[38px] leading-tight text-on-surface font-normal">
            YouTube Interview Player &amp; Video Sources
          </h2>
          <p className="font-body text-[14px] text-on-surface-variant mt-1">
            Stream director &amp; DOP interviews, jump by craft chapters, and save timestamped study notes.
          </p>
        </div>
        <span className="font-mono text-[12px] font-medium text-primary tabular-nums shrink-0">
          {filtered.length} sources
        </span>
      </div>

      {/* Theater Stage + Queue */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-8 flex flex-col gap-4">
          <div className="bg-inverse-surface text-inverse-on-surface rounded-xl overflow-hidden border border-outline-variant/30">
            <div className="aspect-video relative flex flex-col justify-between p-6 cinema-grid-bg">
              {embedActive ? (
                <iframe
                  src={`https://www.youtube.com/embed/${selected.videoId}?autoplay=1`}
                  className="absolute inset-0 w-full h-full border-0 z-20"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  title={selected.title}
                />
              ) : (
                <>
                  <div className="flex items-center justify-between gap-2 z-10 text-[12px]">
                    <span className="px-2.5 py-0.5 rounded bg-primary-container text-on-primary-container font-body font-semibold">
                      {TYPE_LABELS[selected.type]} · {selected.lang}
                    </span>
                    <span className="font-mono text-inverse-primary tabular-nums">
                      {selected.duration} · HD
                    </span>
                  </div>

                  <div className="my-auto flex flex-col items-center text-center gap-3 z-10 max-w-xl mx-auto">
                    <button
                      type="button"
                      onClick={() => setEmbedActive(true)}
                      className="w-16 h-16 rounded-full bg-primary text-on-primary hover:bg-primary-container flex items-center justify-center shadow-lg transition-transform duration-150 hover:scale-105 cursor-pointer"
                      aria-label="Play interview in theater"
                    >
                      <Play className="w-7 h-7 ml-0.5 fill-current" aria-hidden="true" />
                    </button>
                    <h3 className="font-headline text-[24px] sm:text-[30px] leading-tight text-inverse-on-surface font-normal">
                      {selected.title}
                    </h3>
                    <p className="font-mono text-[12px] text-inverse-primary">{selected.channel}</p>
                  </div>

                  <div className="flex items-center justify-between gap-3 z-10 text-inverse-on-surface/80 font-mono text-[12px]">
                    <span className="truncate">
                      Chapter 0{activeChapterIdx + 1} · {selected.chapters[activeChapterIdx] ?? 'Intro'}
                    </span>
                    <span className="shrink-0">16:9 Theater</span>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Controls, Chapters & Notes */}
          <div className="bg-surface-lowest rounded-xl border border-outline-variant/60 p-5 flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-body text-[14px] text-on-surface-variant flex-1 min-w-[220px]">
                {selected.notes}
              </p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setEmbedActive(true)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-primary text-on-primary hover:bg-primary-container font-body text-[13px] font-semibold cursor-pointer whitespace-nowrap transition-colors"
                >
                  <PlaySquare className="w-4 h-4" aria-hidden="true" />
                  <span>Embed Player</span>
                </button>
                <a
                  href={selected.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-outline-variant bg-surface text-on-surface hover:bg-surface-container font-body text-[13px] font-semibold whitespace-nowrap transition-colors"
                >
                  <span>YouTube</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <span className="font-body text-[12px] font-semibold text-on-surface-variant">
                Craft Chapters
              </span>
              <div className="flex flex-wrap gap-2">
                {selected.chapters.map((ch, idx) => (
                  <button
                    key={ch}
                    type="button"
                    onClick={() => setActiveChapterIdx(idx)}
                    className={`px-3 py-1.5 rounded-md font-mono text-[12px] cursor-pointer transition-colors whitespace-nowrap ${
                      activeChapterIdx === idx
                        ? 'bg-primary text-on-primary'
                        : 'bg-surface-low text-on-surface hover:bg-surface-container'
                    }`}
                  >
                    {ch}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-2 pt-3 border-t border-outline-variant/45">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="interview-notes-pad"
                  className="font-body text-[13px] font-semibold text-on-surface"
                >
                  My Study Notes for This Interview
                </label>
                <span className="font-mono text-[11px] text-success">
                  {savedToast ? 'Saved' : 'Synced locally'}
                </span>
              </div>
              <textarea
                id="interview-notes-pad"
                rows={2}
                value={interviewNotes[selected.id] ?? ''}
                onChange={(e) => handleNoteChange(e.target.value)}
                placeholder="Jot down lighting ratios, blocking ideas, or timestamps..."
                className="w-full rounded-md border border-outline-variant bg-surface px-3 py-2 font-body text-[14px] text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Up Next Queue */}
        <div className="lg:col-span-4 bg-surface-lowest rounded-xl border border-outline-variant/60 p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between px-1">
            <h3 className="font-body text-[15px] font-semibold text-on-surface">Interview Queue</h3>
            <span className="font-mono text-[11px] text-primary">Click to Play</span>
          </div>
          <div className="flex flex-col gap-2 max-h-[540px] overflow-y-auto pr-1">
            {VIDEOS_DATA.map((v, idx) => {
              const active = v.id === selectedVideoId;
              return (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setSelectedVideoId(v.id)}
                  className={`w-full p-3 rounded-lg border text-left transition-colors duration-150 cursor-pointer flex items-start gap-3 ${
                    active
                      ? 'bg-secondary-container/60 border-primary'
                      : 'bg-surface-low border-outline-variant/45 hover:border-primary/60'
                  }`}
                >
                  <span
                    className={`font-mono text-[12px] tabular-nums pt-0.5 shrink-0 ${
                      active ? 'text-primary font-semibold' : 'text-on-surface-variant'
                    }`}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="font-body text-[13px] font-semibold text-on-surface truncate">
                      {v.title}
                    </div>
                    <div className="font-mono text-[11px] text-on-surface-variant mt-0.5 tabular-nums">
                      {v.lang} · {v.duration}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between pt-2">
        <div className="flex flex-wrap gap-2">
          {(
            [
              ['all', 'All Sources'],
              ['interview', 'YouTube Interviews'],
              ['channel', 'Video Essay Channels'],
              ['breakdown', 'Scene Breakdowns'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setActiveType(id)}
              className={`px-3.5 py-1.5 rounded-md font-body text-[13px] font-semibold cursor-pointer transition-colors whitespace-nowrap ${
                activeType === id
                  ? 'bg-primary text-on-primary'
                  : 'bg-surface-lowest border border-outline-variant text-on-surface hover:bg-surface-container'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <select
          value={langFilter}
          onChange={(e) => setLangFilter(e.target.value)}
          aria-label="Filter videos by language"
          className="rounded-md border border-outline-variant bg-surface-lowest px-3 py-1.5 font-body text-[13px] text-on-surface focus:border-primary focus:outline-none"
        >
          <option value="all">All Languages</option>
          <option value="Tamil">Tamil</option>
          <option value="Malayalam">Malayalam</option>
          <option value="English">English</option>
          <option value="Subtitled">Subtitled World</option>
        </select>
      </div>

      {/* Video Sources Grid */}
      {filtered.length === 0 ? (
        <div className="bg-surface-lowest rounded-lg p-8 border border-outline-variant/60 text-center text-on-surface-variant text-[14px]">
          No videos match the current filters.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((v) => {
            const isSpot = v.id === selectedVideoId;
            return (
              <article
                key={v.id}
                className={`bg-surface-lowest rounded-lg p-5 border flex flex-col justify-between gap-4 transition-colors ${
                  isSpot ? 'border-primary' : 'border-outline-variant/60 hover:border-primary/60'
                }`}
              >
                <div className="flex flex-col gap-2.5">
                  <div className="flex items-center justify-between gap-2 text-[12px]">
                    <span className="font-semibold text-on-surface-variant">
                      {TYPE_LABELS[v.type]} · {v.lang}
                    </span>
                    <span className="font-mono text-primary tabular-nums">
                      {v.channel} · {v.duration}
                    </span>
                  </div>
                  <h3 className="font-body text-[17px] font-semibold text-on-surface leading-snug">
                    <a
                      href={v.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-primary hover:underline underline-offset-2"
                    >
                      {v.title}
                    </a>
                  </h3>
                  <p className="font-body text-[13px] text-on-surface-variant leading-relaxed">
                    {v.notes}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-2 pt-3 border-t border-outline-variant/45">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedVideoId(v.id);
                      document.getElementById('page-videos')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className={`px-3 py-1.5 rounded-md font-body text-[12px] font-semibold cursor-pointer transition-colors ${
                      isSpot
                        ? 'bg-primary text-on-primary'
                        : 'bg-surface-container text-on-surface hover:bg-surface-high'
                    }`}
                  >
                    {isSpot ? 'Now Playing' : 'Play in Theater'}
                  </button>
                  <a
                    href={v.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-body text-[13px] font-semibold text-primary hover:underline"
                  >
                    <span>YouTube</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
