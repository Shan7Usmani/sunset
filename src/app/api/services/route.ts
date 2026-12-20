import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = (searchParams.get("q") || "").toLowerCase();
  const status = searchParams.get("status") || "";
  const tier = searchParams.get("tier") || "";
  const team = searchParams.get("team") || "";

  const services = await prisma.service.findMany({
    include: { _count: { select: { dependedBy: true, dependsOn: true } } },
    orderBy: [{ status: "asc" }, { name: "asc" }],
  });

  const filtered = services.filter((s) => {
    if (status && s.status !== status) return false;
    if (tier && s.tier !== tier) return false;
    if (team && s.team !== team) return false;
    if (q) {
      const hay = `${s.name} ${s.description} ${s.owner} ${s.team} ${s.replacement || ""}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  return NextResponse.json(filtered);
}

export async function POST(request: Request) {
  const body = await request.json();
  const { name, description, owner, team, status, sunsetDate, replacement, migrationDoc, tier } = body;
  if (!name || !description || !team) {
    return NextResponse.json({ error: "name, description, and team are required" }, { status: 400 });
  }
  const service = await prisma.service.create({
    data: {
      name: String(name).trim(),
      description: String(description).trim(),
      owner: String(owner || "").trim(),
      team: String(team).trim(),
      status: ["active", "deprecated", "sunset"].includes(status) ? status : "active",
      sunsetDate: sunsetDate ? new Date(sunsetDate) : null,
      replacement: replacement ? String(replacement).trim() : null,
      migrationDoc: migrationDoc ? String(migrationDoc).trim() : null,
      tier: ["critical", "internal", "experimental"].includes(tier) ? tier : "internal",
    },
  });
  return NextResponse.json(service, { status: 201 });
}
