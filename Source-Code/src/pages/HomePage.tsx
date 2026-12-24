import React from 'react';
import { Award, Flame, HeartPulse, ShieldAlert, Sparkles } from 'lucide-react';
import { EmergencyBanner } from '../components/EmergencyBanner';
import { useApp } from '../context/AppContext';
import { FIRST_AID_GUIDES } from '../data/guides';

export const HomePage: React.FC = () => {
  const { setActiveTab, openGuide, quizHistory, kitItems } = useApp();

  const quickGuides = FIRST_AID_GUIDES.slice(0, 6);
  const kitReadyCount = kitItems.filter((item) => item.checked).length;
  const kitPercent = kitItems.length ? Math.round((kitReadyCount / kitItems.length) * 100) : 0;

  const avgQuizScore =
    quizHistory.length > 0
      ? Math.round(
          (quizHistory.reduce((sum, a) => sum + a.score / a.total, 0) / quizHistory.length) * 100
        )
      : 0;

  return (
    <>
      <EmergencyBanner />

      <section className="card" aria-label="Student readiness summary">
        <div className="section-header">
          <h2 className="section-title" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Award size={18} color="var(--md-primary)" /> Your Readiness Score
          </h2>
          <span style={{ fontSize: '0.78rem', color: 'var(--md-text-muted)' }}>
            {quizHistory.length} quizzes taken
          </span>
        </div>
        <div className="stat-row">
          <div className="stat-box">
            <div className="stat-val">{quizHistory.length > 0 ? `${avgQuizScore}%` : '—'}</div>
            <div className="stat-lbl">Quiz Accuracy</div>
          </div>
          <div className="stat-box">
            <div className="stat-val">{kitPercent}%</div>
            <div className="stat-lbl">Kit Packed</div>
          </div>
          <div className="stat-box">
            <div className="stat-val">{FIRST_AID_GUIDES.length}</div>
            <div className="stat-lbl">Offline Guides</div>
          </div>
        </div>
      </section>

      <section className="card callout-info" aria-label="Why first aid matters">
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
          <Sparkles size={20} style={{ flexShrink: 0, marginTop: 2 }} />
          <div>
            <strong style={{ display: 'block', marginBottom: 4 }}>Why First Aid Matters on Campus</strong>
            <span>
              In classrooms, labs, and sports fields, fellow students are almost always the first on
              the scene. Learning basic steps today helps you act calmly in the critical first 3 minutes.
            </span>
          </div>
        </div>
      </section>

      <section>
        <div className="section-header">
          <h2 className="section-title" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <ShieldAlert size={18} color="var(--md-primary)" /> Quick Emergency Actions
          </h2>
          <button type="button" className="link-btn" onClick={() => setActiveTab('guides')}>
            All Guides
          </button>
        </div>

        <div className="quick-grid">
          {quickGuides.map((guide) => (
            <button
              key={guide.id}
              type="button"
              className="quick-tile"
              onClick={() => openGuide(guide.id)}
            >
              <span className={`tile-badge sev-${guide.severity}`}>{guide.severity}</span>
              <strong style={{ fontSize: '0.9rem' }}>{guide.title}</strong>
              <span style={{ fontSize: '0.75rem', color: 'var(--md-text-muted)' }}>
                {guide.category}
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className="card">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
          <HeartPulse size={20} color="var(--md-primary)" />
          <div>
            <strong style={{ display: 'block', fontSize: '0.95rem' }}>
              Test Your First Aid Knowledge
            </strong>
            <span style={{ fontSize: '0.8rem', color: 'var(--md-text-muted)' }}>
              Practice real campus scenarios with instant explanations.
            </span>
          </div>
        </div>
        <button type="button" className="primary-btn" onClick={() => setActiveTab('quiz')}>
          <Flame size={18} /> Start Interactive Quiz
        </button>
      </section>
    </>
  );
};
