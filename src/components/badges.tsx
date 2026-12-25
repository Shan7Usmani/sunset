"use client";
import ShinyText from "@/components/reactbits/ShinyText";

export function StatusBadge({ status }: { status: string }) {
  const cls = status === "active" ? "badge-active" : status === "deprecated" ? "badge-deprecated" : "badge-sunset";
  const label = status === "active" ? "Active" : status === "deprecated" ? "Deprecated" : "Sunset";
  return <span className={`badge ${cls}`}><span className="badge-dot" /><ShinyText text={label} speed={5} color="currentColor" shineColor="#ffffff" /></span>;
}

export function TierBadge({ tier }: { tier: string }) {
  const cls = tier === "critical" ? "badge-critical" : tier === "experimental" ? "badge-experimental" : "badge-internal";
  const label = tier.charAt(0).toUpperCase() + tier.slice(1);
  return <span className={`badge ${cls}`}>{label}</span>;
}
