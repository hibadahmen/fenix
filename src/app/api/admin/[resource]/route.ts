import { NextResponse } from "next/server";
import { createRecord, isResourceName, listRecords } from "@/lib/admin-store";

export async function GET(
  request: Request,
  context: { params: Promise<{ resource: string }> },
) {
  const { resource } = await context.params;
  if (!isResourceName(resource)) {
    return NextResponse.json({ error: "Ressource inconnue" }, { status: 404 });
  }

  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q")?.toLowerCase();
  const status = searchParams.get("status");
  const records = listRecords(resource).filter((record) => {
    const matchesQuery = query ? JSON.stringify(record).toLowerCase().includes(query) : true;
    const matchesStatus = status ? record.status === status || record.active === (status === "active") : true;
    return matchesQuery && matchesStatus;
  });

  return NextResponse.json({ data: records, meta: { total: records.length } });
}

export async function POST(
  request: Request,
  context: { params: Promise<{ resource: string }> },
) {
  const { resource } = await context.params;
  if (!isResourceName(resource)) {
    return NextResponse.json({ error: "Ressource inconnue" }, { status: 404 });
  }

  const payload = await request.json();
  if (!payload || typeof payload !== "object") {
    return NextResponse.json({ error: "Payload invalide" }, { status: 422 });
  }

  const record = createRecord(resource, payload);
  return NextResponse.json({ data: record }, { status: 201 });
}
