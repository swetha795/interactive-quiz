import { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Home,
  MinusCircle,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { QuizResult } from '../types/quiz';

interface AnswerReviewProps {
  result: QuizResult;
  onBackToResults: () => void;
  onTryAgain: () => void;
  onBackHome: () => void;
}

type ReviewFilter = 'all' | 'correct' | 'incorrect' | 'unanswered';

export function AnswerReview({
  result,
  onBackToResults,
  onTryAgain,
  onBackHome,
}: AnswerReviewProps) {
  const [filter, setFilter] = useState<ReviewFilter>('all');

  const filteredItems = result.reviewItems.filter((item) => {
    if (filter === 'correct') return item.isCorrect;
    if (filter === 'incorrect') return !item.isCorrect && !item.isUnanswered;
    if (filter === 'unanswered') return item.isUnanswered;
    return true;
  });

  const filterTabs: { id: ReviewFilter; label: string; count: number }[] = [
    { id: 'all', label: 'All', count: result.totalQuestions },
    { id: 'correct', label: 'Correct', count: result.correctAnswers },
    { id: 'incorrect', label: 'Incorrect', count: result.incorrectAnswers },
    { id: 'unanswered', label: 'Unanswered', count: result.unansweredQuestions },
  ];

  return (
    <div className="animate-view-enter min-h-[calc(100vh-140px)] bg-gradient-to-b from-[#D1FAE5]/35 via-[#F0FDF4] to-[#F0FDF4] py-8 sm:py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <button
              type="button"
              onClick={onBackToResults}
              className="mb-3 inline-flex items-center gap-1.5 text-sm font-medium text-[#064E3B] hover:text-[#022C22]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Results</span>
            </button>
            <h1 className="text-3xl font-bold tracking-tight text-[#064E3B]">
              Answer Review
            </h1>
            <p className="mt-1.5 text-sm text-[#64748B] tabular-nums">
              {result.categoryName} · {result.score} of {result.totalQuestions} correct ({result.percentage}%)
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onTryAgain}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#064E3B] px-4 py-2 text-sm font-semibold text-white hover:bg-[#022C22]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Try Again</span>
            </button>
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#064E3B]/20 bg-white px-4 py-2 text-sm font-medium text-[#064E3B] hover:bg-[#D1FAE5]/40"
            >
              <Home className="h-4 w-4" aria-hidden="true" />
              <span>Back to Home</span>
            </button>
          </div>
        </div>

        {/* Interactive Filter Segmented Bar */}
        <div
          className="mb-6 flex flex-wrap items-center gap-1.5 rounded-xl bg-white p-1.5 shadow-[0_2px_10px_rgba(6,78,59,0.05)] ring-1 ring-[#064E3B]/10"
          role="tablist"
          aria-label="Filter reviewed answers"
        >
          {filterTabs.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.id)}
                className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors tabular-nums ${
                  active
                    ? 'bg-[#064E3B] text-white'
                    : 'text-[#64748B] hover:bg-[#F0FDF4] hover:text-[#064E3B]'
                }`}
              >
                <span>{tab.label}</span>
                <span className={active ? 'text-[#A7F3D0]' : 'text-[#64748B]/80'}>
                  ({tab.count})
                </span>
              </button>
            );
          })}
        </div>

        {/* Filtered Question List */}
        {filteredItems.length === 0 ? (
          <div className="rounded-2xl bg-white p-10 text-center ring-1 ring-[#064E3B]/10">
            <p className="text-sm font-medium text-[#64748B]">
              No questions match this filter. Switch tabs above to inspect other answers.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredItems.map((item) => {
              const originalIndex = result.reviewItems.findIndex(
                (entry) => entry.question.id === item.question.id
              );

              const statusColor = item.isCorrect
                ? 'text-[#15803D]'
                : item.isUnanswered
                ? 'text-[#64748B]'
                : 'text-[#DC2626]';

              const cardRing = item.isCorrect
                ? 'ring-[#15803D]/25'
                : item.isUnanswered
                ? 'ring-slate-300/70'
                : 'ring-[#DC2626]/25';

              return (
                <article
                  key={item.question.id}
                  className={`rounded-2xl bg-white p-6 shadow-[0_2px_14px_rgba(6,78,59,0.05)] ring-1 ${cardRing}`}
                >
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
                    <span className="text-[#64748B] tabular-nums">
                      Question {originalIndex + 1} of {result.totalQuestions}
                    </span>

                    <span className={`inline-flex items-center gap-1.5 ${statusColor}`}>
                      {item.isCorrect ? (
                        <>
                          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                          <span>Correct</span>
                        </>
                      ) : item.isUnanswered ? (
                        <>
                          <MinusCircle className="h-4 w-4" aria-hidden="true" />
                          <span>Unanswered</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="h-4 w-4" aria-hidden="true" />
                          <span>Incorrect</span>
                        </>
                      )}
                    </span>
                  </div>

                  <h2 className="mb-4 text-lg font-semibold leading-snug text-[#064E3B]">
                    {item.question.question}
                  </h2>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div
                      className={`rounded-xl border p-3.5 ${
                        item.isCorrect
                          ? 'border-[#15803D]/30 bg-[#F0FDF4]'
                          : item.isUnanswered
                          ? 'border-slate-200 bg-slate-50'
                          : 'border-[#DC2626]/30 bg-[#FEF2F2]'
                      }`}
                    >
                      <p className="text-xs font-medium text-[#64748B]">
                        Your answer
                      </p>
                      <p
                        className={`mt-1 text-sm font-semibold ${
                          item.isCorrect
                            ? 'text-[#15803D]'
                            : item.isUnanswered
                            ? 'text-[#64748B]'
                            : 'text-[#DC2626]'
                        }`}
                      >
                        {item.selectedAnswer ?? 'No answer selected'}
                      </p>
                    </div>

                    <div className="rounded-xl border border-[#15803D]/30 bg-[#D1FAE5]/45 p-3.5">
                      <p className="text-xs font-medium text-[#064E3B]/75">
                        Correct answer
                      </p>
                      <p className="mt-1 text-sm font-semibold text-[#15803D]">
                        {item.question.correctAnswer}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 rounded-xl bg-[#F0FDF4] p-4 ring-1 ring-[#064E3B]/8">
                    <p className="text-xs font-semibold text-[#064E3B]">
                      Explanation
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[#1F2937]/85">
                      {item.question.explanation}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Bottom CTA row */}
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={onTryAgain}
            className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#064E3B] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#022C22] sm:w-auto"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Try Again</span>
          </button>
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border border-[#064E3B]/20 bg-white px-6 py-2.5 text-sm font-medium text-[#064E3B] hover:bg-[#D1FAE5]/40 sm:w-auto"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </button>
        </div>
      </div>
    </div>
  );
}
