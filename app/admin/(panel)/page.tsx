import Link from "next/link";
import { requireAdmin } from "@/lib/admin/auth";
import { inboxTypes } from "@/lib/admin/inbox";
import { resources } from "@/lib/admin/resources";

export default async function Dashboard() {
  const { db } = await requireAdmin();

  const count = async (table: string, status?: string) => {
    let query = db.from(table).select("id", { count: "exact", head: true });
    if (status) query = query.eq("status", status);
    const { count: total, error } = await query;
    if (error) throw new Error(error.message);
    return total ?? 0;
  };

  const content = await Promise.all(
    Object.entries(resources).map(async ([key, r]) => ({
      key,
      label: r.label,
      published: await count(r.table, "published"),
      draft: await count(r.table, "draft"),
      archived: await count(r.table, "archived"),
    })),
  );
  const inbox = await Promise.all(
    Object.entries(inboxTypes).map(async ([key, t]) => ({
      key,
      label: t.label,
      total: await count(t.table),
      fresh: key === "subscribers" ? await count(t.table, "subscribed") : await count(t.table, "new"),
    })),
  );

  return (
    <div className="grid gap-8">
      <h1 className="text-2xl font-bold">Dashboard</h1>

      <section aria-labelledby="inbox-h">
        <h2 id="inbox-h" className="h-card mb-3">Inbox</h2>
        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {inbox.map((i) => (
            <li key={i.key}>
              <Link href={`/admin/inbox/${i.key}`} className="surface spotlight block p-5">
                <p className="text-sm font-semibold">{i.label}</p>
                <p className="mt-2 font-display text-3xl font-bold">{i.fresh}</p>
                <p className="text-sm text-ink">{i.key === "subscribers" ? "subscribed" : "new"}, {i.total} in total</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="content-h">
        <h2 id="content-h" className="h-card mb-3">Content</h2>
        <div className="surface overflow-x-auto">
          <table className="w-full min-w-[28rem] text-left text-sm">
            <thead className="border-b border-line text-ink">
              <tr>
                <th scope="col" className="p-4 font-semibold">Section</th>
                <th scope="col" className="p-4 font-semibold">Published</th>
                <th scope="col" className="p-4 font-semibold">Draft</th>
                <th scope="col" className="p-4 font-semibold">Archived</th>
              </tr>
            </thead>
            <tbody>
              {content.map((c) => (
                <tr key={c.key} className="border-b border-line last:border-0">
                  <th scope="row" className="p-4 font-semibold">
                    <Link href={`/admin/content/${c.key}`} className="text-link underline">{c.label}</Link>
                  </th>
                  <td className="p-4">{c.published}</td>
                  <td className="p-4">{c.draft}</td>
                  <td className="p-4">{c.archived}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
