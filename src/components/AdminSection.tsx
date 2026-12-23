import { useState, type FormEvent } from 'react';
import { Lock, Unlock, Download, ShieldCheck, X } from 'lucide-react';
import { ADMIN_PIN, FILMMAKING_NEEDS } from '../data/studioData';
import type { LeadItem, LeadStatus } from '../types/studio';

interface AdminSectionProps {
  leads: LeadItem[];
  onClose: () => void;
  onUpdateLeadStatus: (id: string, status: LeadStatus) => void;
  onOpenCsv: () => void;
}

const STATUS_STYLE: Record<LeadStatus, string> = {
  New: 'bg-accent-container text-on-accent-container',
  Contacted: 'bg-secondary-container text-on-secondary-container',
  Enrolled: 'bg-success-container text-on-success-container',
};

export function AdminSection({
  leads,
  onClose,
  onUpdateLeadStatus,
  onOpenCsv,
}: AdminSectionProps) {
  const [unlocked, setUnlocked] = useState(false);
  const [pin, setPin] = useState('');
  const [pinError, setPinError] = useState(false);
  const [search, setSearch] = useState('');
  const [needFilter, setNeedFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const handleUnlock = (e: FormEvent) => {
    e.preventDefault();
    if (pin.trim() === ADMIN_PIN) {
      setUnlocked(true);
      setPinError(false);
      setPin('');
    } else {
      setPinError(true);
    }
  };

  const q = search.trim().toLowerCase();
  const filtered = leads.filter(
    (l) =>
      (!q || `${l.name} ${l.phone} ${l.email}`.toLowerCase().includes(q)) &&
      (needFilter === 'all' || l.need === needFilter) &&
      (statusFilter === 'all' || l.status === statusFilter)
  );

  return (
    <section
      id="page-admin"
      className="scroll-mt-24 pt-10 border-t border-outline-variant/60 flex flex-col gap-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="font-body text-[12px] font-semibold text-on-accent-container bg-accent-container px-2.5 py-1 rounded-md">
            Private Admin
          </span>
          <h2 className="font-headline text-[34px] text-on-surface font-normal">
            Filmmaker Leads Sheet
          </h2>
        </div>

        <div className="flex items-center gap-2">
          {unlocked && (
            <>
              <button
                type="button"
                onClick={() => setUnlocked(false)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-outline-variant bg-surface-lowest text-on-surface hover:bg-surface-container font-body text-[13px] font-semibold cursor-pointer"
              >
                <Lock className="w-4 h-4" aria-hidden="true" />
                <span>Lock View</span>
              </button>
              <button
                type="button"
                onClick={onOpenCsv}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-primary text-on-primary hover:bg-primary-container font-body text-[13px] font-semibold cursor-pointer"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Export CSV</span>
              </button>
            </>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Hide admin section"
            className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-outline-variant bg-surface-lowest text-on-surface hover:bg-surface-container cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {!unlocked ? (
        <div className="bg-surface-lowest rounded-xl p-8 border border-outline-variant max-w-md mx-auto w-full flex flex-col items-center text-center gap-4">
          <span className="w-12 h-12 rounded-full bg-accent-container text-on-accent-container inline-flex items-center justify-center">
            <ShieldCheck className="w-6 h-6" aria-hidden="true" />
          </span>
          <h3 className="font-headline text-[28px] text-on-surface font-normal">
            Private Admin Access
          </h3>
          <p className="font-body text-[14px] text-on-surface-variant">
            Enter your 4-digit studio admin PIN to unlock the leads sheet.
          </p>
          <form onSubmit={handleUnlock} className="w-full flex flex-col gap-3">
            <input
              type="password"
              inputMode="numeric"
              maxLength={4}
              value={pin}
              onChange={(e) => {
                setPin(e.target.value);
                setPinError(false);
              }}
              placeholder="Enter 4-digit PIN"
              className="w-full rounded-md bg-surface border border-outline-variant px-4 py-2.5 text-center font-mono text-[15px] tracking-widest text-on-surface focus:border-primary focus:outline-none"
            />
            {pinError && (
              <p className="font-body text-[12px] font-semibold text-error">
                Incorrect PIN. Please try again.
              </p>
            )}
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-md bg-primary text-on-primary hover:bg-primary-container font-body text-[14px] font-semibold cursor-pointer"
            >
              <Unlock className="w-4 h-4" aria-hidden="true" />
              <span>Unlock Leads Sheet</span>
            </button>
          </form>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          <div className="bg-surface-lowest rounded-lg p-4 border border-outline-variant/60 flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between">
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search filmmaker name, phone, or email..."
              className="rounded-md bg-surface border border-outline-variant px-3.5 py-2 font-body text-[13px] text-on-surface focus:border-primary focus:outline-none flex-1"
            />
            <div className="flex flex-wrap items-center gap-2.5">
              <select
                value={needFilter}
                onChange={(e) => setNeedFilter(e.target.value)}
                aria-label="Filter by filmmaking need"
                className="rounded-md bg-surface border border-outline-variant px-3 py-2 font-body text-[13px] text-on-surface"
              >
                <option value="all">All Filmmaking Needs</option>
                {FILMMAKING_NEEDS.map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                aria-label="Filter by lead status"
                className="rounded-md bg-surface border border-outline-variant px-3 py-2 font-body text-[13px] text-on-surface"
              >
                <option value="all">All Statuses</option>
                <option value="New">New</option>
                <option value="Contacted">Contacted</option>
                <option value="Enrolled">Enrolled</option>
              </select>
            </div>
          </div>

          <div className="bg-surface-lowest rounded-lg border border-outline-variant/60 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-surface-low border-b border-outline-variant/60">
                  <tr>
                    <th className="px-4 py-3 font-body text-[12px] font-semibold text-on-surface-variant">
                      Filmmaker Name
                    </th>
                    <th className="px-4 py-3 font-body text-[12px] font-semibold text-on-surface-variant">
                      Phone
                    </th>
                    <th className="px-4 py-3 font-body text-[12px] font-semibold text-on-surface-variant">
                      Email
                    </th>
                    <th className="px-4 py-3 font-body text-[12px] font-semibold text-on-surface-variant">
                      Need
                    </th>
                    <th className="px-4 py-3 font-body text-[12px] font-semibold text-on-surface-variant">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/45">
                  {filtered.map((l) => (
                    <tr key={l.id} className="hover:bg-surface-low/50">
                      <td className="px-4 py-3.5">
                        <div className="font-body text-[14px] font-semibold text-on-surface">
                          {l.name}
                        </div>
                        {l.note && (
                          <div className="font-body text-[12px] text-on-surface-variant">
                            {l.note}
                          </div>
                        )}
                      </td>
                      <td className="px-4 py-3.5 font-mono text-[12px] text-primary tabular-nums whitespace-nowrap">
                        {l.phone}
                      </td>
                      <td className="px-4 py-3.5 font-body text-[13px] text-on-surface">
                        {l.email}
                      </td>
                      <td className="px-4 py-3.5 font-body text-[12px] text-on-surface-variant">
                        {l.need}
                      </td>
                      <td className="px-4 py-3.5">
                        <select
                          value={l.status}
                          onChange={(e) =>
                            onUpdateLeadStatus(l.id, e.target.value as LeadStatus)
                          }
                          aria-label={`Status for ${l.name}`}
                          className={`rounded-md px-2.5 py-1 font-body text-[12px] font-semibold border-0 cursor-pointer ${
                            STATUS_STYLE[l.status]
                          }`}
                        >
                          <option value="New">New</option>
                          <option value="Contacted">Contacted</option>
                          <option value="Enrolled">Enrolled</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {filtered.length === 0 && (
              <p className="text-center py-8 font-body text-[14px] text-on-surface-variant">
                {leads.length === 0
                  ? 'No filmmaker leads submitted yet.'
                  : 'No filmmaker leads match the current filters.'}
              </p>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
