import Link from "next/link";
import { notFound } from "next/navigation";
import { Card } from "@/components/ui/Card";
import { createClient } from "@/lib/supabase/server";
import type { Project } from "@/types/database";

export default async function ProjectOverviewPage({
  params,
}: {
  params: Promise<{ projectId: string }>;
}) {
  const { projectId } = await params;
  const supabase = await createClient();

  const { data: project, error } = await supabase
    .from("projects")
    .select("*")
    .eq("id", projectId)
    .maybeSingle();

  if (error || !project) {
    notFound();
  }

  const p = project as Project;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-ink">{p.name}</h1>
        <p className="mt-2 text-sm text-ink-muted">Project shell (Phase 1)</p>
      </div>

      <Card title="Next">
        <p className="text-sm text-ink-muted">
          Report builder and mapping arrive in the next implementation phases.
        </p>
        <div className="mt-4">
          <Link className="text-sm font-medium text-accent hover:underline" href="/dashboard">
            Back to dashboard
          </Link>
        </div>
      </Card>
    </div>
  );
}
