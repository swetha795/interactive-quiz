import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AppView } from '../types/quiz';

interface NavbarProps {
  currentView: AppView;
  onNavigateHome: () => void;
  onNavigateSection: (sectionId: 'categories' | 'history' | 'about') => void;
  onStartQuickQuiz: () => void;
}

export function Navbar({
  currentView,
  onNavigateHome,
  onNavigateSection,
  onStartQuickQuiz,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (action: () => void) => {
    setMobileMenuOpen(false);
    action();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#064E3B]/10 bg-[#F0FDF4]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Zone 1: Brand mark & single-line wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick(onNavigateHome)}
          className="group flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-lg focus-visible:outline-[#064E3B]"
          aria-label="QuizNova Home"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#064E3B] text-[#F0FDF4] shadow-sm transition-transform duration-150 group-hover:scale-105">
            <svg
              width="20"
              height="20"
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
            className="text-xl font-bold tracking-tight text-[#064E3B]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            QuizNova
          </span>
        </button>

        {/* Zone 2: Clean single-line text nav links */}
        <nav
          className="hidden items-center gap-7 text-sm font-medium text-[#1F2937] md:flex"
          aria-label="Primary navigation"
        >
          <button
            type="button"
            onClick={() => handleLinkClick(onNavigateHome)}
            className={`whitespace-nowrap shrink-0 border-b-2 py-1 transition-colors duration-150 ${
              currentView === 'home'
                ? 'border-[#064E3B] text-[#064E3B]'
                : 'border-transparent text-[#64748B] hover:border-[#6EE7B7] hover:text-[#064E3B]'
            }`}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick(() => onNavigateSection('categories'))}
            className="whitespace-nowrap shrink-0 border-b-2 border-transparent py-1 text-[#64748B] transition-colors duration-150 hover:border-[#6EE7B7] hover:text-[#064E3B]"
          >
            Categories
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick(() => onNavigateSection('history'))}
            className="whitespace-nowrap shrink-0 border-b-2 border-transparent py-1 text-[#64748B] transition-colors duration-150 hover:border-[#6EE7B7] hover:text-[#064E3B]"
          >
            History
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick(() => onNavigateSection('about'))}
            className="whitespace-nowrap shrink-0 border-b-2 border-transparent py-1 text-[#64748B] transition-colors duration-150 hover:border-[#6EE7B7] hover:text-[#064E3B]"
          >
            About
          </button>
        </nav>

        {/* Zone 3: Single primary action button */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => handleLinkClick(onStartQuickQuiz)}
            className="hidden whitespace-nowrap shrink-0 rounded-xl bg-[#064E3B] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:bg-[#022C22] active:scale-[0.98] sm:inline-flex"
          >
            Start Quiz
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#064E3B]/15 bg-white text-[#064E3B] transition-colors hover:bg-[#D1FAE5]/60 md:hidden"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive mobile drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[#064E3B]/10 bg-white px-4 py-4 shadow-md md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            <button
              type="button"
              onClick={() => handleLinkClick(onNavigateHome)}
              className="flex min-h-[44px] w-full items-center rounded-lg px-3 text-left text-sm font-medium text-[#064E3B] hover:bg-[#D1FAE5]/50"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick(() => onNavigateSection('categories'))}
              className="flex min-h-[44px] w-full items-center rounded-lg px-3 text-left text-sm font-medium text-[#1F2937] hover:bg-[#D1FAE5]/50"
            >
              Categories
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick(() => onNavigateSection('history'))}
              className="flex min-h-[44px] w-full items-center rounded-lg px-3 text-left text-sm font-medium text-[#1F2937] hover:bg-[#D1FAE5]/50"
            >
              History
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick(() => onNavigateSection('about'))}
              className="flex min-h-[44px] w-full items-center rounded-lg px-3 text-left text-sm font-medium text-[#1F2937] hover:bg-[#D1FAE5]/50"
            >
              About
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick(onStartQuickQuiz)}
              className="mt-2 flex min-h-[44px] w-full items-center justify-center rounded-xl bg-[#064E3B] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#022C22]"
            >
              Start Quiz
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
