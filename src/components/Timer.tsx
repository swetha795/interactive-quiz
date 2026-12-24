import { AlertTriangle, Clock } from 'lucide-react';
import { formatTimeMMSS } from '../data/questions';

interface TimerProps {
  remainingSeconds: number;
  totalSeconds: number;
}

export function Timer({ remainingSeconds, totalSeconds }: TimerProps) {
  const isUrgent = remainingSeconds <= 20;
  const isWarning = !isUrgent && remainingSeconds <= 60;
  const ratio = totalSeconds > 0 ? remainingSeconds / totalSeconds : 0;

  return (
    <div
      className={`inline-flex items-center gap-2.5 rounded-xl border px-4 py-2 transition-colors duration-200 ${
        isUrgent
          ? 'border-[#DC2626]/40 bg-[#FEF2F2] text-[#DC2626]'
          : isWarning
          ? 'border-amber-500/40 bg-amber-50 text-amber-800'
          : 'border-[#064E3B]/15 bg-white text-[#064E3B]'
      }`}
      role="timer"
      aria-live={isUrgent ? 'assertive' : 'off'}
      aria-label={`Time remaining: ${formatTimeMMSS(remainingSeconds)}`}
    >
      {isUrgent || isWarning ? (
        <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
      ) : (
        <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
      )}

      <div className="flex flex-col leading-none">
        <span
          className="text-base font-semibold tracking-tight tabular-nums"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          {formatTimeMMSS(remainingSeconds)}
        </span>
        {isUrgent ? (
          <span className="mt-0.5 text-[10px] font-semibold">Low time</span>
        ) : isWarning ? (
          <span className="mt-0.5 text-[10px] font-medium">Under 1 min</span>
        ) : null}
      </div>

      {/* Subtle mini horizontal bar inside timer for glanceable pacing */}
      <div className="hidden h-1.5 w-12 overflow-hidden rounded-full bg-current/15 sm:block">
        <div
          className="h-full origin-left rounded-full bg-current transition-transform duration-300 ease-linear"
          style={{ transform: `scaleX(${Math.max(0, Math.min(1, ratio))})` }}
        />
      </div>
    </div>
  );
}
