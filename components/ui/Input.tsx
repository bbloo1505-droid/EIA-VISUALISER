import type { InputHTMLAttributes } from "react";

export function Input({
  className = "",
  ...props
}: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={`w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm text-ink shadow-sm outline-none placeholder:text-zinc-400 focus:border-zinc-400 ${className}`}
      {...props}
    />
  );
}
