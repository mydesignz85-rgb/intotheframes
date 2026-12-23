import { useState } from 'react';
import { Check, CheckSquare, Square, ArrowRight, ExternalLink, FileText } from 'lucide-react';
import { FREE_TOOLS, GUIDES_DATA, SHOOT_CHECKLIST } from '../data/studioData';
import type { GuideItem, ReferenceDocType } from '../types/studio';

interface GuidesSectionProps {
  checkedIds: string[];
  onToggleCheck: (id: string) => void;
  onOpenReference: (doc: ReferenceDocType) => void;
}

const STAGES: ('all' | GuideItem['stage'])[] = [
  'all',
  'Pre-Production',
  'Production',
  'Post-Production',
  'Distribution',
];

const STAGE_LABELS: Record<'all' | GuideItem['stage'], string> = {
  all: 'All Stages',
  'Pre-Production': 'Pre-Production',
  Production: 'Production & Camera',
  'Post-Production': 'Post & Sound',
  Distribution: 'Festivals & Release',
};

export function GuidesSection({
  checkedIds,
  onToggleCheck,
  onOpenReference,
}: GuidesSectionProps) {
  const [stage, setStage] = useState<'all' | GuideItem['stage']>('all');

  const items = stage === 'all' ? GUIDES_DATA : GUIDES_DATA.filter((g) => g.stage === stage);
  const readyPct = Math.round((checkedIds.length / SHOOT_CHECKLIST.length) * 100);

  return (
    <section
      id="page-guides"
      className="scroll-mt-24 pt-10 border-t border-outline-variant/60 flex flex-col gap-6"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="font-headline text-[34px] lg:text-[38px] leading-tight text-on-surface font-normal">
            Filmmaking Guides &amp; Resources
          </h2>
          <p className="font-body text-[14px] text-on-surface-variant mt-1">
            Stage-by-stage production manuals, interactive pre-shoot checklist, and essential free filmmaker tools.
          </p>
        </div>
        <span className="font-mono text-[12px] font-medium text-primary tabular-nums shrink-0">
          {items.length} guides
        </span>
      </div>

      {/* Production Stage Filter */}
      <div className="flex flex-wrap gap-2">
        {STAGES.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setStage(s)}
            className={`px-3.5 py-1.5 rounded-md font-body text-[13px] font-semibold cursor-pointer transition-colors whitespace-nowrap ${
              stage === s
                ? 'bg-primary text-on-primary'
                : 'bg-surface-lowest border border-outline-variant text-on-surface hover:bg-surface-container'
            }`}
          >
            {STAGE_LABELS[s]}
          </button>
        ))}
      </div>

      {/* Guides Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {items.map((g) => (
          <article
            key={g.id}
            className="bg-surface-lowest rounded-lg p-5 border border-outline-variant/60 flex flex-col justify-between gap-4"
          >
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2 text-[12px]">
                <span className="font-semibold text-primary">{g.stage}</span>
                <span className="font-mono text-on-surface-variant">{g.craft}</span>
              </div>
              <h3 className="font-body text-[18px] font-semibold text-on-surface leading-snug">
                {g.title}
              </h3>
              <p className="font-body text-[13px] text-on-surface-variant leading-relaxed">
                {g.desc}
              </p>
              <ul className="flex flex-col gap-1.5 font-body text-[13px] text-on-surface">
                {g.points.map((pt) => (
                  <li key={pt} className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center justify-end gap-4 pt-3 border-t border-outline-variant/45">
              {g.referenceDoc && (
                <button
                  type="button"
                  onClick={() => onOpenReference(g.referenceDoc!)}
                  className="inline-flex items-center gap-1 font-body text-[13px] font-semibold text-on-surface-variant hover:text-primary cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Quick Sheet</span>
                </button>
              )}
              <a
                href={g.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-body text-[13px] font-semibold text-primary hover:underline"
              >
                <span>Open Guide</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>

      {/* Checklist + Free Tools */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-6 bg-surface-lowest rounded-xl border border-outline-variant/60 p-6 flex flex-col gap-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-body text-[19px] font-semibold text-on-surface">
                Pre-Shoot Readiness Checklist
              </h3>
              <p className="font-body text-[13px] text-on-surface-variant mt-0.5">
                Tap items to track your indie short or feature prep.
              </p>
            </div>
            <span className="font-mono text-[12px] font-semibold text-on-success-container bg-success-container px-2.5 py-1 rounded-md tabular-nums shrink-0">
              {readyPct}% Ready
            </span>
          </div>

          <div className="flex flex-col gap-2">
            {SHOOT_CHECKLIST.map((item) => {
              const on = checkedIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onToggleCheck(item.id)}
                  className={`w-full p-3 rounded-lg border flex items-center gap-3 text-left cursor-pointer transition-colors ${
                    on
                      ? 'bg-success-container/35 border-success/50 text-on-surface'
                      : 'bg-surface-low border-outline-variant/50 text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {on ? (
                    <CheckSquare className="w-[18px] h-[18px] text-success shrink-0" aria-hidden="true" />
                  ) : (
                    <Square className="w-[18px] h-[18px] text-outline shrink-0" aria-hidden="true" />
                  )}
                  <span className={`font-body text-[14px] ${on ? 'line-through opacity-80' : ''}`}>
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-6 bg-surface-lowest rounded-xl border border-outline-variant/60 p-6 flex flex-col gap-4">
          <div>
            <h3 className="font-body text-[19px] font-semibold text-on-surface">
              Essential Free Software &amp; Gear Tools
            </h3>
            <p className="font-body text-[13px] text-on-surface-variant mt-0.5">
              Zero-cost industry tools for writing, storyboarding, sound, and grading.
            </p>
          </div>

          <div className="flex flex-col gap-2.5">
            {FREE_TOOLS.map((tool) => (
              <a
                key={tool.name}
                href={tool.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-lg bg-surface-low border border-outline-variant/50 hover:border-primary flex items-center justify-between gap-3 transition-colors group"
              >
                <div className="min-w-0">
                  <div className="font-body text-[14px] font-semibold text-on-surface group-hover:text-primary transition-colors">
                    {tool.name}
                  </div>
                  <div className="font-body text-[12px] text-on-surface-variant mt-0.5">
                    {tool.desc}
                  </div>
                </div>
                <ArrowRight
                  className="w-4 h-4 text-primary shrink-0 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
