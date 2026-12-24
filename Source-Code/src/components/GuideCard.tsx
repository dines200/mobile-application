import React from 'react';
import { Bookmark, ChevronRight, Clock } from 'lucide-react';
import type { FirstAidGuide } from '../types';

interface GuideCardProps {
  guide: FirstAidGuide;
  isBookmarked: boolean;
  onToggleBookmark: (id: string) => void;
  onOpen: (id: string) => void;
}

export const GuideCard: React.FC<GuideCardProps> = ({
  guide,
  isBookmarked,
  onToggleBookmark,
  onOpen,
}) => {
  return (
    <article className="card guide-card" onClick={() => onOpen(guide.id)}>
      <div className="guide-card-top">
        <span className={`tile-badge sev-${guide.severity}`}>{guide.severity}</span>
        <button
          type="button"
          className="icon-btn"
          aria-label={isBookmarked ? `Remove ${guide.title} bookmark` : `Bookmark ${guide.title}`}
          onClick={(e) => {
            e.stopPropagation();
            onToggleBookmark(guide.id);
          }}
        >
          <Bookmark size={16} fill={isBookmarked ? 'currentColor' : 'none'} />
        </button>
      </div>
      <div>
        <h3 style={{ margin: '0 0 4px', fontSize: '1rem' }}>{guide.title}</h3>
        <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--md-text-muted)' }}>
          {guide.summary}
        </p>
      </div>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontSize: '0.76rem',
          color: 'var(--md-text-muted)',
        }}
      >
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
          <Clock size={13} /> {guide.readTime} · {guide.category}
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 2, color: 'var(--md-primary)', fontWeight: 700 }}>
          Steps <ChevronRight size={14} />
        </span>
      </div>
    </article>
  );
};
