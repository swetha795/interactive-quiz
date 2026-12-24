import { Check } from 'lucide-react';

interface AnswerOptionProps {
  label: string;
  optionLetter: string;
  isSelected: boolean;
  onSelect: () => void;
}

export function AnswerOption({
  label,
  optionLetter,
  isSelected,
  onSelect,
}: AnswerOptionProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={isSelected}
      className={`group flex min-h-[60px] w-full items-center justify-between gap-4 rounded-xl border px-4 py-3.5 text-left transition-all duration-150 sm:px-5 ${
        isSelected
          ? 'border-[#064E3B] bg-[#D1FAE5]/75 text-[#022C22] shadow-[0_2px_10px_rgba(6,78,59,0.08)]'
          : 'border-[#064E3B]/14 bg-white text-[#1F2937] hover:border-[#064E3B]/40 hover:bg-[#F0FDF4]'
      }`}
    >
      <span className="flex min-w-0 items-center gap-3.5">
        <span
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-sm font-semibold transition-colors duration-150 ${
            isSelected
              ? 'bg-[#064E3B] text-white'
              : 'bg-[#F0FDF4] text-[#064E3B] ring-1 ring-[#064E3B]/15 group-hover:bg-[#D1FAE5]'
          }`}
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          {optionLetter}
        </span>
        <span className="text-sm font-medium leading-snug sm:text-base">
          {label}
        </span>
      </span>

      <span
        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-all duration-150 ${
          isSelected
            ? 'border-[#064E3B] bg-[#064E3B] text-white'
            : 'border-[#064E3B]/20 bg-white text-transparent group-hover:border-[#064E3B]/40'
        }`}
        aria-hidden="true"
      >
        <Check className="h-3.5 w-3.5" strokeWidth={2.75} />
      </span>
    </button>
  );
}
