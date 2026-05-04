import { useI18n } from "@/i18n";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<LogoProps["size"]>, string> = {
  sm: "text-sm",
  md: "text-base sm:text-lg",
  lg: "text-2xl",
};

export function Logo({ size = "md", className = "" }: LogoProps) {
  const { strings } = useI18n();

  return (
    <span
      className={`inline-flex items-baseline font-display font-extrabold tracking-tight leading-none ${SIZE_CLASSES[size]} ${className}`}
    >
      <span className="text-primary-400">{strings.app.brandLeft}</span>
      <span className="text-textPrimary">{strings.app.brandRight}</span>
    </span>
  );
}
