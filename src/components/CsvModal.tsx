import { useState } from 'react';
import { X, Copy, Check, Download } from 'lucide-react';
import type { LeadItem } from '../types/studio';

interface CsvModalProps {
  open: boolean;
  leads: LeadItem[];
  onClose: () => void;
}

export function CsvModal({ open, leads, onClose }: CsvModalProps) {
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const rows: string[][] = [
    ['ID', 'Name', 'Phone', 'Email', 'Filmmaking Need', 'Notes', 'Date', 'Status'],
    ...leads.map((l) => [l.id, l.name, l.phone, l.email, l.need, l.note, l.date, l.status]),
  ];

  const csvText = rows
    .map((r) => r.map((c) => `"${String(c ?? '').replace(/"/g, '""')}"`).join(','))
    .join('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(csvText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard fallback ignored safely
    }
  };

  const handleDownload = () => {
    const blob = new Blob([csvText], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'into-the-frames-leads.csv';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-[1px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="csv-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-surface-lowest rounded-xl max-w-2xl w-full p-6 border border-outline-variant flex flex-col gap-4 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4">
          <h3 id="csv-modal-title" className="font-headline text-[28px] text-on-surface font-normal">
            Leads Sheet CSV Export
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="w-9 h-9 rounded-md bg-surface-container text-on-surface hover:bg-surface-high inline-flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <textarea
          rows={8}
          readOnly
          value={csvText}
          className="w-full rounded-md bg-surface-low border border-outline-variant p-3 font-mono text-[12px] text-on-surface focus:outline-none"
        />

        <div className="flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-outline-variant bg-surface text-on-surface hover:bg-surface-container font-body text-[13px] font-semibold cursor-pointer"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Download .csv</span>
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-primary text-on-primary hover:bg-primary-container font-body text-[13px] font-semibold cursor-pointer"
          >
            {copied ? (
              <Check className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Copy className="w-4 h-4" aria-hidden="true" />
            )}
            <span>{copied ? 'Copied!' : 'Copy CSV'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
