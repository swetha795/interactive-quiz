import { CategoryId, QuizAttempt } from '../types/quiz';

const STORAGE_KEY = 'quiznova_history_v1';

export function loadQuizHistory(): QuizAttempt[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is QuizAttempt =>
        item &&
        typeof item.id === 'string' &&
        typeof item.categoryId === 'string' &&
        typeof item.percentage === 'number'
    );
  } catch {
    return [];
  }
}

export function saveQuizAttempt(attempt: QuizAttempt): QuizAttempt[] {
  const existing = loadQuizHistory();
  const updated = [attempt, ...existing].slice(0, 50);
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota or private browsing errors gracefully
  }
  return updated;
}

export function clearQuizHistoryStorage(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors gracefully
  }
}

export function getBestScoreMap(
  history: QuizAttempt[]
): Partial<Record<CategoryId, number>> {
  const best: Partial<Record<CategoryId, number>> = {};
  for (const attempt of history) {
    const currentBest = best[attempt.categoryId];
    if (currentBest === undefined || attempt.percentage > currentBest) {
      best[attempt.categoryId] = attempt.percentage;
    }
  }
  return best;
}
