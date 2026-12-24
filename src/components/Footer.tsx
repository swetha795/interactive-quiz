import { CategoryId, CategoryInfo } from '../types/quiz';

interface FooterProps {
  categories: CategoryInfo[];
  onNavigateHome: () => void;
  onNavigateSection: (sectionId: 'categories' | 'history' | 'about') => void;
  onStartQuiz: (categoryId: CategoryId) => void;
}

export function Footer({
  categories,
  onNavigateHome,
  onNavigateSection,
  onStartQuiz,
}: FooterProps) {
  return (
    <footer className="border-t border-[#064E3B]/10 bg-[#022C22] text-[#F0FDF4]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-2">
            <button
              type="button"
              onClick={onNavigateHome}
              className="flex items-center gap-2.5 text-left"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#064E3B] ring-1 ring-[#6EE7B7]/30">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M12 2.75L14.65 9.35L21.25 12L14.65 14.65L12 21.25L9.35 14.65L2.75 12L9.35 9.35L12 2.75Z"
                    fill="#6EE7B7"
                  />
                  <circle cx="12" cy="12" r="2.75" fill="#064E3B" />
                </svg>
              </span>
              <span
                className="text-lg font-bold tracking-tight text-white"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                QuizNova
              </span>
            </button>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#A7F3D0]/80">
              An interactive quiz platform designed to help you learn, explore, and test your knowledge across everyday and technical topics.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white">Navigate</h3>
            <ul className="mt-3 space-y-2 text-sm text-[#A7F3D0]/80">
              <li>
                <button
                  type="button"
                  onClick={onNavigateHome}
                  className="transition-colors hover:text-[#6EE7B7]"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('categories')}
                  className="transition-colors hover:text-[#6EE7B7]"
                >
                  Categories
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('history')}
                  className="transition-colors hover:text-[#6EE7B7]"
                >
                  Quiz History
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('about')}
                  className="transition-colors hover:text-[#6EE7B7]"
                >
                  About
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white">Categories</h3>
            <ul className="mt-3 space-y-2 text-sm text-[#A7F3D0]/80">
              {categories.map((category) => (
                <li key={category.id}>
                  <button
                    type="button"
                    onClick={() => onStartQuiz(category.id)}
                    className="transition-colors hover:text-[#6EE7B7]"
                  >
                    {category.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#A7F3D0]/65 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} QuizNova. All rights reserved.</p>
          <p>Progress is stored locally in your browser.</p>
        </div>
      </div>
    </footer>
  );
}
