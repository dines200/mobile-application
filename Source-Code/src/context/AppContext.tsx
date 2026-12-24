import React, { createContext, useContext, useEffect, useState } from 'react';
import type { EmergencyContact, KitItem, QuizAttempt, TabId, ThemeMode } from '../types';
import { storage } from '../utils/storage';

interface AppContextValue {
  activeTab: TabId;
  setActiveTab: (tab: TabId) => void;
  selectedGuideId: string | null;
  openGuide: (guideId: string) => void;
  closeGuide: () => void;
  theme: ThemeMode;
  toggleTheme: () => void;
  bookmarks: string[];
  toggleBookmark: (guideId: string) => void;
  quizHistory: QuizAttempt[];
  recordQuizAttempt: (category: string, score: number, total: number) => void;
  clearQuizHistory: () => void;
  kitItems: KitItem[];
  toggleKitItem: (id: string) => void;
  addKitItem: (name: string, category: KitItem['category']) => void;
  removeKitItem: (id: string) => void;
  contacts: EmergencyContact[];
  addContact: (name: string, relation: string, phone: string) => void;
  removeContact: (id: string) => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [selectedGuideId, setSelectedGuideId] = useState<string | null>(null);
  const [theme, setTheme] = useState<ThemeMode>(() => storage.getTheme());
  const [bookmarks, setBookmarks] = useState<string[]>(() => storage.getBookmarks());
  const [quizHistory, setQuizHistory] = useState<QuizAttempt[]>(() => storage.getQuizHistory());
  const [kitItems, setKitItems] = useState<KitItem[]>(() => storage.getKitItems());
  const [contacts, setContacts] = useState<EmergencyContact[]>(() => storage.getContacts());

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    storage.setTheme(theme);
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));

  const openGuide = (guideId: string) => {
    setSelectedGuideId(guideId);
    setActiveTab('guides');
  };

  const closeGuide = () => setSelectedGuideId(null);

  const toggleBookmark = (guideId: string) => {
    setBookmarks((prev) => {
      const next = prev.includes(guideId) ? prev.filter((id) => id !== guideId) : [...prev, guideId];
      storage.setBookmarks(next);
      return next;
    });
  };

  const recordQuizAttempt = (category: string, score: number, total: number) => {
    const attempt: QuizAttempt = {
      id: `att-${Date.now()}`,
      category,
      score,
      total,
      dateIso: new Date().toISOString(),
    };
    setQuizHistory((prev) => {
      const next = [attempt, ...prev].slice(0, 20);
      storage.setQuizHistory(next);
      return next;
    });
  };

  const clearQuizHistory = () => {
    setQuizHistory([]);
    storage.setQuizHistory([]);
  };

  const toggleKitItem = (id: string) => {
    setKitItems((prev) => {
      const next = prev.map((item) => (item.id === id ? { ...item, checked: !item.checked } : item));
      storage.setKitItems(next);
      return next;
    });
  };

  const addKitItem = (name: string, category: KitItem['category']) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    const newItem: KitItem = {
      id: `kit-${Date.now()}`,
      name: trimmed,
      category,
      checked: false,
      custom: true,
    };
    setKitItems((prev) => {
      const next = [newItem, ...prev];
      storage.setKitItems(next);
      return next;
    });
  };

  const removeKitItem = (id: string) => {
    setKitItems((prev) => {
      const next = prev.filter((item) => item.id !== id);
      storage.setKitItems(next);
      return next;
    });
  };

  const addContact = (name: string, relation: string, phone: string) => {
    if (!name.trim() || !phone.trim()) return;
    const contact: EmergencyContact = {
      id: `c-${Date.now()}`,
      name: name.trim(),
      relation: relation.trim() || 'Emergency Contact',
      phone: phone.trim(),
    };
    setContacts((prev) => {
      const next = [...prev, contact];
      storage.setContacts(next);
      return next;
    });
  };

  const removeContact = (id: string) => {
    setContacts((prev) => {
      const next = prev.filter((c) => c.id !== id);
      storage.setContacts(next);
      return next;
    });
  };

  return (
    <AppContext.Provider
      value={{
        activeTab,
        setActiveTab,
        selectedGuideId,
        openGuide,
        closeGuide,
        theme,
        toggleTheme,
        bookmarks,
        toggleBookmark,
        quizHistory,
        recordQuizAttempt,
        clearQuizHistory,
        kitItems,
        toggleKitItem,
        addKitItem,
        removeKitItem,
        contacts,
        addContact,
        removeContact,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
