import { useState, type FormEvent } from 'react';
import { Phone, Send, CheckCircle2 } from 'lucide-react';
import { FILMMAKING_NEEDS, STUDIO_HOTLINE } from '../data/studioData';
import type { LeadItem } from '../types/studio';

interface LeadsSectionProps {
  onAddLead: (lead: Omit<LeadItem, 'id' | 'date' | 'status'>) => void;
}

export function LeadsSection({ onAddLead }: LeadsSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [need, setNeed] = useState('');
  const [note, setNote] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !email.trim() || !need) return;
    onAddLead({
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      need,
      note: note.trim(),
    });
    setName('');
    setPhone('');
    setEmail('');
    setNeed('');
    setNote('');
    setSubmitted(true);
    window.setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section
      id="page-leads"
      className="scroll-mt-24 pt-10 border-t border-outline-variant/60 flex flex-col gap-6"
    >
      <div className="bg-surface-lowest rounded-xl p-6 lg:p-8 border border-outline-variant/60 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 flex flex-col gap-4">
          <span className="self-start font-body text-[12px] font-semibold text-primary">
            Filmmaker Study Intake
          </span>
          <h2 className="font-headline text-[34px] lg:text-[38px] leading-tight text-on-surface font-normal">
            Request your custom study track.
          </h2>
          <p className="font-body text-[14px] text-on-surface-variant leading-relaxed">
            Tell us your filmmaking focus and preferred language (Tamil, English, or Subtitled World Cinema). Your entry syncs straight to the Private Admin Leads Sheet.
          </p>

          <div className="bg-surface-low rounded-lg p-4 border border-outline-variant/60 flex items-center gap-3 mt-1">
            <span className="w-10 h-10 rounded-full bg-primary text-on-primary inline-flex items-center justify-center shrink-0">
              <Phone className="w-[18px] h-[18px]" aria-hidden="true" />
            </span>
            <div className="flex flex-col">
              <span className="font-body text-[12px] font-semibold text-on-surface-variant">
                Direct Studio Hotline
              </span>
              <a
                href={`tel:${STUDIO_HOTLINE}`}
                className="font-mono text-[13px] font-medium text-primary tabular-nums hover:underline"
              >
                {STUDIO_HOTLINE}
              </a>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="lg:col-span-7 flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-body text-[12px] font-semibold text-on-surface">
                Full Name
              </span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Karthik Raja"
                className="rounded-md bg-surface border border-outline-variant px-3.5 py-2.5 font-body text-[14px] text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-body text-[12px] font-semibold text-on-surface">
                Phone Number
              </span>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98400 00000"
                className="rounded-md bg-surface border border-outline-variant px-3.5 py-2.5 font-mono text-[13px] text-on-surface tabular-nums placeholder:text-on-surface-variant/60 focus:border-primary focus:outline-none"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-body text-[12px] font-semibold text-on-surface">
                Email Address
              </span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="filmmaker@studio.in"
                className="rounded-md bg-surface border border-outline-variant px-3.5 py-2.5 font-body text-[14px] text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-body text-[12px] font-semibold text-on-surface">
                Kind of Filmmaking Need
              </span>
              <select
                required
                value={need}
                onChange={(e) => setNeed(e.target.value)}
                className="rounded-md bg-surface border border-outline-variant px-3.5 py-2.5 font-body text-[14px] text-on-surface focus:border-primary focus:outline-none"
              >
                <option value="">Select filmmaking focus...</option>
                {FILMMAKING_NEEDS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="font-body text-[12px] font-semibold text-on-surface">
              Language &amp; Project Notes
            </span>
            <textarea
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Tamil, English, or subtitled world cinema goals..."
              className="rounded-md bg-surface border border-outline-variant px-3.5 py-2.5 font-body text-[14px] text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:outline-none"
            />
          </label>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <span className="font-body text-[12px] text-on-surface-variant">
              Saved locally &amp; synced to Admin Leads Sheet.
            </span>
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-md bg-primary text-on-primary hover:bg-primary-container font-body text-[14px] font-semibold cursor-pointer transition-colors"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>Submit Filmmaker Lead</span>
            </button>
          </div>

          {submitted && (
            <div className="rounded-md bg-success-container text-on-success-container px-4 py-3 flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="font-body text-[13px] font-semibold">
                Request received! Our studio mentor team will reach out shortly.
              </span>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
