import Link from "next/link";

export default function PublicProjectPlaceholderPage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-16">
      <h1 className="text-2xl font-semibold text-ink">Public report</h1>
      <p className="mt-3 text-sm text-ink-muted">
        Publishing is not enabled in Phase 1. This route exists as a shell for later phases.
      </p>
      <div className="mt-8">
        <Link className="text-sm font-medium text-accent hover:underline" href="/">
          Home
        </Link>
      </div>
    </div>
  );
}
