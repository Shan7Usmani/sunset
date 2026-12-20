import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();
  const { fromId, toId, note } = body;
  if (!fromId || !toId) return NextResponse.json({ error: "fromId and toId required" }, { status: 400 });
  if (fromId === toId) return NextResponse.json({ error: "A service cannot depend on itself" }, { status: 400 });
  try {
    const dep = await prisma.dependency.create({ data: { fromId, toId, note: note?.trim() || null } });
    return NextResponse.json(dep, { status: 201 });
  } catch (e: any) {
    if (e?.code === "P2002") return NextResponse.json({ error: "Dependency already exists" }, { status: 409 });
    throw e;
  }
}

export async function DELETE(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) return NextResponse.json({ error: "id required" }, { status: 400 });
  await prisma.dependency.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
