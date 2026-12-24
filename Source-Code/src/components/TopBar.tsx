import React from 'react';
import { HeartPulse, Moon, Sun, WifiOff } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const TopBar: React.FC = () => {
  const { theme, toggleTheme } = useApp();

  return (
    <header className="top-bar">
      <div className="brand-wrap">
        <div className="brand-logo" aria-hidden="true">
          <HeartPulse size={20} />
        </div>
        <div>
          <h1 className="brand-title">Aidquiz</h1>
          <p className="brand-subtitle">Campus First Aid &amp; Readiness</p>
        </div>
      </div>
      <div className="top-actions">
        <span className="offline-pill" title="Works offline with local storage">
          <WifiOff size={12} /> Offline Ready
        </span>
        <button
          type="button"
          className="icon-btn"
          onClick={toggleTheme}
          aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
        >
          {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
        </button>
      </div>
    </header>
  );
};
