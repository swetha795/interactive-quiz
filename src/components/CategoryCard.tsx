import { useState } from 'react';
import {
  ArrowRight,
  Code2,
  Cpu,
  FlaskConical,
  Globe2,
} from 'lucide-react';
import { CategoryId, CategoryInfo } from '../types/quiz';

interface CategoryCardProps {
  category: CategoryInfo;
  bestScore?: number;
  onSelect: (categoryId: CategoryId) => void;
}

const CATEGORY_ICON_MAP: Record<CategoryId, typeof Globe2> = {
  'general-knowledge': Globe2,
  technology: Cpu,
  science: FlaskConical,
  programming: Code2,
};

export function CategoryCard({
  category,
  bestScore,
  onSelect,
}: CategoryCardProps) {
  const [imageError, setImageError] = useState(false);
  const Icon = CATEGORY_ICON_MAP[category.id];
  const minutes = Math.round(category.durationSeconds / 60);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_2px_16px_rgba(6,78,59,0.06)] ring-1 ring-[#064E3B]/8 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(6,78,59,0.11)]">
      {/* Editorial thumbnail with zero-broken-image fallback */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-[#D1FAE5] to-[#F0FDF4]">
        {!imageError ? (
          <img
            src={category.imageUrl}
            alt={category.imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-[#064E3B]/70">
            <Icon className="h-10 w-10" strokeWidth={1.5} />
            <span className="text-xs font-medium">{category.name}</span>
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex items-center gap-2.5 text-[#064E3B]">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#D1FAE5] text-[#064E3B]">
            <Icon className="h-[18px] w-[18px]" strokeWidth={2} />
          </span>
          <h3 className="text-xl font-semibold tracking-tight text-[#064E3B]">
            {category.name}
          </h3>
        </div>

        <p className="mb-5 flex-1 text-sm leading-relaxed text-[#64748B]">
          {category.shortDescription}
        </p>

        {/* Clean unboxed metadata with typographic separators */}
        <div className="mb-5 flex flex-wrap items-center gap-2 border-t border-[#064E3B]/8 pt-4 text-xs font-medium text-[#64748B] tabular-nums">
          <span>{category.questions.length} questions</span>
          <span aria-hidden="true">·</span>
          <span>{minutes} min</span>
          {bestScore !== undefined && (
            <>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-[#15803D]">
                Best: {bestScore}%
              </span>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => onSelect(category.id)}
          className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#064E3B] px-4 py-2.5 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#022C22] active:scale-[0.98]"
        >
          <span>Start Quiz</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </button>
      </div>
    </article>
  );
}
