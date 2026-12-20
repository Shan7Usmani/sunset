import { prisma } from "@/lib/db";
import { notFound } from "next/navigation";
import ServiceDetail from "./service-detail";

export const dynamic = "force-dynamic";

export default async function ServicePage({ params }: { params: { id: string } }) {
  const [service, allServices] = await Promise.all([
    prisma.service.findUnique({
      where: { id: params.id },
      include: {
        dependsOn: { include: { to: true }, orderBy: { to: { name: "asc" } } },
        dependedBy: { include: { from: true }, orderBy: { from: { name: "asc" } } },
      },
    }),
    prisma.service.findMany({ select: { id: true, name: true, status: true }, orderBy: { name: "asc" } }),
  ]);
  if (!service) notFound();

  const plain = {
    ...service,
    sunsetDate: service.sunsetDate ? service.sunsetDate.toISOString().slice(0, 10) : null,
    createdAt: service.createdAt.toISOString(),
    updatedAt: service.updatedAt.toISOString(),
    dependsOn: service.dependsOn.map(d => ({ ...d, to: { ...d.to, sunsetDate: d.to.sunsetDate ? d.to.sunsetDate.toISOString() : null } })),
    dependedBy: service.dependedBy.map(d => ({ ...d, from: { ...d.from, sunsetDate: d.from.sunsetDate ? d.from.sunsetDate.toISOString() : null } })),
  };
  return <ServiceDetail service={plain as any} allServices={allServices} />;
}
