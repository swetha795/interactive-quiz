interface ProgressBarProps {
  currentIndex: number;
  totalQuestions: number;
  answeredCount: number;
}

export function ProgressBar({
  currentIndex,
  totalQuestions,
  answeredCount,
}: ProgressBarProps) {
  const safeTotal = Math.max(1, totalQuestions);
  const progressPercent = Math.round(((currentIndex + 1) / safeTotal) * 100);
  const answeredPercent = Math.round((answeredCount / safeTotal) * 100);

  return (
    <div className="w-full space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-[#64748B] tabular-nums">
        <span>
          Question <strong className="text-[#064E3B]">{currentIndex + 1}</strong> of{' '}
          <strong className="text-[#064E3B]">{totalQuestions}</strong>
        </span>
        <span>
          {answeredCount} of {totalQuestions} answered · {answeredPercent}% complete
        </span>
      </div>

      <div
        className="h-2.5 w-full overflow-hidden rounded-full bg-[#D1FAE5]"
        role="progressbar"
        aria-valuenow={progressPercent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`Quiz progress: question ${currentIndex + 1} of ${totalQuestions}`}
      >
        <div
          className="h-full origin-left rounded-full bg-gradient-to-r from-[#064E3B] to-[#10B981] transition-transform duration-300 ease-out"
          style={{ transform: `scaleX(${progressPercent / 100})` }}
        />
      </div>
    </div>
  );
}
