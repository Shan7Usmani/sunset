"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import AgentRelay from "@/components/reactbits/AgentRelay";
import { StatusBadge } from "@/components/badges";

type Service = {
  id: string; name: string; status: string; team: string; owner: string;
  sunsetDate: string | null; replacement: string | null;
};

const lanes = [
  { id: "active", name: "Active", task: "Healthy & supported", color: "#2f7d5c" },
  { id: "deprecated", name: "Deprecated", task: "Migration in progress", color: "#d9772b" },
  { id: "sunset", name: "Sunset", task: "Past end of life", color: "#b34b3c" },
  { id: "orphaned", name: "Orphaned", task: "No owner assigned", color: "#8a8884" },
];

function fmt(d: string | null) {
  if (!d) return "No date";
  return new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export default function SunsetRelay({ compact = false }: { compact?: boolean }) {
  const [lane, setLane] = useState("deprecated");
  const [services, setServices] = useState<Service[]>([]);

  useEffect(() => {
    let alive = true;
    fetch("/api/services", { cache: "no-store" })
      .then(r => (r.ok ? r.json() : []))
      .then(data => { if (alive && Array.isArray(data)) setServices(data); })
      .catch(() => {});
    return () => { alive = false; };
  }, []);

  const list = services.filter(s =>
    lane === "orphaned" ? (!s.owner.trim() && s.status !== "active") : s.status === lane
  ).slice(0, compact ? 3 : 6);

  return (
    <div className={`sunset-relay${compact ? " sunset-relay--compact" : ""}`}>
      <AgentRelay
        agents={lanes}
        value={lane}
        onChange={setLane}
        label="Lifecycle"
        width={compact ? 340 : 460}
        spacing={compact ? 8 : 12}
        duration={720}
        showTasks={!compact}
      />
      <div className="sunset-relay__results">
        <div className="sunset-relay__head">
          <span className="sunset-relay__title">{lanes.find(l => l.id === lane)?.name} services</span>
          <span className="sunset-relay__count">{list.length}</span>
        </div>
        {list.length === 0 ? (
          <div className="sunset-relay__empty">Nothing in this lane yet.</div>
        ) : (
          <ul className="sunset-relay__list">
            {list.map(s => (
              <li key={s.id} className="prow">
                <div>
                  <div className="prow-name"><Link href={`/services/${s.id}`}>{s.name}</Link></div>
                  <div className="prow-meta">{s.team}{s.owner ? ` / ${s.owner}` : " / no owner"}{s.replacement ? ` -> ${s.replacement}` : ""}</div>
                </div>
                <div className="prow-right">
                  <StatusBadge status={s.status} />
                  <div className="prow-date">{fmt(s.sunsetDate)}</div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
