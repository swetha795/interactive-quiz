import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AppView,
  CategoryId,
  Question,
  QuizAttempt,
  QuizResult,
} from './types/quiz';
import {
  QUIZ_CATEGORIES,
  getCategoryById,
  shuffleQuestions,
} from './data/questions';
import {
  clearQuizHistoryStorage,
  getBestScoreMap,
  loadQuizHistory,
  saveQuizAttempt,
} from './utils/storage';
import { Navbar } from './components/Navbar';
import { WelcomePage } from './components/WelcomePage';
import { QuizPage } from './components/QuizPage';
import { ResultsPage } from './components/ResultsPage';
import { AnswerReview } from './components/AnswerReview';
import { Footer } from './components/Footer';

export default function App() {
  const [view, setView] = useState<AppView>('home');
  const [history, setHistory] = useState<QuizAttempt[]>(() => loadQuizHistory());

  // Active quiz session state
  const [activeCategoryId, setActiveCategoryId] = useState<CategoryId>('general-knowledge');
  const [sessionQuestions, setSessionQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [remainingSeconds, setRemainingSeconds] = useState(300);
  const [isQuizActive, setIsQuizActive] = useState(false);

  // Completed quiz result state
  const [latestResult, setLatestResult] = useState<QuizResult | null>(null);

  // Prevent duplicate submission if user submits simultaneously with timer hitting 0
  const hasSubmittedRef = useRef(false);
  const scrollTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (scrollTimeoutRef.current !== null) {
        window.clearTimeout(scrollTimeoutRef.current);
      }
    };
  }, []);

  const activeCategory = useMemo(
    () => getCategoryById(activeCategoryId),
    [activeCategoryId]
  );

  const bestScores = useMemo(() => getBestScoreMap(history), [history]);

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const stopQuizSession = useCallback(() => {
    setIsQuizActive(false);
    hasSubmittedRef.current = true;
  }, []);

  const finishQuiz = useCallback(
    (autoSubmitted: boolean, elapsedRemaining: number) => {
      if (hasSubmittedRef.current) return;
      hasSubmittedRef.current = true;
      setIsQuizActive(false);

      const category = getCategoryById(activeCategoryId);
      const totalQuestions = sessionQuestions.length;

      let correctAnswers = 0;
      let incorrectAnswers = 0;
      let unansweredQuestions = 0;

      const reviewItems = sessionQuestions.map((question) => {
        const selected = answers[question.id] ?? null;
        if (selected === null) {
          unansweredQuestions += 1;
          return {
            question,
            selectedAnswer: null,
            isCorrect: false,
            isUnanswered: true,
          };
        }
        const isCorrect = selected === question.correctAnswer;
        if (isCorrect) {
          correctAnswers += 1;
        } else {
          incorrectAnswers += 1;
        }
        return {
          question,
          selectedAnswer: selected,
          isCorrect,
          isUnanswered: false,
        };
      });

      const score = correctAnswers;
      const percentage =
        totalQuestions > 0 ? Math.round((correctAnswers / totalQuestions) * 100) : 0;
      const timeTakenSeconds = autoSubmitted
        ? category.durationSeconds
        : Math.max(1, category.durationSeconds - elapsedRemaining);
      const completedAt = new Date().toISOString();
      const id = `${category.id}-${Date.now()}`;

      const result: QuizResult = {
        id,
        categoryId: category.id,
        categoryName: category.name,
        totalQuestions,
        correctAnswers,
        incorrectAnswers,
        unansweredQuestions,
        score,
        percentage,
        timeTakenSeconds,
        timeLimitSeconds: category.durationSeconds,
        autoSubmitted,
        completedAt,
        reviewItems,
      };

      const attempt: QuizAttempt = {
        id,
        categoryId: category.id,
        categoryName: category.name,
        score,
        totalQuestions,
        percentage,
        correctAnswers,
        incorrectAnswers,
        unansweredQuestions,
        timeTakenSeconds,
        autoSubmitted,
        completedAt,
      };

      setLatestResult(result);
      setHistory(saveQuizAttempt(attempt));
      setView('results');
      scrollToTop();
    },
    [activeCategoryId, sessionQuestions, answers, scrollToTop]
  );

  // Authoritative countdown timer: stops on completion, exit, navigation, or restart
  useEffect(() => {
    if (!isQuizActive || view !== 'quiz') {
      return;
    }

    const intervalId = window.setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          window.clearInterval(intervalId);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [isQuizActive, view]);

  // Trigger auto-submit cleanly once timer reaches zero
  useEffect(() => {
    if (isQuizActive && view === 'quiz' && remainingSeconds === 0) {
      finishQuiz(true, 0);
    }
  }, [isQuizActive, view, remainingSeconds, finishQuiz]);

  const startQuiz = useCallback(
    (categoryId: CategoryId) => {
      const category = getCategoryById(categoryId);
      hasSubmittedRef.current = false;
      setActiveCategoryId(categoryId);
      setSessionQuestions(shuffleQuestions(category.questions));
      setAnswers({});
      setCurrentIndex(0);
      setRemainingSeconds(category.durationSeconds);
      setLatestResult(null);
      setIsQuizActive(true);
      setView('quiz');
      scrollToTop();
    },
    [scrollToTop]
  );

  const handleSelectAnswer = useCallback((questionId: string, option: string) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: option,
    }));
  }, []);

  const handleNavigateHome = useCallback(() => {
    stopQuizSession();
    setView('home');
    scrollToTop();
  }, [stopQuizSession, scrollToTop]);

  const handleNavigateSection = useCallback(
    (sectionId: 'categories' | 'history' | 'about') => {
      const performScroll = () => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      };

      if (scrollTimeoutRef.current !== null) {
        window.clearTimeout(scrollTimeoutRef.current);
      }

      if (view !== 'home') {
        stopQuizSession();
        setView('home');
        scrollTimeoutRef.current = window.setTimeout(() => {
          performScroll();
          scrollTimeoutRef.current = null;
        }, 80);
      } else {
        performScroll();
      }
    },
    [view, stopQuizSession]
  );

  const handleClearHistory = useCallback(() => {
    clearQuizHistoryStorage();
    setHistory([]);
  }, []);

  const handleStartFeaturedQuiz = useCallback(() => {
    handleNavigateSection('categories');
  }, [handleNavigateSection]);

  return (
    <div className="flex min-h-screen flex-col bg-[#F0FDF4] text-[#1F2937]">
      <Navbar
        currentView={view}
        onNavigateHome={handleNavigateHome}
        onNavigateSection={handleNavigateSection}
        onStartQuickQuiz={() => startQuiz(activeCategoryId)}
      />

      <main className="flex-1">
        {view === 'home' && (
          <WelcomePage
            categories={QUIZ_CATEGORIES}
            history={history}
            bestScores={bestScores}
            onStartQuiz={startQuiz}
            onStartFeaturedQuiz={handleStartFeaturedQuiz}
            onClearHistory={handleClearHistory}
            onBrowseCategories={() => handleNavigateSection('categories')}
          />
        )}

        {view === 'quiz' && (
          <QuizPage
            category={activeCategory}
            questions={sessionQuestions}
            answers={answers}
            currentIndex={currentIndex}
            remainingSeconds={remainingSeconds}
            onSelectAnswer={handleSelectAnswer}
            onChangeIndex={setCurrentIndex}
            onSubmitQuiz={() => finishQuiz(false, remainingSeconds)}
            onExitQuiz={handleNavigateHome}
          />
        )}

        {view === 'results' && latestResult && (
          <ResultsPage
            result={latestResult}
            bestScore={bestScores[latestResult.categoryId]}
            onReviewAnswers={() => {
              setView('review');
              scrollToTop();
            }}
            onTryAgain={() => startQuiz(latestResult.categoryId)}
            onBackHome={handleNavigateHome}
          />
        )}

        {view === 'review' && latestResult && (
          <AnswerReview
            result={latestResult}
            onBackToResults={() => {
              setView('results');
              scrollToTop();
            }}
            onTryAgain={() => startQuiz(latestResult.categoryId)}
            onBackHome={handleNavigateHome}
          />
        )}
      </main>

      <Footer
        categories={QUIZ_CATEGORIES}
        onNavigateHome={handleNavigateHome}
        onNavigateSection={handleNavigateSection}
        onStartQuiz={startQuiz}
      />
    </div>
  );
}
