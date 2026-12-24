import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { GuideCard } from '../components/GuideCard';
import { useApp } from '../context/AppContext';
import { FIRST_AID_GUIDES } from '../data/guides';
import type { GuideCategory } from '../types';

const CATEGORIES: GuideCategory[] = [
  'All',
  'CPR & Breathing',
  'Wounds & Bleeding',
  'Burns & Lab',
  'Sports & Fractures',
  'Heat & Fainting',
];

export const GuidesPage: React.FC = () => {
  const { bookmarks, toggleBookmark, openGuide } = useApp();
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<GuideCategory>('All');
  const [onlyBookmarks, setOnlyBookmarks] = useState(false);

  const filteredGuides = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FIRST_AID_GUIDES.filter((guide) => {
      if (selectedCategory !== 'All' && guide.category !== selectedCategory) return false;
      if (onlyBookmarks && !bookmarks.includes(guide.id)) return false;
      if (!q) return true;
      return (
        guide.title.toLowerCase().includes(q) ||
        guide.summary.toLowerCase().includes(q) ||
        guide.category.toLowerCase().includes(q)
      );
    });
  }, [query, selectedCategory, onlyBookmarks, bookmarks]);

  return (
    <>
      <div className="search-box">
        <Search size={18} color="var(--md-text-muted)" />
        <input
          type="search"
          placeholder="Search CPR, burns, sprains, fainting..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search first aid guides"
        />
      </div>

      <div className="chips-row" role="tablist" aria-label="Guide categories">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`chip ${selectedCategory === cat ? 'active' : ''}`}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
        <button
          type="button"
          className={`chip ${onlyBookmarks ? 'active' : ''}`}
          onClick={() => setOnlyBookmarks((prev) => !prev)}
        >
          Saved ({bookmarks.length})
        </button>
      </div>

      <div className="guide-list">
        {filteredGuides.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', color: 'var(--md-text-muted)' }}>
            No guides matched your filter. Try clearing the search or category.
          </div>
        ) : (
          filteredGuides.map((guide) => (
            <GuideCard
              key={guide.id}
              guide={guide}
              isBookmarked={bookmarks.includes(guide.id)}
              onToggleBookmark={toggleBookmark}
              onOpen={openGuide}
            />
          ))
        )}
      </div>
    </>
  );
};
