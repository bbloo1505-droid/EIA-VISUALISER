import type { ReactNode } from "react";
import { AppHeader } from "@/components/shell/AppHeader";

export function AppShell({
  orgName,
  signOutAction,
  children,
}: {
  orgName: string;
  signOutAction: () => Promise<void>;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-surface">
      <AppHeader orgName={orgName} signOutAction={signOutAction} />
      <main className="mx-auto max-w-5xl px-6 py-10">{children}</main>
    </div>
  );
}
