import type { ReactNode } from "react";

export function Card({
  title,
  children,
}: {
  title?: string;
  children: ReactNode;
}) {
  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
      {title ? <h2 className="text-base font-semibold text-ink">{title}</h2> : null}
      {title ? <div className="mt-4">{children}</div> : children}
    </div>
  );
}
