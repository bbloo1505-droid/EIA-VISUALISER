import Link from "next/link";
import { redirect } from "next/navigation";
import { createOrganization, createProject } from "@/app/(app)/dashboard/actions";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { createClient } from "@/lib/supabase/server";
import type { Organization, Project } from "@/types/database";

export default async function DashboardPage({
  searchParams,
}: {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = (await searchParams) ?? {};
  const err = Array.isArray(sp.error) ? sp.error[0] : sp.error;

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

  if (!membership) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-ink">Welcome</h1>
          <p className="mt-2 text-sm text-ink-muted">Create your organisation to start projects.</p>
        </div>

        {err ? (
          <p className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">
            {err}
          </p>
        ) : null}

        <Card title="Organisation">
          <form action={createOrganization} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Organisation name</Label>
              <Input id="name" name="name" autoComplete="organization" required />
            </div>
            <Button type="submit">Continue</Button>
          </form>
        </Card>
      </div>
    );
  }

  const { data: org } = await supabase
    .from("organizations")
    .select("*")
    .eq("id", membership.organization_id)
    .single();

  const organization = org as Organization;

  const { data: projects } = await supabase
    .from("projects")
    .select("*")
    .eq("organization_id", membership.organization_id)
    .order("updated_at", { ascending: false });

  const projectRows = (projects ?? []) as Project[];

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-ink">Projects</h1>
        <p className="mt-2 text-sm text-ink-muted">
          Organisation: <span className="font-medium text-ink">{organization.name}</span>
        </p>
      </div>

      {err ? (
        <p className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">
          {err}
        </p>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-2">
        <Card title="New project">
          <form action={createProject} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="project_name">Name</Label>
              <Input id="project_name" name="name" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="project_description">Description (optional)</Label>
              <Input id="project_description" name="description" />
            </div>
            <Button type="submit">Create project</Button>
          </form>
        </Card>

        <Card title="Your projects">
          {projectRows.length === 0 ? (
            <p className="text-sm text-ink-muted">No projects yet.</p>
          ) : (
            <ul className="divide-y divide-zinc-200">
              {projectRows.map((p) => (
                <li key={p.id} className="flex items-center justify-between gap-4 py-3">
                  <div className="min-w-0">
                    <div className="truncate text-sm font-medium text-ink">{p.name}</div>
                    <div className="truncate text-xs text-ink-muted">{p.slug}</div>
                  </div>
                  <Link
                    className="text-sm font-medium text-accent hover:underline"
                    href={`/project/${p.id}/overview`}
                  >
                    Open
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}
