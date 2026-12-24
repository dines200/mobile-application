import React from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';

interface QuizOptionProps {
  label: string;
  index: number;
  selectedIndex: number | null;
  correctIndex: number;
  onSelect: (index: number) => void;
}

export const QuizOption: React.FC<QuizOptionProps> = ({
  label,
  index,
  selectedIndex,
  correctIndex,
  onSelect,
}) => {
  const answered = selectedIndex !== null;
  const isCorrect = index === correctIndex;
  const isSelected = index === selectedIndex;

  let stateClass = '';
  if (answered) {
    if (isCorrect) stateClass = 'correct';
    else if (isSelected) stateClass = 'wrong';
  }

  return (
    <button
      type="button"
      className={`quiz-option ${stateClass}`}
      disabled={answered}
      onClick={() => onSelect(index)}
    >
      <span>{label}</span>
      {answered && isCorrect && <CheckCircle2 size={18} />}
      {answered && isSelected && !isCorrect && <XCircle size={18} />}
    </button>
  );
};
