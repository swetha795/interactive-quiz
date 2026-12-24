import {
  Award,
  CheckCircle2,
  Clock,
  Eye,
  Home,
  MinusCircle,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { QuizResult } from '../types/quiz';
import { formatTimeMMSS, getPerformanceFeedback } from '../data/questions';

interface ResultsPageProps {
  result: QuizResult;
  bestScore?: number;
  onReviewAnswers: () => void;
  onTryAgain: () => void;
  onBackHome: () => void;
}

export function ResultsPage({
  result,
  bestScore,
  onReviewAnswers,
  onTryAgain,
  onBackHome,
}: ResultsPageProps) {
  const feedback = getPerformanceFeedback(result.percentage);
  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const strokeOffset =
    circumference - (Math.max(0, Math.min(100, result.percentage)) / 100) * circumference;

  const isPersonalBest =
    bestScore !== undefined && result.percentage >= bestScore && result.percentage > 0;

  return (
    <div className="animate-view-enter min-h-[calc(100vh-140px)] bg-gradient-to-b from-[#D1FAE5]/45 via-[#F0FDF4] to-[#F0FDF4] py-10 sm:py-14">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Main Summary Card */}
        <div className="overflow-hidden rounded-3xl bg-white p-6 shadow-[0_12px_40px_rgba(6,78,59,0.08)] ring-1 ring-[#064E3B]/10 sm:p-10">
          <div className="flex flex-col items-center text-center">
            <p className="text-sm font-semibold text-[#15803D]">
              {result.categoryName}
              {result.autoSubmitted ? ' · Time expired (auto-submitted)' : ''}
            </p>

            <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#064E3B] sm:text-4xl">
              Quiz Completed!
            </h1>

            {/* Circular Score Visualization */}
            <div className="animate-subtle-ring relative mt-8 flex h-40 w-40 items-center justify-center">
              <svg
                className="h-40 w-40 -rotate-90"
                viewBox="0 0 140 140"
                aria-hidden="true"
              >
                <circle
                  cx="70"
                  cy="70"
                  r={radius}
                  fill="none"
                  stroke="#D1FAE5"
                  strokeWidth="12"
                />
                <circle
                  cx="70"
                  cy="70"
                  r={radius}
                  fill="none"
                  stroke={result.percentage < 50 ? '#DC2626' : '#064E3B'}
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeOffset}
                  style={{ transition: 'stroke-dashoffset 600ms cubic-bezier(0.16, 1, 0.3, 1)' }}
                />
              </svg>

              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-bold tracking-tight text-[#064E3B] tabular-nums">
                  {result.percentage}%
                </span>
                <span className="text-xs font-medium text-[#64748B] tabular-nums">
                  {result.score} / {result.totalQuestions}
                </span>
              </div>
            </div>

            {/* Performance Feedback */}
            <div className="mt-6 max-w-xl">
              <div className="inline-flex items-center gap-2 text-lg font-bold text-[#064E3B]">
                <Award
                  className={`h-5 w-5 ${
                    feedback.tone === 'practice' ? 'text-amber-600' : 'text-[#15803D]'
                  }`}
                  aria-hidden="true"
                />
                <span>{feedback.label}</span>
              </div>

              <p className="mt-2 text-sm leading-relaxed text-[#64748B] sm:text-base">
                {feedback.message}
              </p>

              {isPersonalBest && (
                <p className="mt-3 text-xs font-semibold text-[#15803D]">
                  Matches or sets your personal best in {result.categoryName} ({bestScore}%).
                </p>
              )}
            </div>

            {/* Breakdown Cards */}
            <div className="mt-8 grid w-full grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
              <div className="rounded-2xl bg-[#F0FDF4] p-4 ring-1 ring-[#064E3B]/10">
                <p className="text-xs font-medium text-[#64748B]">Total Questions</p>
                <p className="mt-1.5 text-2xl font-bold text-[#064E3B] tabular-nums">
                  {result.totalQuestions}
                </p>
              </div>

              <div className="rounded-2xl bg-[#F0FDF4] p-4 ring-1 ring-[#15803D]/20">
                <div className="flex items-center justify-center gap-1.5 text-xs font-medium text-[#15803D]">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Correct</span>
                </div>
                <p className="mt-1.5 text-2xl font-bold text-[#15803D] tabular-nums">
                  {result.correctAnswers}
                </p>
              </div>

              <div className="rounded-2xl bg-[#FEF2F2] p-4 ring-1 ring-[#DC2626]/20">
                <div className="flex items-center justify-center gap-1.5 text-xs font-medium text-[#DC2626]">
                  <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Incorrect</span>
                </div>
                <p className="mt-1.5 text-2xl font-bold text-[#DC2626] tabular-nums">
                  {result.incorrectAnswers}
                </p>
              </div>

              <div className="rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200">
                <div className="flex items-center justify-center gap-1.5 text-xs font-medium text-[#64748B]">
                  <MinusCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Unanswered</span>
                </div>
                <p className="mt-1.5 text-2xl font-bold text-[#1F2937] tabular-nums">
                  {result.unansweredQuestions}
                </p>
              </div>
            </div>

            {/* Quiet time metadata */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3 text-xs font-medium text-[#64748B] tabular-nums">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                Time taken: {formatTimeMMSS(result.timeTakenSeconds)}
              </span>
              <span aria-hidden="true">·</span>
              <span>Final score: {result.score} points</span>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center sm:justify-center">
              <button
                type="button"
                onClick={onReviewAnswers}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#064E3B] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:bg-[#022C22] active:scale-[0.98]"
              >
                <Eye className="h-4 w-4" aria-hidden="true" />
                <span>Review Answers</span>
              </button>

              <button
                type="button"
                onClick={onTryAgain}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#064E3B]/25 bg-[#D1FAE5]/45 px-6 py-3 text-sm font-semibold text-[#064E3B] transition-colors hover:bg-[#D1FAE5]"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Try Again</span>
              </button>

              <button
                type="button"
                onClick={onBackHome}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#064E3B]/15 bg-white px-6 py-3 text-sm font-medium text-[#1F2937] transition-colors hover:bg-[#F0FDF4] hover:text-[#064E3B]"
              >
                <Home className="h-4 w-4" aria-hidden="true" />
                <span>Back to Home</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
