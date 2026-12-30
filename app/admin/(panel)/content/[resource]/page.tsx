import Link from "next/link";
import { notFound } from "next/navigation";
import { deleteEntry, setEntryStatus } from "@/app/actions/admin";
import { ConfirmButton } from "@/components/admin/ConfirmButton";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { buttonClass } from "@/components/ui/Button";
import { requireAdmin } from "@/lib/admin/auth";
import { statuses } from "@/lib/admin/form";
import { statusLabel } from "@/lib/admin/inbox";
import { getResource } from "@/lib/admin/resources";

const verbs = { published: "Publish", draft: "Move to draft", archived: "Archive" };
const action = "rounded-full px-3 py-1.5 text-sm font-semibold hover:bg-mist";

export default async function ContentList({
  params,
  searchParams,
}: {
  params: Promise<{ resource: string }>;
  searchParams: Promise<{ saved?: string; status?: string }>;
}) {
  const [{ resource: key }, { saved, status }] = await Promise.all([params, searchParams]);
  const resource = getResource(key);
  if (!resource) notFound();
  const { db } = await requireAdmin();

  let query = db.from(resource.table).select("id, slug, title, status, sort_order, updated_at").order("sort_order").order("title");
  const filter = statuses.find((s) => s === status);
  if (filter) query = query.eq("status", filter);
  const { data, error } = await query;
  if (error) throw new Error(error.message);

  return (
    <div className="grid gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">{resource.label}</h1>
        <Link href={`/admin/content/${key}/new`} className={buttonClass()}>Add {resource.singular}</Link>
      </div>

      {saved && <p role="status" className="rounded-xl border border-[#9fdcd2] bg-[#effbf9] px-4 py-3 text-sm font-medium">Saved.</p>}

      <nav aria-label="Filter by status" className="flex flex-wrap gap-2 text-sm">
        {[undefined, ...statuses].map((s) => (
          <Link
            key={s ?? "all"}
            href={s ? `/admin/content/${key}?status=${s}` : `/admin/content/${key}`}
            aria-current={filter === s ? "true" : undefined}
            className="rounded-full border border-line bg-surface px-4 py-1.5 font-medium aria-[current]:border-blue aria-[current]:bg-mist"
          >
            {s ? statusLabel(s) : "All"}
          </Link>
        ))}
      </nav>

      {data.length === 0 ? (
        <p className="surface p-7 text-ink">
          Nothing here yet. Add a {resource.singular}, or run <code>supabase/seed.sql</code> to load the starting content.
        </p>
      ) : (
        <ul className="surface divide-y divide-line">
          {data.map((row) => (
            <li key={row.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
              <div className="min-w-0">
                <Link href={`/admin/content/${key}/${row.id}`} className="font-semibold hover:text-link">{row.title}</Link>
                <p className="mt-1 flex flex-wrap items-center gap-2 text-xs text-ink">
                  <StatusBadge status={row.status} />
                  <span>{row.slug}</span>
                  <span>Updated {new Date(row.updated_at).toLocaleDateString("en-IN", { dateStyle: "medium", timeZone: "Asia/Kolkata" })}</span>
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-1">
                <Link href={`/admin/content/${key}/${row.id}`} className={`${action} text-link`}>Edit</Link>
                {row.status === "published" && resource.publicPath && (
                  <Link href={resource.publicPath(row.slug)} className={`${action} text-link`}>View</Link>
                )}
                {statuses.filter((s) => s !== row.status).map((s) => (
                  <form key={s} action={setEntryStatus.bind(null, key, row.id)}>
                    <input type="hidden" name="status" value={s} />
                    <button className={action}>{verbs[s]}</button>
                  </form>
                ))}
                <form action={deleteEntry.bind(null, key, row.id)}>
                  <ConfirmButton message={`Delete "${row.title}" for good? This cannot be undone.`} className={`${action} text-[#b23c0c]`}>
                    Delete
                  </ConfirmButton>
                </form>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
