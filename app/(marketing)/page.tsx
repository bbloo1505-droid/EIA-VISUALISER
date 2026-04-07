import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function MarketingPage() {
  return (
    <div className="min-h-screen bg-surface">
      <div className="mx-auto flex max-w-3xl flex-col gap-10 px-6 py-16">
        <header className="flex items-center justify-between">
          <div className="text-sm font-semibold text-ink">Digital EIA</div>
          <div className="flex items-center gap-2">
            <Link href="/login">
              <Button variant="secondary" type="button">
                Sign in
              </Button>
            </Link>
            <Link href="/signup">
              <Button type="button">Get started</Button>
            </Link>
          </div>
        </header>

        <section className="space-y-4">
          <h1 className="text-3xl font-semibold tracking-tight text-ink md:text-4xl">
            Environmental reporting, linked to place.
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-ink-muted">
            A calm workspace for teams who need long-form technical narrative and geography to stay connected—without fighting static PDFs.
          </p>
          <div className="pt-2">
            <Link href="/signup">
              <Button type="button">Create an account</Button>
            </Link>
          </div>
        </section>

        <footer className="border-t border-zinc-200 pt-8 text-xs text-ink-muted">
          Australia-first workflows. Built for consultants and delivery teams.
        </footer>
      </div>
    </div>
  );
}
