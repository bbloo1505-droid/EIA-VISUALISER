import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthCard } from "@/components/auth/AuthCard";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { createClient } from "@/lib/supabase/server";

export default async function SignupPage({
  searchParams,
}: {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = (await searchParams) ?? {};

  async function signUp(formData: FormData) {
    "use server";

    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");
    const fullName = String(formData.get("full_name") ?? "").trim();

    if (!email || !password) {
      redirect("/signup?error=missing");
    }

    const supabase = await createClient();
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName || null,
        },
      },
    });

    if (error) {
      redirect("/signup?error=auth");
    }

    const user = data.user;
    if (user && fullName) {
      await supabase.from("profiles").update({ full_name: fullName }).eq("id", user.id);
    }

    redirect("/dashboard");
  }

  const err = Array.isArray(sp.error) ? sp.error[0] : sp.error;
  const errorMessage =
    err === "missing"
      ? "Email and password are required."
      : err === "auth"
        ? "Could not create an account. Try a different email."
        : null;

  return (
    <AuthCard
      title="Create account"
      subtitle="Start with a single workspace for your organisation."
    >
      <form action={signUp} className="space-y-4">
        {errorMessage ? (
          <p className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">
            {errorMessage}
          </p>
        ) : null}
        <div className="space-y-2">
          <Label htmlFor="full_name">Full name (optional)</Label>
          <Input id="full_name" name="full_name" autoComplete="name" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" autoComplete="email" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            name="password"
            type="password"
            autoComplete="new-password"
            required
          />
        </div>

        <Button type="submit" className="w-full">
          Create account
        </Button>

        <p className="text-center text-sm text-ink-muted">
          Already have an account?{" "}
          <Link className="font-medium text-ink underline-offset-4 hover:underline" href="/login">
            Sign in
          </Link>
        </p>
      </form>
    </AuthCard>
  );
}
