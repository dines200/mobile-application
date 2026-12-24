import { DEFAULT_CONTACTS, DEFAULT_KIT_ITEMS } from '../data/kitItems';
import type { EmergencyContact, KitItem, QuizAttempt, ThemeMode } from '../types';

const KEYS = {
  THEME: 'aidquiz_theme',
  ONBOARDED: 'aidquiz_onboarded',
  BOOKMARKS: 'aidquiz_bookmarks',
  QUIZ_HISTORY: 'aidquiz_quiz_history',
  KIT_ITEMS: 'aidquiz_kit_checklist',
  CONTACTS: 'aidquiz_contacts',
} as const;

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWrite<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private-mode errors gracefully
  }
}

export const storage = {
  getTheme: (): ThemeMode => safeRead<ThemeMode>(KEYS.THEME, 'light'),
  setTheme: (theme: ThemeMode): void => safeWrite(KEYS.THEME, theme),

  getOnboarded: (): boolean => safeRead<boolean>(KEYS.ONBOARDED, false),
  setOnboarded: (done: boolean): void => safeWrite(KEYS.ONBOARDED, done),

  getBookmarks: (): string[] => safeRead<string[]>(KEYS.BOOKMARKS, ['cpr-aed', 'lab-burns']),
  setBookmarks: (ids: string[]): void => safeWrite(KEYS.BOOKMARKS, ids),

  getQuizHistory: (): QuizAttempt[] => safeRead<QuizAttempt[]>(KEYS.QUIZ_HISTORY, []),
  setQuizHistory: (attempts: QuizAttempt[]): void => safeWrite(KEYS.QUIZ_HISTORY, attempts),

  getKitItems: (): KitItem[] => safeRead<KitItem[]>(KEYS.KIT_ITEMS, DEFAULT_KIT_ITEMS),
  setKitItems: (items: KitItem[]): void => safeWrite(KEYS.KIT_ITEMS, items),

  getContacts: (): EmergencyContact[] => safeRead<EmergencyContact[]>(KEYS.CONTACTS, DEFAULT_CONTACTS),
  setContacts: (contacts: EmergencyContact[]): void => safeWrite(KEYS.CONTACTS, contacts),
};
