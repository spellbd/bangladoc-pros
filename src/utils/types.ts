export interface SpellingError {
  id: string;
  word: string;
  context: string; // A snippet of text around the word
  suggestions: string[];
  rangeAddress: string; // To locate the error in Word
}

export interface StructuralIssue {
  id:string;
  type: 'HEADING' | 'SPACING' | 'ALIGNMENT' | 'LONG_PARAGRAPH' | 'CLARITY';
  description: string;
  details: string;
  rangeAddress: string; // To locate the issue in Word
  fixAction: () => Promise<void>;
}

export interface Correction {
  id?: number;
  originalWord: string;
  correctedWord: string;
  count: number;
}

export interface IgnoredWord {
  id?: number;
  word: string;
}

export type NotificationType = 'success' | 'error' | 'info';

export interface AppNotification {
  message: string;
  type: NotificationType;
}