import { useState } from 'react';
import { PlaySquare, Mic, BookOpen } from 'lucide-react';
import { REGIONAL_DATA } from '../data/studioData';
import type { ReferenceDocType, RegionalItem } from '../types/studio';

interface RegionalSectionProps {
  onOpenReference: (doc: ReferenceDocType) => void;
}

const REGIONS: ('all' | RegionalItem['region'])[] = [
  'all',
  'Kollywood',
  'Mollywood',
  'Pan-India',
  'Hollywood',
  'World',
];

const REGION_LABELS: Record<'all' | RegionalItem['region'], string> = {
  all: 'All Sectors',
  Kollywood: 'Kollywood (Tamil)',
  Mollywood: 'Mollywood (Malayalam)',
  'Pan-India': 'Pan-India',
  Hollywood: 'Hollywood',
  World: 'World Cinema (Subtitled)',
};

export function RegionalSection({ onOpenReference }: RegionalSectionProps) {
  const [region, setRegion] = useState<'all' | RegionalItem['region']>('all');

  const list =
    region === 'all' ? REGIONAL_DATA : REGIONAL_DATA.filter((item) => item.region === region);

  return (
    <section
      id="page-regional"
      className="scroll-mt-24 pt-10 border-t border-outline-variant/60 flex flex-col gap-6"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="font-headline text-[34px] lg:text-[38px] leading-tight text-on-surface font-normal">
            Regional Cinema Masterclass Hub
          </h2>
          <p className="font-body text-[14px] text-on-surface-variant mt-1">
            Curated director &amp; technician breakdowns across Kollywood, Mollywood, Pan-India, Hollywood, and World Cinema.
          </p>
        </div>
        <span className="font-mono text-[12px] font-medium text-primary tabular-nums shrink-0">
          {list.length} masterclasses
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        {REGIONS.map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => setRegion(r)}
            className={`px-3.5 py-1.5 rounded-md font-body text-[13px] font-semibold cursor-pointer transition-colors whitespace-nowrap ${
              region === r
                ? 'bg-primary text-on-primary'
                : 'bg-surface-lowest border border-outline-variant text-on-surface hover:bg-surface-container'
            }`}
          >
            {REGION_LABELS[r]}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {list.map((item) => (
          <article
            key={item.id}
            className="bg-surface-lowest rounded-lg p-5 border border-outline-variant/60 flex flex-col justify-between gap-4"
          >
            <div className="flex flex-col gap-2.5">
              <div className="flex items-center justify-between gap-2 text-[12px]">
                <span className="font-semibold text-primary">{item.region}</span>
                <span className="font-mono text-on-surface-variant">{item.lang}</span>
              </div>
              <h3 className="font-body text-[18px] font-semibold text-on-surface leading-snug">
                {item.title}
              </h3>
              <p className="font-body text-[14px] text-on-surface-variant leading-relaxed">
                {item.desc}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-3 border-t border-outline-variant/45 font-body text-[13px] font-semibold">
              <a
                href={item.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-primary hover:underline"
              >
                <PlaySquare className="w-4 h-4" aria-hidden="true" />
                <span>Video Source</span>
              </a>
              <a
                href={item.interviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-primary hover:underline"
              >
                <Mic className="w-4 h-4" aria-hidden="true" />
                <span>YouTube Interview</span>
              </a>
              {item.referenceDoc ? (
                <button
                  type="button"
                  onClick={() => onOpenReference(item.referenceDoc!)}
                  className="inline-flex items-center gap-1.5 text-primary hover:underline cursor-pointer"
                >
                  <BookOpen className="w-4 h-4" aria-hidden="true" />
                  <span>Study Sheet</span>
                </button>
              ) : (
                <a
                  href={item.guideUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-primary hover:underline"
                >
                  <BookOpen className="w-4 h-4" aria-hidden="true" />
                  <span>Study Guide</span>
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
