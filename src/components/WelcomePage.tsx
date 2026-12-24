import { useState } from 'react';
import {
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  Timer,
  Trophy,
} from 'lucide-react';
import { CategoryId, CategoryInfo, QuizAttempt } from '../types/quiz';
import { TOTAL_QUESTIONS_COUNT } from '../data/questions';
import { CategorySection } from './CategorySection';
import { QuizHistory } from './QuizHistory';
import heroQuizImage from '../assets/images/hero_quiz_editorial_1797771827194.jpg';

interface WelcomePageProps {
  categories: CategoryInfo[];
  history: QuizAttempt[];
  bestScores: Partial<Record<CategoryId, number>>;
  onStartQuiz: (categoryId: CategoryId) => void;
  onStartFeaturedQuiz: () => void;
  onClearHistory: () => void;
  onBrowseCategories: () => void;
}

const HERO_IMAGE_URL = heroQuizImage;

export function WelcomePage({
  categories,
  history,
  bestScores,
  onStartQuiz,
  onStartFeaturedQuiz,
  onClearHistory,
  onBrowseCategories,
}: WelcomePageProps) {
  const [heroImageError, setHeroImageError] = useState(false);

  return (
    <div className="animate-view-enter">
      {/* Hero Split Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#D1FAE5]/45 via-[#F0FDF4] to-[#F0FDF4] pt-10 pb-14 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy Column */}
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="mb-3 text-sm font-semibold text-[#15803D]">
                Interactive learning platform
              </p>

              <h1 className="text-4xl font-bold leading-[1.08] tracking-tight text-[#064E3B] sm:text-5xl lg:text-[3.5rem]">
                Challenge Your Knowledge
              </h1>

              <p className="mt-4 text-lg font-medium text-[#064E3B]/80 sm:text-xl">
                Learn, Explore and Test Your Skills.
              </p>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#64748B]">
                QuizNova brings together thoughtfully crafted multiple-choice quizzes across General Knowledge, Technology, Science, and Programming. Practice under a gentle countdown timer, review every explanation, and watch your personal bests grow.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onStartFeaturedQuiz}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#064E3B] px-7 py-3 text-base font-semibold text-white shadow-[0_6px_20px_rgba(6,78,59,0.2)] transition-all duration-150 hover:bg-[#022C22] active:scale-[0.98]"
                >
                  <span>Start Quiz</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={onBrowseCategories}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-[#064E3B]/20 bg-white px-6 py-3 text-base font-medium text-[#064E3B] transition-colors duration-150 hover:border-[#064E3B]/40 hover:bg-[#D1FAE5]/35"
                >
                  Explore Categories
                </button>
              </div>
            </div>

            {/* Right Visual Column */}
            <div className="flex lg:col-span-6">
              <div className="relative w-full overflow-hidden rounded-3xl bg-gradient-to-br from-[#D1FAE5] to-[#A7F3D0]/60 shadow-[0_20px_50px_rgba(6,78,59,0.12)] ring-1 ring-[#064E3B]/10 lg:min-h-[380px]">
                {!heroImageError ? (
                  <img
                    src={HERO_IMAGE_URL}
                    alt="Open ivory notebook, deep emerald hardcover book, brass pen, and soft mint glass prisms on a sunlit stone desk"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImageError(true)}
                    className="h-full w-full object-cover aspect-[4/3] lg:aspect-auto"
                  />
                ) : (
                  <div className="flex h-full min-h-[300px] w-full flex-col items-center justify-center gap-3 p-8 text-center text-[#064E3B]">
                    <BookOpenCheck className="h-14 w-14" strokeWidth={1.5} />
                    <p className="text-lg font-semibold">QuizNova Learning Studio</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Full-width Statistics Strip below Hero Split */}
          <div className="mt-12 grid grid-cols-2 gap-4 rounded-2xl bg-white p-6 shadow-[0_4px_24px_rgba(6,78,59,0.06)] ring-1 ring-[#064E3B]/8 sm:grid-cols-4 sm:gap-6 sm:p-7">
            <div className="flex flex-col gap-1">
              <span className="text-2xl font-bold text-[#064E3B] tabular-nums sm:text-3xl">
                {TOTAL_QUESTIONS_COUNT}
              </span>
              <span className="text-sm text-[#64748B]">Curated questions</span>
            </div>

            <div className="flex flex-col gap-1">
              <span className="text-2xl font-bold text-[#064E3B] tabular-nums sm:text-3xl">
                {categories.length}
              </span>
              <span className="text-sm text-[#64748B]">Quiz categories</span>
            </div>

            <div className="flex flex-col gap-1">
              <span className="text-2xl font-bold text-[#064E3B] tabular-nums sm:text-3xl">
                5 min
              </span>
              <span className="text-sm text-[#64748B]">Timed challenge</span>
            </div>

            <div className="flex flex-col gap-1">
              <span className="text-2xl font-bold text-[#064E3B] tabular-nums sm:text-3xl">
                {history.length}
              </span>
              <span className="text-sm text-[#64748B]">Saved attempts</span>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <CategorySection
        categories={categories}
        bestScores={bestScores}
        onSelectCategory={onStartQuiz}
      />

      {/* About Section */}
      <section
        id="about"
        className="scroll-mt-20 border-t border-[#064E3B]/8 bg-[#D1FAE5]/30 py-16 sm:py-20"
        aria-labelledby="about-heading"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <p className="mb-2 text-sm font-semibold text-[#15803D]">
              About QuizNova
            </p>
            <h2
              id="about-heading"
              className="text-3xl font-bold tracking-tight text-[#064E3B] sm:text-4xl"
            >
              Built for focused practice and steady progress
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#64748B]">
              Every quiz session is structured to help you recall knowledge quickly, notice gaps without pressure, and learn immediately from concise explanations.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-2xl bg-white p-6 shadow-[0_2px_12px_rgba(6,78,59,0.05)] ring-1 ring-[#064E3B]/8">
              <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#D1FAE5] text-[#064E3B]">
                <Timer className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="text-lg font-semibold text-[#064E3B]">
                Calm countdown pacing
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                A clear five-minute timer keeps sessions brisk with gentle warnings as time runs low and automatic submission when time expires.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-[0_2px_12px_rgba(6,78,59,0.05)] ring-1 ring-[#064E3B]/8">
              <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#D1FAE5] text-[#064E3B]">
                <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="text-lg font-semibold text-[#064E3B]">
                Clear answer explanations
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                After finishing, review every question alongside your selection, the correct answer, and a concise note explaining why it is right.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-[0_2px_12px_rgba(6,78,59,0.05)] ring-1 ring-[#064E3B]/8">
              <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#D1FAE5] text-[#064E3B]">
                <Trophy className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="text-lg font-semibold text-[#064E3B]">
                Private browser history
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                No accounts or sign-ups required. Past scores, percentages, and category bests stay stored on your device and can be cleared anytime.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quiz History Section */}
      <QuizHistory
        history={history}
        onClearHistory={onClearHistory}
        onRetryCategory={onStartQuiz}
        onBrowseCategories={onBrowseCategories}
      />
    </div>
  );
}
