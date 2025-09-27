
export enum Tone {
  Neutral = 'neutral',
  Academic = 'academic',
  Marketing = 'marketing',
}

export enum Mode {
  Conservative = 'conservative',
  Balanced = 'balanced',
  Minimal = 'minimal',
}

export enum Language {
  English = 'English',
  Arabic = 'Arabic',
}

export interface RewriteOptions {
  tone: Tone;
  mode: Mode;
  language: Language;
}

export interface ChangeLogItem {
  from: string;
  to: string;
  reason: string;
}

export interface RewriteResponse {
  accepted: boolean;
  severity: 'none' | 'low' | 'medium' | 'high';
  original_text: string;
  safe_text: string;
  mode_used: Mode;
  change_log: ChangeLogItem[];
  reason_summary: string;
  suggested_disclaimer: string;
  flags: string[];
}
