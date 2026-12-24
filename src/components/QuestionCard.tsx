import { Question } from '../types/quiz';
import { AnswerOption } from './AnswerOption';

interface QuestionCardProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  selectedAnswer: string | null;
  onSelectAnswer: (option: string) => void;
}

const LETTERS = ['A', 'B', 'C', 'D'];

export function QuestionCard({
  question,
  questionNumber,
  totalQuestions,
  selectedAnswer,
  onSelectAnswer,
}: QuestionCardProps) {
  return (
    <div
      key={question.id}
      className="animate-view-enter rounded-2xl bg-white p-6 shadow-[0_6px_28px_rgba(6,78,59,0.06)] ring-1 ring-[#064E3B]/10 sm:p-8 lg:p-10"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-[#64748B] tabular-nums">
        <span>
          Question {questionNumber} of {totalQuestions}
        </span>
        <span>
          {selectedAnswer ? 'Answer selected · Click another to change' : 'Select one answer'}
        </span>
      </div>

      <h2 className="mb-7 text-xl font-semibold leading-snug tracking-tight text-[#064E3B] sm:text-2xl lg:text-[1.65rem]">
        {question.question}
      </h2>

      <div
        className="space-y-3"
        role="group"
        aria-label={`Options for question ${questionNumber}`}
      >
        {question.options.map((option, index) => (
          <AnswerOption
            key={option}
            label={option}
            optionLetter={LETTERS[index] ?? String(index + 1)}
            isSelected={selectedAnswer === option}
            onSelect={() => onSelectAnswer(option)}
          />
        ))}
      </div>
    </div>
  );
}
