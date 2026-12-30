import Link from "next/link";
import { notFound } from "next/navigation";
import { deleteSubmission, setSubmissionStatus } from "@/app/actions/admin";
import { ConfirmButton } from "@/components/admin/ConfirmButton";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { buttonClass } from "@/components/ui/Button";
import { requireAdmin } from "@/lib/admin/auth";
import { getInbox, statusLabel } from "@/lib/admin/inbox";

const PAGE_SIZE = 25;

export default async function Inbox({
  params,
  searchParams,
}: {
  params: Promise<{ type: string }>;
  searchParams: Promise<{ page?: string }>;
}) {
  const [{ type }, query] = await Promise.all([params, searchParams]);
  const inbox = getInbox(type);
  if (!inbox) notFound();
  const { db } = await requireAdmin();

  const page = Math.max(1, Math.floor(Number(query.page)) || 1);
  const from = (page - 1) * PAGE_SIZE;
  const { data, count, error } = await db
    .from(inbox.table)
    .select("*", { count: "exact" })
    .order("created_at", { ascending: false })
    .range(from, from + PAGE_SIZE - 1);
  if (error) throw new Error(error.message);
  const rows = data as Record<string, string | null>[];
  const pages = Math.max(1, Math.ceil((count ?? 0) / PAGE_SIZE));

  return (
    <div className="grid gap-5">
      <h1 className="text-2xl font-bold">{inbox.label}</h1>

      {rows.length === 0 ? (
        <p className="surface p-7 text-ink">Nothing yet. New submissions from the website appear here.</p>
      ) : (
        <ul className="grid gap-4">
          {rows.map((row) => (
            <li key={row.id} className="surface p-5">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  {row.name && <p className="font-semibold">{row.name}</p>}
                  <a href={`mailto:${row.email}`} className="text-sm break-all text-link underline">{row.email}</a>
                </div>
                <div className="flex items-center gap-2 text-xs text-ink">
                  <time dateTime={row.created_at!}>
                    {new Date(row.created_at!).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" })} IST
                  </time>
                  <StatusBadge status={row.status!} />
                </div>
              </div>

              {inbox.fields.length > 0 && (
                <dl className="mt-4 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
                  {inbox.fields.map(([name, label]) =>
                    row[name] ? (
                      <div key={name} className={name === "message" || name === "topic" ? "sm:col-span-2" : undefined}>
                        <dt className="text-xs text-ink">{label}</dt>
                        <dd className="break-words whitespace-pre-wrap">{row[name]}</dd>
                      </div>
                    ) : null,
                  )}
                </dl>
              )}

              <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-line pt-3">
                {inbox.statuses.filter((s) => s !== row.status).map((s) => (
                  <form key={s} action={setSubmissionStatus.bind(null, type, row.id!)}>
                    <input type="hidden" name="status" value={s} />
                    <button className={buttonClass({ variant: "secondary", size: "sm" })}>Mark {statusLabel(s).toLowerCase()}</button>
                  </form>
                ))}
                <form action={deleteSubmission.bind(null, type, row.id!)}>
                  <ConfirmButton message="Delete this submission for good? This cannot be undone." className="rounded-full px-3 py-2 text-sm font-semibold text-[#b23c0c] hover:bg-mist">
                    Delete
                  </ConfirmButton>
                </form>
              </div>
            </li>
          ))}
        </ul>
      )}

      {pages > 1 && (
        <nav aria-label="Pages" className="flex items-center gap-3 text-sm">
          {page > 1 && <Link href={`/admin/inbox/${type}?page=${page - 1}`} className={buttonClass({ variant: "secondary", size: "sm" })}>Newer</Link>}
          <span>Page {page} of {pages}</span>
          {page < pages && <Link href={`/admin/inbox/${type}?page=${page + 1}`} className={buttonClass({ variant: "secondary", size: "sm" })}>Older</Link>}
        </nav>
      )}
    </div>
  );
}
