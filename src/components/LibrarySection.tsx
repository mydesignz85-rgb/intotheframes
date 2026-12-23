import { useState } from 'react';
import { CheckCircle2, Circle, Search, ExternalLink, FileText } from 'lucide-react';
import { RESOURCES } from '../data/studioData';
import type { ReferenceDocType, ResourceFormat } from '../types/studio';

interface LibrarySectionProps {
  studiedIds: string[];
  onToggleStudied: (id: string) => void;
  onOpenReference: (doc: ReferenceDocType) => void;
}

const FORMAT_TABS: { id: ResourceFormat; label: string }[] = [
  { id: 'all', label: 'All Formats' },
  { id: 'youtube', label: 'Video Sources' },
  { id: 'interview', label: 'YouTube Interviews' },
  { id: 'guide', label: 'Guides' },
  { id: 'book', label: 'Free Books' },
  { id: 'pdf', label: 'Reference Sheets' },
];

const BADGE_MAP: Record<Exclude<ResourceFormat, 'all'>, string> = {
  youtube: 'Video Source',
  interview: 'YouTube Interview',
  guide: 'Guide',
  book: 'Free Book',
  pdf: 'Studio Reference',
};

export function LibrarySection({
  studiedIds,
  onToggleStudied,
  onOpenReference,
}: LibrarySectionProps) {
  const [format, setFormat] = useState<ResourceFormat>('all');
  const [lang, setLang] = useState<string>('all');
  const [query, setQuery] = useState<string>('');

  const q = query.trim().toLowerCase();
  const items = RESOURCES.filter((r) => {
    const matchFormat = format === 'all' || r.format === format;
    const matchLang = lang === 'all' || r.lang === lang;
    const matchQuery =
      !q || `${r.title} ${r.author} ${r.craft} ${r.desc}`.toLowerCase().includes(q);
    return matchFormat && matchLang && matchQuery;
  });

  return (
    <section
      id="page-library"
      className="scroll-mt-24 pt-10 border-t border-outline-variant/60 flex flex-col gap-6"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="font-headline text-[34px] lg:text-[38px] leading-tight text-on-surface font-normal">
            Videos, Free Books &amp; Guides
          </h2>
          <p className="font-body text-[14px] text-on-surface-variant mt-1">
            Filter by format or language, and mark items as studied to track your progress.
          </p>
        </div>
        <span className="font-mono text-[12px] font-medium text-primary tabular-nums shrink-0">
          {items.length} resources
        </span>
      </div>

      {/* Filter Bar */}
      <div className="bg-surface-lowest rounded-lg p-4 border border-outline-variant/60 flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between">
        <div className="flex flex-wrap gap-1.5">
          {FORMAT_TABS.map((tab) => {
            const active = format === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFormat(tab.id)}
                className={`px-3 py-1.5 rounded-md font-body text-[12px] font-semibold cursor-pointer transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-low text-on-surface-variant hover:bg-surface-container hover:text-on-surface'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap sm:flex-nowrap gap-2 items-center">
          <select
            value={lang}
            onChange={(e) => setLang(e.target.value)}
            aria-label="Filter by language"
            className="rounded-md border border-outline-variant bg-surface px-3 py-1.5 font-body text-[13px] text-on-surface focus:border-primary focus:outline-none"
          >
            <option value="all">All Languages</option>
            <option value="Tamil">Tamil</option>
            <option value="English">English</option>
            <option value="Subtitled">Subtitled World</option>
          </select>

          <div className="relative flex-1 sm:w-56">
            <Search
              className="w-4 h-4 text-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search title, author, craft..."
              className="w-full rounded-md border border-outline-variant bg-surface pl-9 pr-3 py-1.5 font-body text-[13px] text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Resource Cards Grid */}
      {items.length === 0 ? (
        <div className="bg-surface-lowest rounded-lg p-10 border border-outline-variant/60 text-center text-on-surface-variant text-[14px]">
          No resources match your current filters.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((r) => {
            const done = studiedIds.includes(r.id);
            return (
              <article
                key={r.id}
                className={`bg-surface-lowest rounded-lg p-5 border flex flex-col justify-between gap-4 transition-colors ${
                  done ? 'border-success/60' : 'border-outline-variant/60'
                }`}
              >
                <div className="flex flex-col gap-2.5">
                  <div className="flex items-center justify-between gap-2 text-[12px]">
                    <span className="font-semibold text-on-surface-variant">
                      {BADGE_MAP[r.format]} · {r.lang}
                    </span>
                    <span className="font-mono text-on-surface-variant/80">{r.craft}</span>
                  </div>

                  <h3 className="font-body text-[17px] font-semibold text-on-surface leading-snug">
                    {r.title}
                  </h3>
                  <p className="font-mono text-[12px] text-primary">{r.author}</p>
                  <p className="font-body text-[13px] text-on-surface-variant leading-relaxed">
                    {r.desc}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-2 pt-3 border-t border-outline-variant/45">
                  <button
                    type="button"
                    onClick={() => onToggleStudied(r.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md font-body text-[12px] font-semibold cursor-pointer transition-colors whitespace-nowrap ${
                      done
                        ? 'bg-success-container text-on-success-container'
                        : 'bg-surface-container text-on-surface hover:bg-surface-high'
                    }`}
                  >
                    {done ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    ) : (
                      <Circle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    )}
                    <span>{done ? 'Studied' : 'Mark Studied'}</span>
                  </button>

                  {r.referenceDoc ? (
                    <button
                      type="button"
                      onClick={() => onOpenReference(r.referenceDoc!)}
                      className="inline-flex items-center gap-1 font-body text-[13px] font-semibold text-primary hover:underline cursor-pointer whitespace-nowrap"
                    >
                      <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Open Sheet</span>
                    </button>
                  ) : (
                    <a
                      href={r.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-body text-[13px] font-semibold text-primary hover:underline whitespace-nowrap"
                    >
                      <span>Open</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
