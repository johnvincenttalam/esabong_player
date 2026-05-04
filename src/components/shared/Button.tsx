import { motion, type HTMLMotionProps } from "framer-motion";
import { forwardRef } from "react";

type Variant = "primary" | "accent" | "danger" | "secondary" | "ghost";
type Size = "md" | "lg";

interface ButtonProps extends HTMLMotionProps<"button"> {
  variant?: Variant;
  size?: Size;
}

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-primary text-white font-semibold hover:bg-primary-400 disabled:bg-primary/30 disabled:text-white/70",
  accent:
    "bg-accent text-slate-950 font-semibold hover:bg-accent-300 disabled:bg-accent/30 disabled:text-slate-950/60",
  danger:
    "bg-danger text-white hover:bg-danger-400 disabled:bg-danger/40",
  secondary:
    "bg-white/5 hover:bg-white/10 text-textPrimary border border-muted/50",
  ghost: "bg-transparent hover:bg-white/5 text-textSecondary",
};

const sizeClasses: Record<Size, string> = {
  md: "px-4 py-2 text-sm",
  lg: "px-5 py-3 text-base",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", className = "", disabled, ...rest }, ref) => {
    return (
      <motion.button
        ref={ref}
        whileTap={disabled ? undefined : { scale: 0.97 }}
        whileHover={disabled ? undefined : { y: -1 }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
        disabled={disabled}
        className={[
          "inline-flex items-center justify-center gap-2 rounded-full font-medium",
          "transition-colors duration-150",
          "disabled:opacity-60 disabled:cursor-not-allowed",
          variantClasses[variant],
          sizeClasses[size],
          className,
        ].join(" ")}
        {...rest}
      />
    );
  },
);

Button.displayName = "Button";
