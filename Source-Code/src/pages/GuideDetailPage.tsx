import React from 'react';
import { AlertTriangle, ArrowLeft, Bookmark, CheckCircle2, PhoneCall, XOctagon } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { FIRST_AID_GUIDES } from '../data/guides';

export const GuideDetailPage: React.FC = () => {
  const { selectedGuideId, closeGuide, bookmarks, toggleBookmark } = useApp();
  const guide = FIRST_AID_GUIDES.find((g) => g.id === selectedGuideId);

  if (!guide) {
    return (
      <div className="card">
        <p>Guide not found.</p>
        <button type="button" className="secondary-btn" onClick={closeGuide}>
          <ArrowLeft size={16} /> Back to Guides
        </button>
      </div>
    );
  }

  const isBookmarked = bookmarks.includes(guide.id);

  return (
    <>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <button type="button" className="secondary-btn" onClick={closeGuide}>
          <ArrowLeft size={16} /> Back
        </button>
        <button
          type="button"
          className="secondary-btn"
          onClick={() => toggleBookmark(guide.id)}
        >
          <Bookmark size={16} fill={isBookmarked ? 'currentColor' : 'none'} />
          {isBookmarked ? 'Saved' : 'Save Guide'}
        </button>
      </div>

      <article className="card">
        <span className={`tile-badge sev-${guide.severity}`}>{guide.severity}</span>
        <h2 style={{ margin: '10px 0 6px', fontSize: '1.25rem' }}>{guide.title}</h2>
        <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--md-text-muted)' }}>
          {guide.summary}
        </p>
      </article>

      <section className="callout-box callout-info">
        <strong>Why It Matters: </strong>
        {guide.whyItMatters}
      </section>

      <section className="card">
        <h3 className="section-title" style={{ marginBottom: 12 }}>
          Step-by-Step Response
        </h3>
        <ol className="step-list">
          {guide.steps.map((step, idx) => (
            <li key={idx}>{step}</li>
          ))}
        </ol>
      </section>

      <section className="callout-box callout-do">
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700, marginBottom: 6 }}>
          <CheckCircle2 size={16} /> Do This
        </div>
        <ul style={{ margin: 0, paddingLeft: 18 }}>
          {guide.dos.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="callout-box callout-dont">
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700, marginBottom: 6 }}>
          <XOctagon size={16} /> Avoid This
        </div>
        <ul style={{ margin: 0, paddingLeft: 18 }}>
          {guide.donts.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="card" style={{ borderColor: 'var(--md-danger)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--md-danger)', fontWeight: 700, marginBottom: 6 }}>
          <AlertTriangle size={18} /> When to Call Emergency (112 / 911)
        </div>
        <p style={{ margin: '0 0 10px', fontSize: '0.88rem' }}>{guide.callEmergencyWhen}</p>
        <a className="primary-btn" href="tel:112" style={{ textDecoration: 'none' }}>
          <PhoneCall size={16} /> Call Emergency Services
        </a>
      </section>
    </>
  );
};
