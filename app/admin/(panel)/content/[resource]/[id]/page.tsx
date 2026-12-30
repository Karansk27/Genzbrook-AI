import { notFound } from "next/navigation";
import { EntryEditor } from "@/components/admin/EntryEditor";
import { requireAdmin } from "@/lib/admin/auth";
import { getResource } from "@/lib/admin/resources";

export default async function EditEntry({ params }: { params: Promise<{ resource: string; id: string }> }) {
  const { resource: key, id } = await params;
  const resource = getResource(key);
  if (!resource || !/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const { db } = await requireAdmin();

  const { data } = await db.from(resource.table).select("*").eq("id", id).maybeSingle();
  if (!data) notFound();

  return (
    <div className="grid max-w-3xl gap-5">
      <h1 className="text-2xl font-bold">Edit {resource.singular}</h1>
      <EntryEditor db={db} resourceKey={key} resource={resource} row={data} />
    </div>
  );
}
