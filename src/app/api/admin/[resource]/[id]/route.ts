import { NextResponse } from "next/server";
import { deleteRecord, isResourceName, updateRecord } from "@/lib/admin-store";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ resource: string; id: string }> },
) {
  const { resource, id } = await context.params;
  if (!isResourceName(resource)) {
    return NextResponse.json({ error: "Ressource inconnue" }, { status: 404 });
  }

  const payload = await request.json();
  const record = updateRecord(resource, id, payload);
  if (!record) {
    return NextResponse.json({ error: "Enregistrement introuvable" }, { status: 404 });
  }

  return NextResponse.json({ data: record });
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ resource: string; id: string }> },
) {
  const { resource, id } = await context.params;
  if (!isResourceName(resource)) {
    return NextResponse.json({ error: "Ressource inconnue" }, { status: 404 });
  }

  const deleted = deleteRecord(resource, id);
  if (!deleted) {
    return NextResponse.json({ error: "Enregistrement introuvable" }, { status: 404 });
  }

  return NextResponse.json({ data: { id, deleted: true } });
}
