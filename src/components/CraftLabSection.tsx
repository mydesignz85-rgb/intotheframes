import { useState } from 'react';
import { PlaySquare, Mic, BookOpen, FileText, ArrowRight } from 'lucide-react';
import { CAMERA_ANGLES, STORY_BEATS } from '../data/studioData';
import type { PageId, ReferenceDocType } from '../types/studio';

interface CraftLabSectionProps {
  onNavigate: (page: PageId) => void;
  onOpenReference: (doc: ReferenceDocType) => void;
}

export function CraftLabSection({ onNavigate, onOpenReference }: CraftLabSectionProps) {
  const [angleIdx, setAngleIdx] = useState<number>(0);
  const [beatIdx, setBeatIdx] = useState<number>(0);

  const activeAngle = CAMERA_ANGLES[angleIdx];
  const activeBeat = STORY_BEATS[beatIdx];

  return (
    <section
      id="page-creators"
      className="scroll-mt-24 pt-10 border-t border-outline-variant/60 flex flex-col gap-7"
    >
      <div>
        <h2 className="font-headline text-[34px] lg:text-[38px] leading-tight text-on-surface font-normal">
          Craft &amp; Beats Interactive Lab
        </h2>
        <p className="font-body text-[14px] text-on-surface-variant mt-1">
          Interactive simulators built from Boords 16 Camera Angles and Save the Cat 15 Story Beats.
        </p>
      </div>

      {/* Interactive 16 Camera Angles Explorer */}
      <div className="bg-surface-lowest rounded-xl border border-outline-variant/60 p-5 lg:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-body text-[19px] font-semibold text-on-surface">
              16 Camera Angles Explorer
            </h3>
            <button
              type="button"
              onClick={() => onOpenReference('angles')}
              className="inline-flex items-center gap-1 font-mono text-[12px] text-primary hover:underline cursor-pointer shrink-0"
            >
              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Sheet</span>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-1.5 max-h-[360px] overflow-y-auto pr-1">
            {CAMERA_ANGLES.map((a, i) => {
              const active = i === angleIdx;
              return (
                <button
                  key={a.name}
                  type="button"
                  onClick={() => setAngleIdx(i)}
                  className={`px-3 py-2 rounded-md text-left font-body text-[12px] font-semibold cursor-pointer transition-colors ${
                    active
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-low text-on-surface hover:bg-surface-container'
                  }`}
                >
                  {a.name}
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col">
          <div className="aspect-video w-full h-full rounded-lg bg-inverse-surface text-inverse-on-surface p-6 flex flex-col justify-between relative overflow-hidden cinema-grid-bg border border-outline-variant/30">
            <div className="flex items-center justify-between gap-2 z-10">
              <span className="px-3 py-1 rounded-md bg-primary-container text-on-primary-container font-mono text-[12px] font-medium">
                {activeAngle.name}
              </span>
              <span className="font-mono text-[12px] text-inverse-primary tabular-nums">
                {activeAngle.lens}
              </span>
            </div>

            <div className="my-auto flex items-center justify-center z-10 py-6">
              <div
                className="border-2 border-inverse-primary/80 rounded-md px-6 py-4 text-center transition-transform duration-200 ease-out bg-black/25 backdrop-blur-[1px]"
                style={{
                  transform: `scale(${activeAngle.scale}) translateY(${activeAngle.offsetY ?? 0}px) rotate(${activeAngle.tiltDeg ?? 0}deg)`,
                }}
              >
                <p className="font-mono text-[11px] text-inverse-primary uppercase tracking-wider mb-1">
                  {activeAngle.short} Frame
                </p>
                <p className="font-headline text-[24px] sm:text-[28px] leading-tight text-inverse-on-surface font-normal">
                  {activeAngle.frame}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 z-10 font-body text-[13px] text-inverse-on-surface/85">
              <span>Use: {activeAngle.use}</span>
              <span className="font-mono text-[11px] text-inverse-on-surface/70">16:9 / 2.39:1</span>
            </div>
          </div>
        </div>
      </div>

      {/* Save the Cat — 15 Story Beats Explorer */}
      <div className="bg-surface-lowest rounded-xl border border-outline-variant/60 p-5 lg:p-6 flex flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-body text-[19px] font-semibold text-on-surface">
              Save the Cat — 15 Story Beats
            </h3>
            <p className="font-body text-[13px] text-on-surface-variant mt-0.5">
              Click any beat to inspect its screenplay page target and narrative purpose.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenReference('beats')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-secondary-container text-on-secondary-container font-body text-[13px] font-semibold hover:bg-primary hover:text-on-primary transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>Open Beat Sheet</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Visual 15-beat selector */}
        <div className="flex flex-wrap gap-1.5">
          {STORY_BEATS.map((b, i) => {
            const active = i === beatIdx;
            return (
              <button
                key={b.number}
                type="button"
                onClick={() => setBeatIdx(i)}
                className={`px-3 py-1.5 rounded-md font-body text-[12px] font-semibold cursor-pointer transition-colors whitespace-nowrap tabular-nums ${
                  active
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-low text-on-surface hover:bg-surface-container'
                }`}
              >
                {b.number}. {b.name}
              </button>
            );
          })}
        </div>

        {/* Active Beat Detail */}
        <div className="bg-surface-low rounded-lg p-5 border border-outline-variant/60 flex flex-col gap-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-baseline gap-3">
              <h4 className="font-headline text-[28px] leading-tight text-on-surface font-normal">
                {activeBeat.number}. {activeBeat.name}
              </h4>
              <span className="font-mono text-[12px] text-on-surface-variant">
                {activeBeat.act}
              </span>
            </div>
            <span className="px-2.5 py-1 rounded-md bg-primary text-on-primary font-mono text-[12px] tabular-nums">
              {activeBeat.pages}
            </span>
          </div>
          <p className="font-body text-[15px] text-on-surface-variant leading-relaxed">
            {activeBeat.desc}
          </p>
        </div>
      </div>

      {/* Curated Video Sources, YouTube Interviews & Guides */}
      <div className="bg-surface-lowest rounded-xl border border-outline-variant/60 p-5 lg:p-6 flex flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-body text-[19px] font-semibold text-on-surface">
              Video Sources, YouTube Interviews &amp; Guides
            </h3>
            <p className="font-body text-[13px] text-on-surface-variant mt-0.5">
              Direct craft channels, filmmaker Q&amp;As, and written field manuals for deeper study.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('library')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-secondary-container text-on-secondary-container font-body text-[13px] font-semibold hover:bg-primary hover:text-on-primary transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>Browse Full Library</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-lg bg-surface-low p-4 border border-outline-variant/50 flex flex-col gap-2.5">
            <div className="flex items-center gap-2 text-primary">
              <PlaySquare className="w-4 h-4" aria-hidden="true" />
              <span className="font-body text-[13px] font-semibold">Video Essay Sources</span>
            </div>
            <ul className="flex flex-col gap-2 font-body text-[13px] text-on-surface-variant">
              <li>
                <a href="https://www.youtube.com/@StudioBinder" target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">
                  StudioBinder
                </a>{' '}
                — Shot lists, camera angles &amp; directing breakdowns
              </li>
              <li>
                <a href="https://www.youtube.com/@everyframeapainting" target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">
                  Every Frame a Painting
                </a>{' '}
                — Editing rhythm &amp; visual comedy
              </li>
              <li>
                <a href="https://www.youtube.com/@FilmmakerIQ" target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">
                  Filmmaker IQ
                </a>{' '}
                — Lenses, color science &amp; sound physics
              </li>
            </ul>
          </div>

          <div className="rounded-lg bg-surface-low p-4 border border-outline-variant/50 flex flex-col gap-2.5">
            <div className="flex items-center gap-2 text-primary">
              <Mic className="w-4 h-4" aria-hidden="true" />
              <span className="font-body text-[13px] font-semibold">YouTube Interviews</span>
            </div>
            <ul className="flex flex-col gap-2 font-body text-[13px] text-on-surface-variant">
              <li>
                <a href="https://www.youtube.com/watch?v=pMqimrkzpKg" target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">
                  Vetrimaaran
                </a>{' '}
                — Realism, staging &amp; non-linear Tamil scripts
              </li>
              <li>
                <a href="https://www.youtube.com/watch?v=CZ76u0WHXXI" target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">
                  Roger Deakins
                </a>{' '}
                — Motivated lighting &amp; single-source setups
              </li>
              <li>
                <a href="https://www.youtube.com/watch?v=4ZBE-BbD7T8" target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">
                  Bong Joon-ho
                </a>{' '}
                — Storyboard-first directing &amp; tone shifts
              </li>
            </ul>
          </div>

          <div className="rounded-lg bg-surface-low p-4 border border-outline-variant/50 flex flex-col gap-2.5">
            <div className="flex items-center gap-2 text-primary">
              <BookOpen className="w-4 h-4" aria-hidden="true" />
              <span className="font-body text-[13px] font-semibold">Filmmaking Guides</span>
            </div>
            <ul className="flex flex-col gap-2 font-body text-[13px] text-on-surface-variant">
              <li>
                <a href="https://nofilmschool.com/" target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">
                  No Film School
                </a>{' '}
                — Indie production, gear &amp; festival guides
              </li>
              <li>
                <a href="https://www.studiobinder.com/blog/types-of-camera-shots-angles-in-film/" target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">
                  Camera Shots &amp; Angles Guide
                </a>{' '}
                — 16 essential shots &amp; framing rules
              </li>
              <li>
                <a href="https://www.studiobinder.com/blog/save-the-cat-beat-sheet/" target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">
                  Save the Cat! Guide
                </a>{' '}
                — 15-beat screenplay structure
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
