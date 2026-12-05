import { cn } from "@/lib/utils";

type IndicatorTone = "primary" | "secondary" | "tertiary" | "neutral" | "warning" | "danger";

const toneBarClasses: Record<IndicatorTone, string> = {
  primary: "bg-primary",
  secondary: "bg-secondary",
  tertiary: "bg-tertiary",
  neutral: "bg-neutral",
  warning: "bg-warning",
  danger: "bg-danger",
};

const toneTrackClasses: Record<IndicatorTone, string> = {
  primary: "bg-primary-100",
  secondary: "bg-secondary-100",
  tertiary: "bg-tertiary-100",
  neutral: "bg-neutral-200",
  warning: "bg-amber-100",
  danger: "bg-red-100",
};

interface IndicatorBarProps {
  value: number;
  max?: number;
  tone?: IndicatorTone;
  className?: string;
  barClassName?: string;
  ariaLabel?: string;
}

export function IndicatorBar({
  value,
  max = 100,
  tone = "primary",
  className,
  barClassName,
  ariaLabel,
}: IndicatorBarProps) {
  const safeMax = max > 0 ? max : 100;
  const clamped = Math.max(0, Math.min(100, (value / safeMax) * 100));

  return (
    <div
      role="progressbar"
      aria-label={ariaLabel}
      aria-valuenow={Math.round(clamped)}
      aria-valuemin={0}
      aria-valuemax={100}
      className={cn("h-2 w-full overflow-hidden rounded-full", toneTrackClasses[tone], className)}
    >
      <div
        className={cn("h-full rounded-full transition-[width] duration-300", toneBarClasses[tone], barClassName)}
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}
