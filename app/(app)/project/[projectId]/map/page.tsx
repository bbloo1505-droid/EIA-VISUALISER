import Link from "next/link";

export default async function ProjectMapPage({
  params,
}: {
  params: Promise<{ projectId: string }>;
}) {
  const { projectId } = await params;
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold text-ink">Map &amp; data</h1>
      <p className="text-sm text-ink-muted">Phase 2 — not implemented yet.</p>
      <Link
        className="text-sm font-medium text-accent hover:underline"
        href={`/project/${projectId}/overview`}
      >
        Overview
      </Link>
    </div>
  );
}
