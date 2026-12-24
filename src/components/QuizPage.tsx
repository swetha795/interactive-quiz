import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  X,
} from 'lucide-react';
import { CategoryInfo, Question } from '../types/quiz';
import { ProgressBar } from './ProgressBar';
import { QuestionCard } from './QuestionCard';
import { Timer } from './Timer';

interface QuizPageProps {
  category: CategoryInfo;
  questions: Question[];
  answers: Record<string, string>;
  currentIndex: number;
  remainingSeconds: number;
  onSelectAnswer: (questionId: string, option: string) => void;
  onChangeIndex: (newIndex: number) => void;
  onSubmitQuiz: () => void;
  onExitQuiz: () => void;
}

export function QuizPage({
  category,
  questions,
  answers,
  currentIndex,
  remainingSeconds,
  onSelectAnswer,
  onChangeIndex,
  onSubmitQuiz,
  onExitQuiz,
}: QuizPageProps) {
  const [showSubmitConfirm, setShowSubmitConfirm] = useState(false);
  const [showExitConfirm, setShowExitConfirm] = useState(false);

  const currentQuestion = questions[currentIndex];
  const totalQuestions = questions.length;
  const answeredCount = questions.filter((q) => Boolean(answers[q.id])).length;
  const unansweredCount = totalQuestions - answeredCount;
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === totalQuestions - 1;

  // Convenient keyboard shortcuts (1-4 or A-D to answer, Left/Right arrows to navigate)
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (showSubmitConfirm || showExitConfirm) {
        if (event.key === 'Escape') {
          setShowSubmitConfirm(false);
          setShowExitConfirm(false);
        }
        return;
      }

      if (
        event.target instanceof HTMLInputElement ||
        event.target instanceof HTMLTextAreaElement
      ) {
        return;
      }

      const key = event.key.toLowerCase();
      const indexMap: Record<string, number> = {
        '1': 0,
        '2': 1,
        '3': 2,
        '4': 3,
        a: 0,
        b: 1,
        c: 2,
        d: 3,
      };

      if (key in indexMap && currentQuestion) {
        const option = currentQuestion.options[indexMap[key]];
        if (option) {
          event.preventDefault();
          onSelectAnswer(currentQuestion.id, option);
        }
      } else if (event.key === 'ArrowRight' && currentIndex < totalQuestions - 1) {
        event.preventDefault();
        onChangeIndex(currentIndex + 1);
      } else if (event.key === 'ArrowLeft' && currentIndex > 0) {
        event.preventDefault();
        onChangeIndex(currentIndex - 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    currentQuestion,
    currentIndex,
    totalQuestions,
    onSelectAnswer,
    onChangeIndex,
    showSubmitConfirm,
    showExitConfirm,
  ]);

  const handleSubmitClick = () => {
    if (unansweredCount > 0) {
      setShowSubmitConfirm(true);
    } else {
      onSubmitQuiz();
    }
  };

  if (!currentQuestion) return null;

  return (
    <div className="animate-view-enter min-h-[calc(100vh-140px)] bg-gradient-to-b from-[#D1FAE5]/35 via-[#F0FDF4] to-[#F0FDF4] py-8 sm:py-10">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Session Header Bar */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setShowExitConfirm(true)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#064E3B]/15 bg-white px-3.5 py-2 text-sm font-medium text-[#064E3B] transition-colors hover:bg-[#D1FAE5]/50"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Exit</span>
            </button>
            <div>
              <p className="text-xs font-medium text-[#64748B]">Active category</p>
              <h1 className="text-lg font-bold leading-tight text-[#064E3B] sm:text-xl">
                {category.name}
              </h1>
            </div>
          </div>

          <Timer
            remainingSeconds={remainingSeconds}
            totalSeconds={category.durationSeconds}
          />
        </div>

        {/* Progress Bar */}
        <div className="mb-6 rounded-2xl bg-white p-4 shadow-[0_2px_12px_rgba(6,78,59,0.04)] ring-1 ring-[#064E3B]/8 sm:px-6">
          <ProgressBar
            currentIndex={currentIndex}
            totalQuestions={totalQuestions}
            answeredCount={answeredCount}
          />
        </div>

        {/* Active Question Card */}
        <QuestionCard
          question={currentQuestion}
          questionNumber={currentIndex + 1}
          totalQuestions={totalQuestions}
          selectedAnswer={answers[currentQuestion.id] ?? null}
          onSelectAnswer={(option) => onSelectAnswer(currentQuestion.id, option)}
        />

        {/* Navigation Controls */}
        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={() => onChangeIndex(currentIndex - 1)}
            disabled={isFirst}
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#064E3B]/20 bg-white px-5 py-2.5 text-sm font-semibold text-[#064E3B] transition-colors hover:bg-[#D1FAE5]/45 disabled:cursor-not-allowed disabled:opacity-45"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Previous</span>
          </button>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            {!isLast ? (
              <>
                <button
                  type="button"
                  onClick={handleSubmitClick}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#064E3B]/20 bg-white px-5 py-2.5 text-sm font-medium text-[#064E3B] transition-colors hover:bg-[#D1FAE5]/45"
                >
                  <span>Finish & Submit</span>
                </button>
                <button
                  type="button"
                  onClick={() => onChangeIndex(currentIndex + 1)}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#064E3B] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:bg-[#022C22] active:scale-[0.98]"
                >
                  <span>Next</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={handleSubmitClick}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#064E3B] px-7 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:bg-[#022C22] active:scale-[0.98]"
              >
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>Submit Quiz</span>
              </button>
            )}
          </div>
        </div>

        {/* Question Jump Navigator */}
        <div className="mt-8 rounded-2xl bg-white p-5 shadow-[0_2px_12px_rgba(6,78,59,0.04)] ring-1 ring-[#064E3B]/8">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748B]">
            <span className="font-semibold text-[#064E3B]">Question overview</span>
            <span>Keys A–D to answer · Arrow keys to navigate</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {questions.map((question, idx) => {
              const isCurrent = idx === currentIndex;
              const isAnswered = Boolean(answers[question.id]);

              return (
                <button
                  key={question.id}
                  type="button"
                  onClick={() => onChangeIndex(idx)}
                  aria-label={`Go to question ${idx + 1}${
                    isAnswered ? ' (answered)' : ' (unanswered)'
                  }`}
                  aria-current={isCurrent ? 'step' : undefined}
                  className={`flex h-10 w-10 items-center justify-center rounded-lg text-xs font-semibold tabular-nums transition-all duration-150 ${
                    isCurrent
                      ? 'bg-[#064E3B] text-white shadow-sm ring-2 ring-[#6EE7B7]'
                      : isAnswered
                      ? 'bg-[#D1FAE5] text-[#064E3B] hover:bg-[#A7F3D0]'
                      : 'bg-[#F0FDF4] text-[#64748B] ring-1 ring-[#064E3B]/15 hover:bg-[#D1FAE5]/60 hover:text-[#064E3B]'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Submit confirmation modal when unanswered questions remain */}
      {showSubmitConfirm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#022C22]/45 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="submit-dialog-title"
        >
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl ring-1 ring-[#064E3B]/10">
            <div className="mb-3 flex items-start justify-between gap-4">
              <h3
                id="submit-dialog-title"
                className="text-xl font-bold text-[#064E3B]"
              >
                Submit quiz early?
              </h3>
              <button
                type="button"
                onClick={() => setShowSubmitConfirm(false)}
                className="rounded-lg p-1 text-[#64748B] hover:bg-[#F0FDF4] hover:text-[#064E3B]"
                aria-label="Close dialog"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="text-sm leading-relaxed text-[#64748B]">
              You still have{' '}
              <strong className="text-[#064E3B] tabular-nums">
                {unansweredCount} unanswered {unansweredCount === 1 ? 'question' : 'questions'}
              </strong>
              . Unanswered items will be counted as zero points. Would you like to keep answering or submit now?
            </p>
            <div className="mt-6 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setShowSubmitConfirm(false)}
                className="min-h-[42px] rounded-xl border border-[#064E3B]/20 bg-white px-4 py-2 text-sm font-medium text-[#064E3B] hover:bg-[#F0FDF4]"
              >
                Keep Answering
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowSubmitConfirm(false);
                  onSubmitQuiz();
                }}
                className="min-h-[42px] rounded-xl bg-[#064E3B] px-5 py-2 text-sm font-semibold text-white hover:bg-[#022C22]"
              >
                Submit Anyway
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Exit confirmation modal */}
      {showExitConfirm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#022C22]/45 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="exit-dialog-title"
        >
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl ring-1 ring-[#064E3B]/10">
            <div className="mb-3 flex items-start justify-between gap-4">
              <h3
                id="exit-dialog-title"
                className="text-xl font-bold text-[#064E3B]"
              >
                Leave current quiz?
              </h3>
              <button
                type="button"
                onClick={() => setShowExitConfirm(false)}
                className="rounded-lg p-1 text-[#64748B] hover:bg-[#F0FDF4] hover:text-[#064E3B]"
                aria-label="Close dialog"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="text-sm leading-relaxed text-[#64748B]">
              Your progress in this session will not be saved, and the timer will stop immediately.
            </p>
            <div className="mt-6 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setShowExitConfirm(false)}
                className="min-h-[42px] rounded-xl border border-[#064E3B]/20 bg-white px-4 py-2 text-sm font-medium text-[#064E3B] hover:bg-[#F0FDF4]"
              >
                Continue Quiz
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowExitConfirm(false);
                  onExitQuiz();
                }}
                className="min-h-[42px] rounded-xl bg-[#DC2626] px-5 py-2 text-sm font-semibold text-white hover:bg-[#B91C1C]"
              >
                Leave Quiz
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
