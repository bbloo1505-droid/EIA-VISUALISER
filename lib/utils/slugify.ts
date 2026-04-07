export function slugify(input: string): string {
  const s = input
    .trim()
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");

  return s.length > 0 ? s : "org";
}

export async function uniqueSlug(
  base: string,
  exists: (slug: string) => Promise<boolean>,
): Promise<string> {
  const candidate = slugify(base);
  if (!(await exists(candidate))) return candidate;

  for (let i = 2; i < 50; i++) {
    const next = `${candidate}-${i}`;
    if (!(await exists(next))) return next;
  }

  throw new Error("Could not generate a unique slug");
}
