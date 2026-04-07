import Link from "next/link";
import { Button } from "@/components/ui/Button";

export function AppHeader({
  orgName,
  signOutAction,
}: {
  orgName: string;
  signOutAction: () => Promise<void>;
}) {
  return (
    <header className="border-b border-zinc-200 bg-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <div className="flex items-baseline gap-3">
          <Link href="/dashboard" className="text-sm font-semibold text-ink">
            Digital EIA
          </Link>
          <span className="text-sm text-ink-muted">{orgName}</span>
        </div>

        <form action={signOutAction}>
          <Button type="submit" variant="secondary">
            Sign out
          </Button>
        </form>
      </div>
    </header>
  );
}
