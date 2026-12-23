import { useState } from 'react';
import {
  FileText,
  BookOpen,
  FilePenLine,
  Film,
  ClipboardCheck,
  ExternalLink,
} from 'lucide-react';
import { TIPS_HUB } from '../data/studioData';
import type { ReferenceDocType, TipItem } from '../types/studio';

interface TipsSectionProps {
  onOpenReference: (doc: ReferenceDocType) => void;
}

export function TipsSection({ onOpenReference }: TipsSectionProps) {
  const [stage, setStage] = useState<'all' | TipItem['stage']>('all');

  const list = stage === 'all' ? TIPS_HUB : TIPS_HUB.filter((t) => t.stage === stage);

  return (
    <section
      id="page-tips"
      className="scroll-mt-24 pt-10 border-t border-outline-variant/60 flex flex-col gap-6"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="font-headline text-[34px] lg:text-[38px] leading-tight text-on-surface font-normal">
            Tips &amp; Quick Resources Hub
          </h2>
          <p className="font-body text-[14px] text-on-surface-variant mt-1">
            Actionable on-set rules, pre-production checklists, free software, and direct open-access handbooks.
          </p>
        </div>
        <span className="font-mono text-[12px] font-medium text-primary tabular-nums shrink-0">
          {list.length} quick tips · 6 free tools
        </span>
      </div>

      {/* Quick Tools & Instant Reference Sheets */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <button
          type="button"
          onClick={() => onOpenReference('angles')}
          className="bg-surface-lowest rounded-lg p-4 border border-outline-variant/60 hover:border-primary transition-colors flex items-start gap-3 text-left cursor-pointer"
        >
          <FileText className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
          <div className="min-w-0">
            <div className="font-body text-[15px] font-semibold text-on-surface">
              16 Camera Angles Sheet
            </div>
            <p className="font-body text-[12px] text-on-surface-variant mt-0.5">
              Instant visual framing &amp; lens reference sheet.
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onOpenReference('beats')}
          className="bg-surface-lowest rounded-lg p-4 border border-outline-variant/60 hover:border-primary transition-colors flex items-start gap-3 text-left cursor-pointer"
        >
          <BookOpen className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
          <div className="min-w-0">
            <div className="font-body text-[15px] font-semibold text-on-surface">
              15-Beat Story Sheet
            </div>
            <p className="font-body text-[12px] text-on-surface-variant mt-0.5">
              Open-access Save the Cat screenplay breakdown.
            </p>
          </div>
        </button>

        <a
          href="https://medialab.aftrs.edu.au/wp-content/uploads/2021/07/AFTRS16_Filmmaking.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-surface-lowest rounded-lg p-4 border border-outline-variant/60 hover:border-primary transition-colors flex items-start gap-3"
        >
          <BookOpen className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
          <div className="min-w-0">
            <div className="font-body text-[15px] font-semibold text-on-surface">
              AFTRS Craft Handbook
            </div>
            <p className="font-body text-[12px] text-on-surface-variant mt-0.5">
              Free directing, camera &amp; sound field PDF.
            </p>
          </div>
        </a>

        <a
          href="https://www.writersolo.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-surface-lowest rounded-lg p-4 border border-outline-variant/60 hover:border-primary transition-colors flex items-start gap-3"
        >
          <FilePenLine className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
          <div className="min-w-0">
            <div className="font-body text-[15px] font-semibold text-on-surface">
              WriterSolo Screenwriter
            </div>
            <p className="font-body text-[12px] text-on-surface-variant mt-0.5">
              100% free offline/online script formatter.
            </p>
          </div>
        </a>

        <a
          href="https://www.blackmagicdesign.com/products/davinciresolve"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-surface-lowest rounded-lg p-4 border border-outline-variant/60 hover:border-primary transition-colors flex items-start gap-3"
        >
          <Film className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
          <div className="min-w-0">
            <div className="font-body text-[15px] font-semibold text-on-surface">
              DaVinci Resolve Free
            </div>
            <p className="font-body text-[12px] text-on-surface-variant mt-0.5">
              Pro editing, color grading &amp; Fairlight audio.
            </p>
          </div>
        </a>

        <a
          href="https://www.studiobinder.com/blog/what-is-a-call-sheet/"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-surface-lowest rounded-lg p-4 border border-outline-variant/60 hover:border-primary transition-colors flex items-start gap-3"
        >
          <ClipboardCheck className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
          <div className="min-w-0">
            <div className="font-body text-[15px] font-semibold text-on-surface">
              Call Sheet &amp; Prep Guide
            </div>
            <p className="font-body text-[12px] text-on-surface-variant mt-0.5">
              Free shoot-day scheduling &amp; crew template guide.
            </p>
          </div>
        </a>
      </div>

      {/* Stage Filter */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            ['all', 'All Tips'],
            ['pre', 'Pre-Production'],
            ['onset', 'On-Set & Lighting'],
            ['post', 'Editing & Sound'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setStage(id)}
            className={`px-3.5 py-1.5 rounded-md font-body text-[13px] font-semibold cursor-pointer transition-colors whitespace-nowrap ${
              stage === id
                ? 'bg-primary text-on-primary'
                : 'bg-surface-lowest border border-outline-variant text-on-surface hover:bg-surface-container'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Quick Tips Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {list.map((t) => (
          <article
            key={t.id}
            className="bg-surface-lowest rounded-lg p-5 border border-outline-variant/60 flex flex-col justify-between gap-4"
          >
            <div className="flex flex-col gap-2">
              <span className="font-body text-[11px] font-semibold text-on-surface-variant">
                {t.tag}
              </span>
              <h3 className="font-body text-[16px] font-semibold text-on-surface leading-snug">
                {t.title}
              </h3>
              <p className="font-mono text-[12px] text-primary">{t.creator}</p>
              <p className="font-body text-[13px] text-on-surface-variant leading-relaxed">
                {t.tip}
              </p>
            </div>
            <a
              href={t.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-body text-[13px] font-semibold text-primary hover:underline pt-2.5 border-t border-outline-variant/45"
            >
              <span>Open Resource</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
