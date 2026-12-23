import { useEffect, useState, type FormEvent } from 'react';
import { LayoutGrid, TableProperties, Plus, Trash2, Save } from 'lucide-react';
import { CAMERA_ANGLES, SCENES } from '../data/studioData';
import type { ShotItem, ShotStatus } from '../types/studio';

interface StoryboardSectionProps {
  shots: ShotItem[];
  onSaveShot: (shot: ShotItem) => void;
  onAddShot: () => ShotItem;
  onDeleteShot: (id: string) => void;
  onCycleStatus: (id: string) => void;
}

const STATUS_STYLES: Record<ShotStatus, string> = {
  Planned: 'bg-surface-container text-on-surface-variant',
  Ready: 'bg-warning-container text-on-warning-container',
  Shot: 'bg-success-container text-on-success-container',
};

export function StoryboardSection({
  shots,
  onSaveShot,
  onAddShot,
  onDeleteShot,
  onCycleStatus,
}: StoryboardSectionProps) {
  const [sceneFilter, setSceneFilter] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [selectedId, setSelectedId] = useState<string>(shots[0]?.id ?? '');
  const [draft, setDraft] = useState<ShotItem | null>(shots[0] ?? null);
  const [saveToast, setSaveToast] = useState<boolean>(false);

  const visible =
    sceneFilter === 'all' ? shots : shots.filter((s) => s.scene === sceneFilter);
  const totalSec = visible.reduce((acc, s) => acc + Number(s.duration || 0), 0);

  useEffect(() => {
    const found = shots.find((s) => s.id === selectedId) ?? shots[0] ?? null;
    if (found) {
      setSelectedId(found.id);
      setDraft({ ...found });
    }
  }, [selectedId, shots]);

  const handleSelectShot = (id: string) => {
    setSelectedId(id);
    setSaveToast(false);
  };

  const handleAdd = () => {
    const created = onAddShot();
    setSelectedId(created.id);
    setSaveToast(false);
  };

  const handleDelete = () => {
    if (!selectedId || shots.length <= 1) return;
    const remaining = shots.filter((s) => s.id !== selectedId);
    onDeleteShot(selectedId);
    if (remaining[0]) setSelectedId(remaining[0].id);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!draft) return;
    onSaveShot({
      ...draft,
      num: draft.num.trim() || '01A',
      duration: Math.max(1, Math.min(120, Number(draft.duration) || 4)),
      lens: draft.lens.trim() || '35mm Prime',
      movement: draft.movement.trim() || 'Static Tripod',
      action: draft.action.trim() || 'Describe framing and blocking.',
    });
    setSaveToast(true);
    window.setTimeout(() => setSaveToast(false), 1800);
  };

  return (
    <section
      id="page-storyboard"
      className="scroll-mt-24 pt-10 border-t border-outline-variant/60 flex flex-col gap-6"
    >
      {/* Header & KPI Strip */}
      <div className="bg-surface-lowest rounded-xl border border-outline-variant/60 p-5 lg:p-6 flex flex-col gap-5">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h2 className="font-headline text-[34px] lg:text-[38px] leading-tight text-on-surface font-normal">
              Shot List &amp; Storyboard Editor
            </h2>
            <p className="font-body text-[14px] text-on-surface-variant">
              Dynamic cinema frames with live blocking, lens, status cycling, and Rule of Six editing notes.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <select
              value={sceneFilter}
              onChange={(e) => setSceneFilter(e.target.value)}
              aria-label="Filter by scene"
              className="rounded-md border border-outline-variant bg-surface px-3 py-2 font-body text-[13px] text-on-surface focus:border-primary focus:outline-none"
            >
              <option value="all">All Scenes</option>
              {SCENES.map((sc) => (
                <option key={sc.value} value={sc.value}>
                  {sc.label}
                </option>
              ))}
            </select>

            <div className="inline-flex rounded-md bg-surface-container p-1 border border-outline-variant/60" role="group">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-[12px] font-semibold cursor-pointer transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-surface-lowest text-on-surface shadow-sm'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Frames</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('table')}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-[12px] font-semibold cursor-pointer transition-colors ${
                  viewMode === 'table'
                    ? 'bg-surface-lowest text-on-surface shadow-sm'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                <TableProperties className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Table</span>
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-primary text-on-primary hover:bg-primary-container font-body text-[13px] font-semibold cursor-pointer transition-colors whitespace-nowrap"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>Add Shot</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-outline-variant/45">
          <div>
            <span className="font-body text-[12px] font-semibold text-on-surface-variant">
              Planned Shots
            </span>
            <p className="font-headline text-[30px] text-on-surface tabular-nums font-normal">
              {visible.length}
            </p>
          </div>
          <div>
            <span className="font-body text-[12px] font-semibold text-on-surface-variant">
              Runtime
            </span>
            <p className="font-headline text-[30px] text-primary tabular-nums font-normal">
              {totalSec}s
            </p>
          </div>
          <div>
            <span className="font-body text-[12px] font-semibold text-on-surface-variant">
              Aspect Ratio
            </span>
            <p className="font-headline text-[30px] text-on-surface font-normal">2.39:1 Scope</p>
          </div>
          <div>
            <span className="font-body text-[12px] font-semibold text-on-surface-variant">
              Edit Focus
            </span>
            <p className="font-headline text-[30px] text-success font-normal">Emotion (51%)</p>
          </div>
        </div>
      </div>

      {/* Frames / Table + Sticky Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8">
          {viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {visible.map((shot) => {
                const isSel = shot.id === selectedId;
                return (
                  <article
                    key={shot.id}
                    onClick={() => handleSelectShot(shot.id)}
                    className={`bg-surface-lowest rounded-lg border overflow-hidden flex flex-col cursor-pointer transition-colors ${
                      isSel
                        ? 'border-primary ring-2 ring-primary/20'
                        : 'border-outline-variant/60 hover:border-primary/60'
                    }`}
                  >
                    <div className="aspect-video bg-inverse-surface text-inverse-on-surface p-4 flex flex-col justify-between cinema-grid-bg">
                      <div className="flex items-center justify-between gap-2">
                        <span className="px-2 py-0.5 rounded bg-primary-container text-on-primary-container font-mono text-[12px] tabular-nums">
                          {shot.num}
                        </span>
                        <span className="font-mono text-[12px] text-inverse-primary tabular-nums">
                          {shot.duration}s
                        </span>
                      </div>
                      <div className="my-auto text-center">
                        <span className="font-headline text-[22px] text-inverse-on-surface font-normal">
                          {shot.angle}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-inverse-on-surface/80">
                        <span className="truncate">{shot.lens}</span>
                        <span className="truncate">{shot.movement}</span>
                      </div>
                    </div>

                    <div className="p-4 flex flex-col gap-3 flex-1 justify-between">
                      <p className="font-body text-[14px] text-on-surface leading-relaxed">
                        {shot.action}
                      </p>
                      <div className="flex items-center justify-between gap-2 pt-2 border-t border-outline-variant/40">
                        <span className="font-body text-[12px] text-on-surface-variant">
                          {shot.scene}
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onCycleStatus(shot.id);
                          }}
                          title="Click to cycle status: Planned → Ready → Shot"
                          className={`px-2.5 py-0.5 rounded-md font-body text-[12px] font-semibold cursor-pointer transition-opacity hover:opacity-85 ${
                            STATUS_STYLES[shot.status]
                          }`}
                        >
                          {shot.status}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="bg-surface-lowest rounded-lg border border-outline-variant/60 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-surface-low border-b border-outline-variant/60">
                      <th className="px-4 py-3 font-body text-[12px] font-semibold text-on-surface-variant">Shot</th>
                      <th className="px-4 py-3 font-body text-[12px] font-semibold text-on-surface-variant">Scene</th>
                      <th className="px-4 py-3 font-body text-[12px] font-semibold text-on-surface-variant">Angle &amp; Lens</th>
                      <th className="px-4 py-3 font-body text-[12px] font-semibold text-on-surface-variant">Movement</th>
                      <th className="px-4 py-3 font-body text-[12px] font-semibold text-on-surface-variant">Status</th>
                      <th className="px-4 py-3 font-body text-[12px] font-semibold text-on-surface-variant text-right">Dur</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant/45">
                    {visible.map((shot) => {
                      const isSel = shot.id === selectedId;
                      return (
                        <tr
                          key={shot.id}
                          onClick={() => handleSelectShot(shot.id)}
                          className={`cursor-pointer transition-colors ${
                            isSel ? 'bg-secondary-container/35' : 'hover:bg-surface-low/60'
                          }`}
                        >
                          <td className="px-4 py-3 font-mono text-[12px] text-primary tabular-nums font-medium">
                            {shot.num}
                          </td>
                          <td className="px-4 py-3 font-body text-[13px] text-on-surface whitespace-nowrap">
                            {shot.scene}
                          </td>
                          <td className="px-4 py-3 font-body text-[13px] text-on-surface">
                            {shot.angle} <span className="text-on-surface-variant">({shot.lens})</span>
                          </td>
                          <td className="px-4 py-3 font-body text-[13px] text-on-surface-variant whitespace-nowrap">
                            {shot.movement}
                          </td>
                          <td className="px-4 py-3">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onCycleStatus(shot.id);
                              }}
                              className={`px-2 py-0.5 rounded-md font-body text-[11px] font-semibold cursor-pointer ${
                                STATUS_STYLES[shot.status]
                              }`}
                            >
                              {shot.status}
                            </button>
                          </td>
                          <td className="px-4 py-3 font-mono text-[12px] tabular-nums text-right text-on-surface">
                            {shot.duration}s
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* Live Shot Inspector */}
        {draft && (
          <div className="lg:col-span-4 bg-surface-lowest rounded-xl border border-outline-variant/60 p-5 flex flex-col gap-4 lg:sticky lg:top-20">
            <div className="flex items-center justify-between border-b border-outline-variant/45 pb-3">
              <div>
                <span className="font-body text-[11px] font-semibold text-primary">
                  Live Shot Inspector
                </span>
                <h3 className="font-body text-[18px] font-semibold text-on-surface">
                  Edit Shot {draft.num}
                </h3>
              </div>
              <button
                type="button"
                onClick={handleDelete}
                disabled={shots.length <= 1}
                className="p-2 rounded-md text-error hover:bg-accent-container/60 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed transition-colors"
                title="Delete shot"
                aria-label="Delete selected shot"
              >
                <Trash2 className="w-[18px] h-[18px]" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <div className="grid grid-cols-2 gap-3">
                <label className="flex flex-col gap-1">
                  <span className="font-body text-[12px] font-semibold text-on-surface-variant">
                    Shot #
                  </span>
                  <input
                    type="text"
                    required
                    value={draft.num}
                    onChange={(e) => setDraft({ ...draft, num: e.target.value })}
                    className="rounded-md border border-outline-variant bg-surface px-3 py-2 font-mono text-[13px] text-on-surface focus:border-primary focus:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="font-body text-[12px] font-semibold text-on-surface-variant">
                    Duration (s)
                  </span>
                  <input
                    type="number"
                    min={1}
                    max={120}
                    required
                    value={draft.duration}
                    onChange={(e) =>
                      setDraft({ ...draft, duration: Number(e.target.value) || 1 })
                    }
                    className="rounded-md border border-outline-variant bg-surface px-3 py-2 font-mono text-[13px] text-on-surface tabular-nums focus:border-primary focus:outline-none"
                  />
                </label>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <label className="flex flex-col gap-1">
                  <span className="font-body text-[12px] font-semibold text-on-surface-variant">
                    Scene
                  </span>
                  <select
                    value={draft.scene}
                    onChange={(e) => setDraft({ ...draft, scene: e.target.value })}
                    className="rounded-md border border-outline-variant bg-surface px-3 py-2 font-body text-[13px] text-on-surface focus:border-primary focus:outline-none"
                  >
                    {SCENES.map((sc) => (
                      <option key={sc.value} value={sc.value}>
                        {sc.value}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-body text-[12px] font-semibold text-on-surface-variant">
                    Status
                  </span>
                  <select
                    value={draft.status}
                    onChange={(e) =>
                      setDraft({ ...draft, status: e.target.value as ShotStatus })
                    }
                    className="rounded-md border border-outline-variant bg-surface px-3 py-2 font-body text-[13px] text-on-surface focus:border-primary focus:outline-none"
                  >
                    <option value="Planned">Planned</option>
                    <option value="Ready">Ready</option>
                    <option value="Shot">Shot</option>
                  </select>
                </label>
              </div>

              <label className="flex flex-col gap-1">
                <span className="font-body text-[12px] font-semibold text-on-surface-variant">
                  Camera Angle
                </span>
                <select
                  value={draft.angle}
                  onChange={(e) => setDraft({ ...draft, angle: e.target.value })}
                  className="rounded-md border border-outline-variant bg-surface px-3 py-2 font-body text-[13px] text-on-surface focus:border-primary focus:outline-none"
                >
                  {CAMERA_ANGLES.map((a) => (
                    <option key={a.name} value={a.name}>
                      {a.name}
                    </option>
                  ))}
                </select>
              </label>

              <div className="grid grid-cols-2 gap-3">
                <label className="flex flex-col gap-1">
                  <span className="font-body text-[12px] font-semibold text-on-surface-variant">
                    Lens
                  </span>
                  <input
                    type="text"
                    required
                    value={draft.lens}
                    onChange={(e) => setDraft({ ...draft, lens: e.target.value })}
                    className="rounded-md border border-outline-variant bg-surface px-3 py-2 font-body text-[13px] text-on-surface focus:border-primary focus:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="font-body text-[12px] font-semibold text-on-surface-variant">
                    Movement
                  </span>
                  <input
                    type="text"
                    required
                    value={draft.movement}
                    onChange={(e) => setDraft({ ...draft, movement: e.target.value })}
                    className="rounded-md border border-outline-variant bg-surface px-3 py-2 font-body text-[13px] text-on-surface focus:border-primary focus:outline-none"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1">
                <span className="font-body text-[12px] font-semibold text-on-surface-variant">
                  Action &amp; Blocking
                </span>
                <textarea
                  rows={2}
                  required
                  value={draft.action}
                  onChange={(e) => setDraft({ ...draft, action: e.target.value })}
                  className="rounded-md border border-outline-variant bg-surface px-3 py-2 font-body text-[13px] text-on-surface focus:border-primary focus:outline-none"
                />
              </label>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-primary text-on-primary hover:bg-primary-container font-body text-[13px] font-semibold cursor-pointer transition-colors"
              >
                <Save className="w-4 h-4" aria-hidden="true" />
                <span>Save Shot</span>
              </button>

              {saveToast && (
                <p className="font-body text-[12px] font-semibold text-success text-center">
                  Shot updated in your storyboard.
                </p>
              )}
            </form>
          </div>
        )}
      </div>
    </section>
  );
}
