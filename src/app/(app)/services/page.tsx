import { prisma } from "@/lib/db";
import CatalogClient from "./catalog-client";

export const dynamic = "force-dynamic";

export default async function ServicesPage() {
  const services = await prisma.service.findMany({
    include: { _count: { select: { dependedBy: true } } },
    orderBy: [{ status: "asc" }, { sunsetDate: "asc" }, { name: "asc" }],
  });
  const teams = Array.from(new Set(services.map(s => s.team))).sort();
  const plain = services.map(s => ({
    id: s.id,
    name: s.name,
    description: s.description,
    owner: s.owner,
    team: s.team,
    status: s.status,
    tier: s.tier,
    sunsetDate: s.sunsetDate ? s.sunsetDate.toISOString() : null,
    replacement: s.replacement,
    dependents: s._count.dependedBy,
  }));
  return <CatalogClient initial={plain} teams={teams} />;
}
