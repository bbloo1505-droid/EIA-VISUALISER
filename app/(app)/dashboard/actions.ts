"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { randomSuffix } from "@/lib/utils/random";
import { slugify, uniqueSlug } from "@/lib/utils/slugify";

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}

export async function createOrganization(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const name = String(formData.get("name") ?? "").trim();
  if (!name) {
    redirect(`/dashboard?error=${encodeURIComponent("Organisation name is required")}`);
  }

  const { data: existingMembership } = await supabase
    .from("organization_members")
    .select("id")
    .eq("user_id", user.id)
    .limit(1)
    .maybeSingle();

  if (existingMembership) {
    redirect(
      `/dashboard?error=${encodeURIComponent("You already belong to an organisation")}`,
    );
  }

  const slug = await uniqueSlug(name, async (candidate) => {
    const { data } = await supabase
      .from("organizations")
      .select("id")
      .eq("slug", candidate)
      .maybeSingle();
    return Boolean(data);
  });

  const { data: org, error: orgError } = await supabase
    .from("organizations")
    .insert({ name, slug, created_by: user.id })
    .select("id")
    .single();

  if (orgError || !org) {
    redirect(
      `/dashboard?error=${encodeURIComponent(orgError?.message ?? "Could not create organisation")}`,
    );
  }

  const { error: memberError } = await supabase.from("organization_members").insert({
    organization_id: org.id,
    user_id: user.id,
    role: "owner",
  });

  if (memberError) {
    redirect(`/dashboard?error=${encodeURIComponent(memberError.message)}`);
  }

  revalidatePath("/dashboard");
  redirect("/dashboard");
}

export async function createProject(formData: FormData) {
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
    redirect(`/dashboard?error=${encodeURIComponent("Create an organisation first")}`);
  }

  const name = String(formData.get("name") ?? "").trim();
  if (!name) {
    redirect(`/dashboard?error=${encodeURIComponent("Project name is required")}`);
  }

  const descriptionRaw = String(formData.get("description") ?? "").trim();
  const description = descriptionRaw.length > 0 ? descriptionRaw : null;

  const baseSlug = slugify(name);

  const slug = await uniqueSlug(`${baseSlug}-${randomSuffix()}`, async (candidate) => {
    const { data } = await supabase
      .from("projects")
      .select("id")
      .eq("organization_id", membership.organization_id)
      .eq("slug", candidate)
      .maybeSingle();
    return Boolean(data);
  });

  const { error } = await supabase.from("projects").insert({
    organization_id: membership.organization_id,
    name,
    slug,
    description,
    status: "draft",
    created_by: user.id,
  });

  if (error) {
    redirect(`/dashboard?error=${encodeURIComponent(error.message)}`);
  }

  revalidatePath("/dashboard");
  redirect("/dashboard");
}
