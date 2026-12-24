import React from 'react';
import { BookOpen, ClipboardCheck, HelpCircle, Home } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { TabId } from '../types';

const NAV_ITEMS: { id: TabId; label: string; icon: React.ReactNode }[] = [
  { id: 'home', label: 'Home', icon: <Home size={20} /> },
  { id: 'guides', label: 'Guides', icon: <BookOpen size={20} /> },
  { id: 'quiz', label: 'Quiz', icon: <HelpCircle size={20} /> },
  { id: 'preparedness', label: 'Kit & SOS', icon: <ClipboardCheck size={20} /> },
];

export const BottomNav: React.FC = () => {
  const { activeTab, setActiveTab, closeGuide } = useApp();

  const handleSelect = (id: TabId) => {
    closeGuide();
    setActiveTab(id);
  };

  return (
    <nav className="bottom-nav" aria-label="Primary navigation">
      {NAV_ITEMS.map((item) => (
        <button
          key={item.id}
          type="button"
          className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
          onClick={() => handleSelect(item.id)}
          aria-current={activeTab === item.id ? 'page' : undefined}
        >
          {item.icon}
          <span>{item.label}</span>
        </button>
      ))}
    </nav>
  );
};
