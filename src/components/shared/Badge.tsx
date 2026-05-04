import type { HTMLAttributes, ReactNode } from "react";

export type BadgeTone =
  | "live"
  | "locked"
  | "settled"
  | "scheduled"
  | "neutral"
  | "primary"
  | "danger"
  | "accent";

export type BadgeSize = "sm" | "md";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
  size?: BadgeSize;
  dot?: boolean;
  children: ReactNode;
}

const TONE_CLASSES: Record<BadgeTone, { bg: string; text: string; dot: string }> = {
  live: {
    bg: "bg-danger/15",
    text: "text-danger-400",
    dot: "bg-danger",
  },
  locked: {
    bg: "bg-accent/15",
    text: "text-accent-300",
    dot: "bg-accent",
  },
  settled: {
    bg: "bg-primary/15",
    text: "text-primary-400",
    dot: "bg-primary",
  },
  scheduled: {
    bg: "bg-white/5",
    text: "text-textSecondary",
    dot: "bg-textSecondary",
  },
  neutral: {
    bg: "bg-white/5",
    text: "text-textSecondary",
    dot: "bg-textSecondary",
  },
  primary: {
    bg: "bg-primary/15",
    text: "text-primary-400",
    dot: "bg-primary",
  },
  danger: {
    bg: "bg-danger/15",
    text: "text-danger-400",
    dot: "bg-danger",
  },
  accent: {
    bg: "bg-accent/15",
    text: "text-accent-300",
    dot: "bg-accent",
  },
};

const SIZE_CLASSES: Record<BadgeSize, string> = {
  sm: "px-2 py-0.5 text-[10px] gap-1",
  md: "px-2.5 py-1 text-[11px] gap-1.5",
};

export function Badge({
  tone = "neutral",
  size = "sm",
  dot = false,
  className = "",
  children,
  ...rest
}: BadgeProps) {
  const styles = TONE_CLASSES[tone];
  return (
    <span
      className={[
        "inline-flex items-center rounded-full font-semibold uppercase tracking-wider",
        SIZE_CLASSES[size],
        styles.bg,
        styles.text,
        className,
      ].join(" ")}
      {...rest}
    >
      {dot && (
        <span className={`w-1.5 h-1.5 rounded-full ${styles.dot}`} aria-hidden />
      )}
      {children}
    </span>
  );
}
