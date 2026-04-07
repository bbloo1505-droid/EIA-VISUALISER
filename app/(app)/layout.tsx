import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { signOut } from "@/app/(app)/dashboard/actions";
import { AppShell } from "@/components/shell/AppShell";
import { createClient } from "@/lib/supabase/server";

export default async function AppLayout({ children }: { children: ReactNode }) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: membership } = await supabase
    .from("organization_members")
    .select("organization_id")
    .eq("user_id", user.id)
    .limit(1)
    .maybeSingle();

  const orgName = membership
    ? (
        await supabase
          .from("organizations")
          .select("name")
          .eq("id", membership.organization_id)
          .single()
      ).data?.name
    : null;

  return (
    <AppShell orgName={orgName ?? "No organisation yet"} signOutAction={signOut}>
      {children}
    </AppShell>
  );
}
