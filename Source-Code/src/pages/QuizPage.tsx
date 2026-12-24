import React, { useMemo, useState } from 'react';
import { Award, CheckCircle, Play, RotateCcw, Trash2 } from 'lucide-react';
import { QuizOption } from '../components/QuizOption';
import { useApp } from '../context/AppContext';
import { QUIZ_QUESTIONS } from '../data/quizzes';
import type { GuideCategory, QuizQuestion } from '../types';

const QUIZ_CATEGORIES: GuideCategory[] = [
  'All',
  'CPR & Breathing',
  'Wounds & Bleeding',
  'Burns & Lab',
  'Sports & Fractures',
  'Heat & Fainting',
];

type QuizStage = 'lobby' | 'active' | 'results';

export const QuizPage: React.FC = () => {
  const { quizHistory, recordQuizAttempt, clearQuizHistory } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<GuideCategory>('All');
  const [stage, setStage] = useState<QuizStage>('lobby');
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState<{ question: QuizQuestion; selectedIndex: number }[]>([]);

  const availableQuestions = useMemo(() => {
    if (selectedCategory === 'All') return QUIZ_QUESTIONS;
    return QUIZ_QUESTIONS.filter((q) => q.category === selectedCategory);
  }, [selectedCategory]);

  const startQuiz = () => {
    const pool = [...availableQuestions].slice(0, 6);
    setQuestions(pool);
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setAnswers([]);
    setStage('active');
  };

  const handleSelectOption = (optionIndex: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(optionIndex);
    const currentQ = questions[currentIndex];
    setAnswers((prev) => [...prev, { question: currentQ, selectedIndex: optionIndex }]);
    if (optionIndex === currentQ.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    const isLast = currentIndex + 1 >= questions.length;
    if (isLast) {
      recordQuizAttempt(selectedCategory, score, questions.length);
      setStage('results');
    } else {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
    }
  };

  if (stage === 'active' && questions[currentIndex]) {
    const current = questions[currentIndex];
    const progressPercent = ((currentIndex + 1) / questions.length) * 100;

    return (
      <>
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: 8 }}>
            <span>
              Question {currentIndex + 1} of {questions.length}
            </span>
            <span style={{ fontWeight: 700, color: 'var(--md-primary)' }}>
              {current.category} · {current.difficulty}
            </span>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${progressPercent}%` }} />
          </div>
        </div>

        <div className="card">
          <h2 style={{ margin: '0 0 14px', fontSize: '1.05rem', lineHeight: 1.4 }}>
            {current.question}
          </h2>
          <div className="quiz-options">
            {current.options.map((opt, idx) => (
              <QuizOption
                key={idx}
                label={opt}
                index={idx}
                selectedIndex={selectedOption}
                correctIndex={current.correctIndex}
                onSelect={handleSelectOption}
              />
            ))}
          </div>
        </div>

        {selectedOption !== null && (
          <div className="card">
            <div
              className={`callout-box ${selectedOption === current.correctIndex ? 'callout-do' : 'callout-dont'}`}
              style={{ marginBottom: 10, fontWeight: 700 }}
            >
              {selectedOption === current.correctIndex
                ? 'Correct! Great emergency decision.'
                : `Incorrect — Correct answer: "${current.options[current.correctIndex]}"`}
            </div>
            <div className="callout-box callout-info" style={{ marginBottom: 12 }}>
              <strong>Explanation: </strong>
              {current.explanation}
            </div>
            <button type="button" className="primary-btn" onClick={handleNext}>
              {currentIndex + 1 >= questions.length ? 'Finish & View Score' : 'Next Question'}
            </button>
          </div>
        )}
      </>
    );
  }

  if (stage === 'results') {
    const percent = questions.length ? Math.round((score / questions.length) * 100) : 0;
    const badgeText =
      percent >= 80
        ? 'Campus First Aid Ready!'
        : percent >= 50
          ? 'Good Progress — Review & Retry!'
          : 'Keep Practicing — Safety First!';

    return (
      <div className="card" style={{ textAlign: 'center' }}>
        <Award size={44} color="var(--md-primary)" style={{ marginBottom: 8 }} />
        <h2 style={{ margin: '0 0 4px' }}>{badgeText}</h2>
        <p style={{ margin: '0 0 16px', color: 'var(--md-text-muted)', fontSize: '0.9rem' }}>
          Category: {selectedCategory}
        </p>

        <div className="stat-row" style={{ marginBottom: 16 }}>
          <div className="stat-box">
            <div className="stat-val">
              {score}/{questions.length}
            </div>
            <div className="stat-lbl">Correct</div>
          </div>
          <div className="stat-box">
            <div className="stat-val">{percent}%</div>
            <div className="stat-lbl">Accuracy</div>
          </div>
          <div className="stat-box">
            <div className="stat-val">{quizHistory.length}</div>
            <div className="stat-lbl">Total Runs</div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 10, marginBottom: 16 }}>
          <button type="button" className="secondary-btn" style={{ flex: 1 }} onClick={() => setStage('lobby')}>
            Change Topic
          </button>
          <button type="button" className="primary-btn" style={{ flex: 1 }} onClick={startQuiz}>
            <RotateCcw size={16} /> Retry
          </button>
        </div>

        <div style={{ textAlign: 'left' }}>
          <h3 className="section-title" style={{ marginBottom: 8 }}>Answer Review</h3>
          {answers.map(({ question, selectedIndex }, idx) => {
            const isRight = selectedIndex === question.correctIndex;
            return (
              <div key={question.id} className="checklist-item" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 4 }}>
                <strong style={{ fontSize: '0.85rem' }}>
                  {idx + 1}. {question.question}
                </strong>
                <span style={{ fontSize: '0.78rem', color: isRight ? 'var(--md-success)' : 'var(--md-danger)', fontWeight: 700 }}>
                  {isRight ? 'Correct: ' : 'Your answer: '}
                  {question.options[selectedIndex]}
                </span>
                {!isRight && (
                  <span style={{ fontSize: '0.78rem', color: 'var(--md-success)', fontWeight: 600 }}>
                    Correct answer: {question.options[question.correctIndex]}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <>
      <section className="card">
        <h2 style={{ margin: '0 0 6px', fontSize: '1.1rem' }}>First Aid Safety Quiz</h2>
        <p style={{ margin: '0 0 14px', fontSize: '0.86rem', color: 'var(--md-text-muted)' }}>
          Choose a campus safety topic to test your response decisions and learn why each step matters.
        </p>

        <div className="chips-row" style={{ marginBottom: 14 }}>
          {QUIZ_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`chip ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <button type="button" className="primary-btn" onClick={startQuiz}>
          <Play size={16} /> Start {Math.min(6, availableQuestions.length)}-Question Quiz
        </button>
      </section>

      <section className="card">
        <div className="section-header">
          <h3 className="section-title" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <CheckCircle size={17} color="var(--md-success)" /> Recent Quiz Scores
          </h3>
          {quizHistory.length > 0 && (
            <button type="button" className="link-btn" onClick={clearQuizHistory}>
              <Trash2 size={14} /> Clear
            </button>
          )}
        </div>

        {quizHistory.length === 0 ? (
          <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--md-text-muted)' }}>
            No quiz attempts yet. Complete your first quiz above to track your progress!
          </p>
        ) : (
          <div>
            {quizHistory.slice(0, 5).map((att) => (
              <div key={att.id} className="checklist-item">
                <div>
                  <strong style={{ fontSize: '0.88rem' }}>{att.category}</strong>
                  <div style={{ fontSize: '0.75rem', color: 'var(--md-text-muted)' }}>
                    {new Date(att.dateIso).toLocaleDateString()}
                  </div>
                </div>
                <span className="tile-badge sev-Moderate">
                  {att.score}/{att.total} ({Math.round((att.score / att.total) * 100)}%)
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
};
