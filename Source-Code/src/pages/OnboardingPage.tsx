import React, { useState } from 'react';
import { ArrowRight, Backpack, BookOpen, HelpCircle, ShieldCheck } from 'lucide-react';

interface OnboardingPageProps {
  onFinish: () => void;
}

const SLIDES = [
  {
    icon: <BookOpen size={40} />,
    title: 'Quick First Aid Guidance',
    description:
      'Access organized, step-by-step response actions for CPR, choking, lab burns, bleeding, and sports injuries—100% offline on campus.',
  },
  {
    icon: <HelpCircle size={40} />,
    title: 'Interactive Safety Quizzes',
    description:
      'Practice real school and college emergency scenarios with instant clinical explanations so you know what to do before an emergency happens.',
  },
  {
    icon: <Backpack size={40} />,
    title: 'Preparedness Kit & SOS Contacts',
    description:
      'Track your dorm or backpack first-aid kit and keep campus security, nurse desk, and emergency numbers one tap away.',
  },
];

export const OnboardingPage: React.FC<OnboardingPageProps> = ({ onFinish }) => {
  const [step, setStep] = useState(0);
  const current = SLIDES[step];
  const isLast = step === SLIDES.length - 1;

  return (
    <div className="onboarding-screen">
      <div className="onboarding-header">
        <span className="tile-badge sev-Moderate" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
          <ShieldCheck size={14} /> For School &amp; College Learners
        </span>
        <button type="button" className="link-btn" onClick={onFinish}>
          Skip
        </button>
      </div>

      <div className="onboarding-body">
        <div className="onboarding-icon" aria-hidden="true">
          {current.icon}
        </div>
        <h2 className="onboarding-title">{current.title}</h2>
        <p className="onboarding-desc">{current.description}</p>
      </div>

      <div className="onboarding-footer">
        <div className="onboarding-dots" aria-label={`Step ${step + 1} of ${SLIDES.length}`}>
          {SLIDES.map((_, idx) => (
            <span
              key={idx}
              className={`onboarding-dot ${idx === step ? 'active' : ''}`}
            />
          ))}
        </div>

        <button
          type="button"
          className="primary-btn"
          onClick={() => (isLast ? onFinish() : setStep((prev) => prev + 1))}
        >
          {isLast ? 'Get Started' : 'Next'}
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};
