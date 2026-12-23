import { X, ExternalLink } from 'lucide-react';
import { CAMERA_ANGLES, STORY_BEATS } from '../data/studioData';
import type { ReferenceDocType } from '../types/studio';

interface ReferenceModalProps {
  doc: ReferenceDocType;
  onClose: () => void;
}

export function ReferenceModal({ doc, onClose }: ReferenceModalProps) {
  if (!doc) return null;

  const isAngles = doc === 'angles';
  const title = isAngles
    ? '16 Camera Angles — Studio Reference Sheet'
    : 'Save the Cat — 15 Story Beats Sheet';
  const externalUrl = isAngles
    ? 'https://www.studiobinder.com/blog/types-of-camera-shots-angles-in-film/'
    : 'https://www.studiobinder.com/blog/save-the-cat-beat-sheet/';

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-[1px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ref-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-surface-lowest rounded-xl max-w-4xl w-full max-h-[85vh] overflow-hidden border border-outline-variant flex flex-col shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-outline-variant/60 flex items-center justify-between gap-4">
          <div>
            <span className="font-mono text-[11px] text-primary">Open Studio Reference</span>
            <h3 id="ref-modal-title" className="font-headline text-[26px] leading-tight text-on-surface font-normal">
              {title}
            </h3>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-secondary-container text-on-secondary-container font-body text-[12px] font-semibold hover:bg-primary hover:text-on-primary transition-colors"
            >
              <span>Full Guide</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close reference sheet"
              className="w-9 h-9 rounded-md bg-surface-container text-on-surface hover:bg-surface-high inline-flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="p-6 overflow-y-auto">
          {isAngles ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {CAMERA_ANGLES.map((a, idx) => (
                <div
                  key={a.name}
                  className="p-3.5 rounded-lg bg-surface-low border border-outline-variant/50 flex flex-col gap-1.5"
                >
                  <div className="flex items-center justify-between font-mono text-[11px] text-primary tabular-nums">
                    <span>{String(idx + 1).padStart(2, '0')} · {a.short}</span>
                    <span>{a.lens}</span>
                  </div>
                  <div className="font-body text-[14px] font-semibold text-on-surface">
                    {a.name}
                  </div>
                  <div className="font-body text-[12px] text-on-surface-variant">
                    {a.frame} — {a.use}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="divide-y divide-outline-variant/45 border border-outline-variant/50 rounded-lg overflow-hidden">
              {STORY_BEATS.map((b) => (
                <div
                  key={b.number}
                  className="p-4 bg-surface-low/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <span className="font-mono text-[12px] font-semibold text-primary tabular-nums">
                        {String(b.number).padStart(2, '0')}
                      </span>
                      <span className="font-body text-[15px] font-semibold text-on-surface">
                        {b.name}
                      </span>
                      <span className="font-mono text-[11px] text-on-surface-variant">
                        {b.act}
                      </span>
                    </div>
                    <p className="font-body text-[13px] text-on-surface-variant mt-1">
                      {b.desc}
                    </p>
                  </div>
                  <span className="font-mono text-[12px] text-primary tabular-nums shrink-0 sm:text-right">
                    {b.pages}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
