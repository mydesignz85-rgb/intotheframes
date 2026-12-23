export type PageId =
  | 'overview'
  | 'library'
  | 'guides'
  | 'videos'
  | 'tips'
  | 'regional'
  | 'creators'
  | 'storyboard'
  | 'leads'
  | 'admin';

export type ThemeMode = 'light' | 'dark';

export type PrefLanguage = 'Tamil & English' | 'Tamil Only' | 'Subtitled World';

export type ResourceFormat = 'all' | 'youtube' | 'interview' | 'guide' | 'book' | 'pdf';

export interface ResourceItem {
  id: string;
  format: Exclude<ResourceFormat, 'all'>;
  lang: 'Tamil' | 'English' | 'Subtitled';
  craft: string;
  title: string;
  author: string;
  desc: string;
  url: string;
  referenceDoc?: 'angles' | 'beats';
}

export interface VideoItem {
  id: string;
  videoId: string;
  type: 'interview' | 'channel' | 'breakdown';
  lang: 'Tamil' | 'Malayalam' | 'English' | 'Subtitled';
  cat?: 'regional' | 'global';
  duration: string;
  channel: string;
  title: string;
  notes: string;
  chapters: string[];
  url: string;
}

export interface RegionalItem {
  id: string;
  region: 'Kollywood' | 'Mollywood' | 'Pan-India' | 'Hollywood' | 'World';
  lang: string;
  title: string;
  desc: string;
  videoUrl: string;
  interviewUrl: string;
  guideUrl: string;
  referenceDoc?: 'angles' | 'beats';
}

export interface CameraAngleItem {
  name: string;
  short: string;
  lens: string;
  frame: string;
  use: string;
  scale: number;
  tiltDeg?: number;
  offsetY?: number;
}

export interface StoryBeatItem {
  number: number;
  name: string;
  pages: string;
  act: 'Act I' | 'Act II-A' | 'Act II-B' | 'Act III';
  desc: string;
}

export type ShotStatus = 'Planned' | 'Ready' | 'Shot';

export interface ShotItem {
  id: string;
  num: string;
  scene: string;
  angle: string;
  lens: string;
  movement: string;
  duration: number;
  action: string;
  status: ShotStatus;
}

export type LeadStatus = 'New' | 'Contacted' | 'Enrolled';

export interface LeadItem {
  id: string;
  name: string;
  phone: string;
  email: string;
  need: string;
  note: string;
  date: string;
  status: LeadStatus;
}

export interface GuideItem {
  id: string;
  stage: 'Pre-Production' | 'Production' | 'Post-Production' | 'Distribution';
  craft: string;
  title: string;
  desc: string;
  points: string[];
  url: string;
  referenceDoc?: 'angles' | 'beats';
}

export interface TipItem {
  id: string;
  stage: 'pre' | 'onset' | 'post';
  tag: string;
  title: string;
  creator: string;
  tip: string;
  url: string;
}

export interface ChecklistItem {
  id: string;
  label: string;
}

export type ReferenceDocType = 'angles' | 'beats' | null;
