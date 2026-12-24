import { CategoryId, CategoryInfo } from '../types/quiz';
import { CategoryCard } from './CategoryCard';

interface CategorySectionProps {
  categories: CategoryInfo[];
  bestScores: Partial<Record<CategoryId, number>>;
  onSelectCategory: (categoryId: CategoryId) => void;
}

export function CategorySection({
  categories,
  bestScores,
  onSelectCategory,
}: CategorySectionProps) {
  return (
    <section
      id="categories"
      className="scroll-mt-20 py-16 sm:py-20"
      aria-labelledby="categories-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="mb-2 text-sm font-semibold text-[#15803D]">
              Explore topics
            </p>
            <h2
              id="categories-heading"
              className="text-3xl font-bold tracking-tight text-[#064E3B] sm:text-4xl"
            >
              Choose Your Quiz Category
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#64748B]">
            Questions are shuffled on every attempt so each round stays fresh and challenging.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              bestScore={bestScores[category.id]}
              onSelect={onSelectCategory}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
