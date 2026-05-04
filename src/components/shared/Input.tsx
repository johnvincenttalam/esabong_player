import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";

export type InputSize = "md" | "lg";

interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  inputSize?: InputSize;
  trailing?: ReactNode;
  leading?: ReactNode;
  invalid?: boolean;
}

const SIZE_CLASSES: Record<InputSize, string> = {
  md: "px-3 py-2 text-sm",
  lg: "px-4 py-3 text-lg",
};

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      inputSize = "lg",
      trailing,
      leading,
      invalid = false,
      className = "",
      ...rest
    },
    ref,
  ) => {
    return (
      <div className="relative">
        {leading && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-textSecondary text-xs pointer-events-none">
            {leading}
          </span>
        )}
        <input
          ref={ref}
          className={[
            "w-full bg-white/5 border rounded-2xl",
            "font-semibold tabular-nums text-textPrimary",
            "transition-colors duration-150",
            "focus:outline-none focus:ring-2 focus:ring-accent/50",
            "disabled:opacity-50 disabled:cursor-not-allowed",
            "placeholder:text-textDisabled",
            "[appearance:textfield]",
            "[&::-webkit-outer-spin-button]:appearance-none",
            "[&::-webkit-inner-spin-button]:appearance-none",
            invalid
              ? "border-danger/60 focus:border-danger/60"
              : "border-muted/40 focus:border-accent/40",
            leading ? "pl-9" : "",
            trailing ? "pr-12" : "",
            SIZE_CLASSES[inputSize],
            className,
          ].join(" ")}
          {...rest}
        />
        {trailing && (
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-textSecondary pointer-events-none">
            {trailing}
          </span>
        )}
      </div>
    );
  },
);

Input.displayName = "Input";
