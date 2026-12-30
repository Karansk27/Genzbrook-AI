import Link from "next/link";
import { signOut } from "@/app/actions/admin";
import { AdminNav } from "@/components/admin/AdminNav";
import { Logo } from "@/components/navigation/Logo";
import { buttonClass } from "@/components/ui/Button";
import { requireAdmin } from "@/lib/admin/auth";
import { inboxTypes } from "@/lib/admin/inbox";
import { resources } from "@/lib/admin/resources";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const { db, user } = await requireAdmin();

  const inbox = await Promise.all(
    Object.entries(inboxTypes).map(async ([key, type]) => {
      if (key === "subscribers") return { href: `/admin/inbox/${key}`, label: type.label };
      const { count } = await db.from(type.table).select("id", { count: "exact", head: true }).eq("status", "new");
      return { href: `/admin/inbox/${key}`, label: type.label, badge: count ?? 0 };
    }),
  );

  const groups = [
    { title: "Overview", links: [{ href: "/admin", label: "Dashboard" }] },
    { title: "Content", links: Object.entries(resources).map(([key, r]) => ({ href: `/admin/content/${key}`, label: r.label })) },
    { title: "Inbox", links: inbox },
    { title: "Website", links: [{ href: "/admin/settings", label: "Website content" }, { href: "/admin/seo", label: "SEO metadata" }] },
  ];

  return (
    <div className="mx-auto grid max-w-[90rem] gap-6 p-4 lg:grid-cols-[15rem_minmax(0,1fr)] lg:p-6">
      <aside className="surface flex min-w-0 flex-col gap-5 self-start p-4 lg:sticky lg:top-6">
        <Logo />
        <AdminNav groups={groups} />
        <div className="border-t border-line pt-4">
          <p className="truncate text-xs text-ink">{user.email}</p>
          <div className="mt-2 flex gap-2">
            <form action={signOut}>
              <button className={buttonClass({ variant: "secondary", size: "sm" })}>Sign out</button>
            </form>
            <Link href="/" className={buttonClass({ variant: "ghost", size: "sm" })}>View site</Link>
          </div>
        </div>
      </aside>
      <main className="min-w-0 pb-16">{children}</main>
    </div>
  );
}
