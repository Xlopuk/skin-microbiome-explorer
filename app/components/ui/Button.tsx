import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "segmented";
type ButtonSize = "sm";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  active?: boolean;
  children: ReactNode;
}

function cn(...classes: Array<string | undefined | false>) {
  return classes.filter(Boolean).join(" ");
}

export function Button({
  variant = "segmented",
  size = "sm",
  active = false,
  className,
  type,
  ...props
}: ButtonProps) {
  const base = "inline-flex items-center justify-center transition select-none";

  const sizeClass = size === "sm" ? "px-3 py-1.5 text-xs font-medium" : "";

  const variantClass =
    variant === "segmented"
      ? cn(
          "rounded-none",
          active
            ? "bg-white text-zinc-900 shadow-sm dark:bg-zinc-700 dark:text-zinc-50"
            : "text-zinc-700 hover:bg-zinc-100/80 dark:text-zinc-200 dark:hover:bg-zinc-800/80",
        )
      : "";

  return (
    <button
      type={type ?? "button"}
      className={cn(base, sizeClass, variantClass, className)}
      {...props}
    />
  );
}

