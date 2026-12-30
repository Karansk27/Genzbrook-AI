import Link from "next/link";
import { signIn, signOut } from "@/app/actions/admin";
import { AdminForm } from "@/components/admin/AdminForm";
import { Logo } from "@/components/navigation/Logo";
import { buttonClass } from "@/components/ui/Button";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;

  return (
    <main className="mx-auto grid min-h-dvh w-[min(100%-2.5rem,28rem)] content-center gap-6 py-12">
      <div className="justify-self-center"><Logo /></div>
      <h1 className="text-center text-2xl font-bold">Admin sign in</h1>

      {!isSupabaseConfigured ? (
        <div className="surface grid gap-3 p-6 text-sm leading-6">
          <p className="font-semibold">The admin dashboard is not connected yet.</p>
          <p className="text-ink">
            Add your Supabase URL and keys to the environment variables, run the database migration and seed, create your user and give it the admin role.
            The steps are in README.md under &quot;Supabase setup&quot;.
          </p>
          <Link href="/" className="font-medium text-link underline">Back to the website</Link>
        </div>
      ) : (
        <>
          {error === "forbidden" && (
            <div className="rounded-2xl border border-[#f2c4ad] bg-[#fff4ee] p-5 text-sm">
              <p>This account is signed in but does not have the admin role.</p>
              <form action={signOut} className="mt-3">
                <button className={buttonClass({ variant: "secondary", size: "sm" })}>Sign out</button>
              </form>
            </div>
          )}
          <AdminForm
            action={signIn}
            submitLabel="Sign in"
            sections={[{ fields: [
              { name: "email", label: "Email", type: "email", required: true },
              { name: "password", label: "Password", type: "password", required: true },
            ] }]}
          />
        </>
      )}
    </main>
  );
}
