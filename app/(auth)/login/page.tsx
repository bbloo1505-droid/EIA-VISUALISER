import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthCard } from "@/components/auth/AuthCard";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { createClient } from "@/lib/supabase/server";

export default async function LoginPage({
  searchParams,
}: {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = (await searchParams) ?? {};
  const nextRaw = sp.next;
  const next = Array.isArray(nextRaw) ? nextRaw[0] : nextRaw;

  async function signIn(formData: FormData) {
    "use server";

    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");

    if (!email || !password) {
      redirect("/login?error=missing");
    }

    const supabase = await createClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      redirect("/login?error=auth");
    }

    redirect(next && next.startsWith("/") ? next : "/dashboard");
  }

  const err = Array.isArray(sp.error) ? sp.error[0] : sp.error;
  const errorMessage =
    err === "missing"
      ? "Email and password are required."
      : err === "auth"
        ? "Sign in failed. Check your details and try again."
        : null;

  return (
    <AuthCard title="Sign in" subtitle="Use your work email and password.">
      <form action={signIn} className="space-y-4">
        {errorMessage ? (
          <p className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">
            {errorMessage}
          </p>
        ) : null}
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
            autoComplete="current-password"
            required
          />
        </div>

        <Button type="submit" className="w-full">
          Continue
        </Button>

        <p className="text-center text-sm text-ink-muted">
          No account?{" "}
          <Link className="font-medium text-ink underline-offset-4 hover:underline" href="/signup">
            Create one
          </Link>
        </p>
      </form>
    </AuthCard>
  );
}
