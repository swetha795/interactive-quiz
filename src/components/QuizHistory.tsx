import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Layers,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { CategoryId, QuizAttempt } from '../types/quiz';
import { formatTimeMMSS } from '../data/questions';

interface QuizHistoryProps {
  history: QuizAttempt[];
  onClearHistory: () => void;
  onRetryCategory: (categoryId: CategoryId) => void;
  onBrowseCategories: () => void;
}

export function QuizHistory({
  history,
  onClearHistory,
  onRetryCategory,
  onBrowseCategories,
}: QuizHistoryProps) {
  const [confirmingClear, setConfirmingClear] = useState(false);

  const handleConfirmClear = () => {
    onClearHistory();
    setConfirmingClear(false);
  };

  const totalAttempts = history.length;
  const averagePercentage =
    totalAttempts > 0
      ? Math.round(
          history.reduce((sum, item) => sum + item.percentage, 0) / totalAttempts
        )
      : 0;
  const highestPercentage =
    totalAttempts > 0
      ? Math.max(...history.map((item) => item.percentage))
      : 0;

  return (
    <section
      id="history"
      className="scroll-mt-20 border-t border-[#064E3B]/8 bg-white py-16 sm:py-20"
      aria-labelledby="history-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-sm font-semibold text-[#15803D]">
              Saved locally
            </p>
            <h2
              id="history-heading"
              className="text-3xl font-bold tracking-tight text-[#064E3B] sm:text-4xl"
            >
              Your Quiz History
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#64748B]">
              Recent attempts and personal bests are saved privately in your browser using LocalStorage.
            </p>
          </div>

          {history.length > 0 && (
            <div className="flex items-center gap-2">
              {!confirmingClear ? (
                <button
                  type="button"
                  onClick={() => setConfirmingClear(true)}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-[#DC2626]/25 bg-white px-4 py-2 text-sm font-medium text-[#DC2626] transition-colors hover:bg-[#DC2626]/5"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                  <span>Clear History</span>
                </button>
              ) : (
                <div className="flex flex-wrap items-center gap-2 rounded-xl border border-[#DC2626]/25 bg-[#FEF2F2] px-3 py-2">
                  <span className="text-xs font-medium text-[#991B1B]">
                    Delete all {history.length} saved attempts?
                  </span>
                  <button
                    type="button"
                    onClick={handleConfirmClear}
                    className="rounded-lg bg-[#DC2626] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#B91C1C]"
                  >
                    Yes, Clear
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmingClear(false)}
                    className="rounded-lg bg-white px-3 py-1.5 text-xs font-medium text-[#1F2937] ring-1 ring-slate-200 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {history.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#064E3B]/20 bg-[#F0FDF4] px-6 py-14 text-center">
            <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D1FAE5] text-[#064E3B]">
              <Layers className="h-6 w-6" aria-hidden="true" />
            </span>
            <h3 className="text-lg font-semibold text-[#064E3B]">
              No quiz attempts yet
            </h3>
            <p className="mt-1.5 max-w-md text-sm text-[#64748B]">
              Complete any quiz to track your scores, accuracy percentage, and best category performance right here.
            </p>
            <button
              type="button"
              onClick={onBrowseCategories}
              className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#064E3B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#022C22]"
            >
              <span>Browse Categories</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Compact summary strip */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl bg-[#F0FDF4] p-5 ring-1 ring-[#064E3B]/8">
                <p className="text-xs font-medium text-[#64748B]">
                  Completed attempts
                </p>
                <p className="mt-1 text-2xl font-bold text-[#064E3B] tabular-nums">
                  {totalAttempts}
                </p>
              </div>
              <div className="rounded-2xl bg-[#F0FDF4] p-5 ring-1 ring-[#064E3B]/8">
                <p className="text-xs font-medium text-[#64748B]">
                  Average score
                </p>
                <p className="mt-1 text-2xl font-bold text-[#064E3B] tabular-nums">
                  {averagePercentage}%
                </p>
              </div>
              <div className="rounded-2xl bg-[#F0FDF4] p-5 ring-1 ring-[#064E3B]/8">
                <p className="text-xs font-medium text-[#64748B]">
                  Best score overall
                </p>
                <p className="mt-1 text-2xl font-bold text-[#15803D] tabular-nums">
                  {highestPercentage}%
                </p>
              </div>
            </div>

            {/* Clean responsive history list */}
            <div className="overflow-hidden rounded-2xl border border-[#064E3B]/10 bg-white">
              <div className="hidden grid-cols-[1.4fr_0.9fr_0.8fr_0.9fr_1fr_auto] items-center gap-4 border-b border-[#064E3B]/10 bg-[#F0FDF4]/80 px-5 py-3 text-xs font-semibold text-[#64748B] md:grid">
                <span>Category</span>
                <span>Score</span>
                <span>Percentage</span>
                <span>Time taken</span>
                <span>Date</span>
                <span className="text-right">Action</span>
              </div>

              <ul className="divide-y divide-[#064E3B]/8">
                {history.slice(0, 10).map((attempt) => {
                  const formattedDate = new Date(attempt.completedAt).toLocaleDateString(
                    undefined,
                    {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    }
                  );

                  const isStrong = attempt.percentage >= 70;
                  const isLow = attempt.percentage < 50;

                  return (
                    <li
                      key={attempt.id}
                      className="grid grid-cols-1 gap-3 px-5 py-4 transition-colors hover:bg-[#F0FDF4]/50 md:grid-cols-[1.4fr_0.9fr_0.8fr_0.9fr_1fr_auto] md:items-center md:gap-4"
                    >
                      <div className="flex flex-col">
                        <span className="text-sm font-semibold text-[#064E3B]">
                          {attempt.categoryName}
                        </span>
                        <span className="text-xs text-[#64748B]">
                          {attempt.autoSubmitted ? 'Auto-submitted on timer' : 'Completed'}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-sm font-medium text-[#1F2937] tabular-nums">
                        <span className="text-xs text-[#64748B] md:hidden">Score:</span>
                        <span>
                          {attempt.score} / {attempt.totalQuestions}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5 text-sm font-semibold tabular-nums">
                        <span className="text-xs font-medium text-[#64748B] md:hidden">
                          Accuracy:
                        </span>
                        {isStrong ? (
                          <CheckCircle2
                            className="h-4 w-4 text-[#15803D]"
                            aria-hidden="true"
                          />
                        ) : null}
                        <span
                          className={
                            isStrong
                              ? 'text-[#15803D]'
                              : isLow
                              ? 'text-[#DC2626]'
                              : 'text-[#064E3B]'
                          }
                        >
                          {attempt.percentage}%
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5 text-sm text-[#64748B] tabular-nums">
                        <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{formatTimeMMSS(attempt.timeTakenSeconds)}</span>
                      </div>

                      <div className="text-sm text-[#64748B] tabular-nums">
                        {formattedDate}
                      </div>

                      <div className="md:text-right">
                        <button
                          type="button"
                          onClick={() => onRetryCategory(attempt.categoryId)}
                          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#064E3B]/15 bg-white px-3 py-1.5 text-xs font-semibold text-[#064E3B] transition-colors hover:border-[#064E3B]/35 hover:bg-[#D1FAE5]/40"
                        >
                          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Retake</span>
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            {history.length > 10 && (
              <p className="text-xs text-[#64748B]">
                Showing your 10 most recent attempts out of {history.length} saved locally.
              </p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
