import Link from "next/link";
import { deleteSeo, saveSeo } from "@/app/actions/admin";
import { AdminForm } from "@/components/admin/AdminForm";
import { ConfirmButton } from "@/components/admin/ConfirmButton";
import { requireAdmin } from "@/lib/admin/auth";

export default async function Seo({ searchParams }: { searchParams: Promise<{ path?: string }> }) {
  const { path } = await searchParams;
  const { db } = await requireAdmin();
  const { data, error } = await db.from("page_seo").select("path, title, description").order("path");
  if (error) throw new Error(error.message);
  const current = data.find((r) => r.path === path);

  return (
    <div className="grid max-w-3xl gap-5">
      <h1 className="text-2xl font-bold">SEO metadata</h1>
      <p className="text-ink">
        Override the search title and description of any page by its path. Products, industries and other entries also have SEO fields in their own editor.
      </p>

      {data.length > 0 && (
        <ul className="surface divide-y divide-line">
          {data.map((row) => (
            <li key={row.path} className="flex flex-wrap items-center justify-between gap-3 p-4">
              <div className="min-w-0">
                <p className="font-semibold break-all">{row.path}</p>
                <p className="text-sm text-ink">{row.title || row.description}</p>
              </div>
              <div className="flex items-center gap-2 text-sm font-semibold">
                <Link href={`/admin/seo?path=${encodeURIComponent(row.path)}`} className="rounded-full px-3 py-1.5 text-link hover:bg-mist">Edit</Link>
                <form action={deleteSeo.bind(null, row.path)}>
                  <ConfirmButton message={`Remove the override for ${row.path}?`} className="rounded-full px-3 py-1.5 text-[#b23c0c] hover:bg-mist">Remove</ConfirmButton>
                </form>
              </div>
            </li>
          ))}
        </ul>
      )}

      <AdminForm
        key={current?.path ?? "new"}
        action={saveSeo}
        initial={{ path: current?.path ?? "", title: current?.title ?? "", description: current?.description ?? "" }}
        submitLabel="Save SEO details"
        sections={[{ title: current ? `Edit ${current.path}` : "Add an override", fields: [
          { name: "path", label: "Page path", type: "text", required: true, help: "For example / or /products" },
          { name: "title", label: "Title", type: "text" },
          { name: "description", label: "Description", type: "textarea" },
        ] }]}
      />
    </div>
  );
}
