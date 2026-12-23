import { DEFAULT_SHOTS } from '../data/studioData';
import type { LeadItem, PrefLanguage, ShotItem, ThemeMode } from '../types/studio';

const KEYS = {
  theme: 'itf_theme',
  prefLang: 'itf_pref_lang',
  studiedIds: 'itf_studied_ids',
  shootChecklist: 'itf_shoot_checklist',
  interviewNotes: 'itf_interview_notes',
  shots: 'into_the_frames_shotlist_v2',
  leads: 'into_the_frames_leads',
};

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadTheme(): ThemeMode {
  try {
    const val = localStorage.getItem(KEYS.theme);
    return val === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export function saveTheme(mode: ThemeMode): void {
  try {
    localStorage.setItem(KEYS.theme, mode);
  } catch {
    // Ignore storage quota errors
  }
}

export function loadPrefLang(): PrefLanguage {
  try {
    const val = localStorage.getItem(KEYS.prefLang);
    if (val === 'Tamil Only' || val === 'Subtitled World' || val === 'Tamil & English') {
      return val;
    }
    return 'Tamil & English';
  } catch {
    return 'Tamil & English';
  }
}

export function savePrefLang(lang: PrefLanguage): void {
  try {
    localStorage.setItem(KEYS.prefLang, lang);
  } catch {
    // Ignore
  }
}

export function loadStudiedIds(): string[] {
  const parsed = readJson<unknown>(KEYS.studiedIds, []);
  return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
}

export function saveStudiedIds(ids: string[]): void {
  writeJson(KEYS.studiedIds, ids);
}

export function loadChecklistIds(): string[] {
  const parsed = readJson<unknown>(KEYS.shootChecklist, []);
  return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
}

export function saveChecklistIds(ids: string[]): void {
  writeJson(KEYS.shootChecklist, ids);
}

export function loadInterviewNotes(): Record<string, string> {
  const parsed = readJson<unknown>(KEYS.interviewNotes, {});
  return parsed && typeof parsed === 'object' && !Array.isArray(parsed)
    ? (parsed as Record<string, string>)
    : {};
}

export function saveInterviewNotes(map: Record<string, string>): void {
  writeJson(KEYS.interviewNotes, map);
}

export function loadShots(): ShotItem[] {
  const parsed = readJson<unknown>(KEYS.shots, null);
  if (Array.isArray(parsed) && parsed.length > 0) {
    return parsed.map((s) => ({
      ...(s as ShotItem),
      status: (s as ShotItem).status || 'Planned',
    }));
  }
  return DEFAULT_SHOTS;
}

export function saveShots(shots: ShotItem[]): void {
  writeJson(KEYS.shots, shots);
}

export function loadLeads(): LeadItem[] {
  const parsed = readJson<unknown>(KEYS.leads, []);
  return Array.isArray(parsed) ? (parsed as LeadItem[]) : [];
}

export function saveLeads(leads: LeadItem[]): void {
  writeJson(KEYS.leads, leads);
}
