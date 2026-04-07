import type { ButtonHTMLAttributes } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
};

export function Button({
  className = "",
  variant = "primary",
  ...props
}: Props) {
  const base =
    "inline-flex items-center justify-center rounded-md px-3 py-2 text-sm font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 disabled:cursor-not-allowed disabled:opacity-50";

  const styles =
    variant === "primary"
      ? "bg-accent text-accent-foreground hover:bg-teal-800"
      : variant === "secondary"
        ? "border border-zinc-200 bg-white text-ink hover:bg-zinc-50"
        : "text-ink hover:bg-zinc-100";

  return (
    <button className={`${base} ${styles} ${className}`} {...props} />
  );
}
