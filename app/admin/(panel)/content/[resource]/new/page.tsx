import { notFound } from "next/navigation";
import { EntryEditor } from "@/components/admin/EntryEditor";
import { requireAdmin } from "@/lib/admin/auth";
import { getResource } from "@/lib/admin/resources";

export default async function NewEntry({ params }: { params: Promise<{ resource: string }> }) {
  const { resource: key } = await params;
  const resource = getResource(key);
  if (!resource) notFound();
  const { db } = await requireAdmin();

  return (
    <div className="grid max-w-3xl gap-5">
      <h1 className="text-2xl font-bold">New {resource.singular}</h1>
      <EntryEditor db={db} resourceKey={key} resource={resource} row={null} />
    </div>
  );
}
