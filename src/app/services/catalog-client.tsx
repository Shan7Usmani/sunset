"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import DecryptedText from "@/components/bits/DecryptedText";
import RubberSegment from "@/components/bits/RubberSegment";
import GlideSelect from "@/components/bits/GlideSelect";
import CountUp from "@/components/bits/CountUp";
import { StatusBadge, TierBadge, Kicker, StarLink } from "@/components/story/primitives";
import { fmtDate, daysUntil } from "@/components/story/data";

type Service = {
  id: string; name: string; description: string; owner: string; team: string;
  status: string; tier: string; sunsetDate: string | null; replacement: string | null; dependents: number;
};

export default function CatalogClient({ initial, teams }: { initial: Service[]; teams: string[] }) {
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("all");
  const [tier, setTier] = useState("all");
  const [team, setTeam] = useState("all");

  const filtered = useMemo(() => {
    const needle = q.toLowerCase().trim();
    return initial.filter(s => {
      if (status !== "all" && s.status !== status) return false;
      if (tier !== "all" && s.tier !== tier) return false;
      if (team !== "all" && s.team !== team) return false;
      if (needle && !`${s.name} ${s.description} ${s.owner} ${s.team} ${s.replacement || ""}`.toLowerCase().includes(needle)) return false;
      return true;
    });
  }, [initial, q, status, tier, team]);

  return (
    <main className="page">
      <div className="dossier-hero" style={{ paddingTop: 64 }}>
        <div>
          <Kicker text="Act 02 · The registry" />
          <h1 className="title"><DecryptedText text="Every service, every story" speed={30} maxIterations={6} animateCharacters={false} color="#f5f1e9" /></h1>
          <p className="lead">Filter the record by lifecycle, tier, or team. Find what is at risk before it becomes an incident.</p>
        </div>
        <StarLink href="/services/new" label="Register service" />
      </div>

      <div className="search-row">
        <input className="input" style={{ minWidth: 280, flex: "1 1 280px" }} placeholder="Search name, owner, team, replacement..." value={q} onChange={e => setQ(e.target.value)} />
        <RubberSegment
          items={[
            { value: "all", label: "All" },
            { value: "active", label: "Active" },
            { value: "deprecated", label: "Deprecated" },
            { value: "sunset", label: "Sunset" },
          ]}
          value={status}
          onChange={setStatus}
          trackColor="#141418"
          thumbColor="#ff7a35"
          activeTextColor="#08080a"
        />
        <GlideSelect
          options={["all", "critical", "internal", "experimental"]}
          value={tier}
          onChange={setTier}
          accentColor="#ff7a35"
          surfaceColor="#141418"
          highlightColor="#2a2a32"
          textColor="#f5f1e9"
          placeholder="Tier"
        />
        <GlideSelect
          options={["all", ...teams]}
          value={team}
          onChange={setTeam}
          accentColor="#ff7a35"
          surfaceColor="#141418"
          highlightColor="#2a2a32"
          textColor="#f5f1e9"
          placeholder="Team"
        />
        <span className="muted" style={{ fontSize: 13 }}><CountUp to={filtered.length} duration={.6} /> services</span>
      </div>

      <div className="card" style={{ padding: 0 }}>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Service</th><th>Owner</th><th>Team</th><th>Status</th><th>Tier</th><th>Sunset date</th><th>Dependents</th></tr></thead>
            <tbody>
              {filtered.map(s => {
                const d = daysUntil(s.sunsetDate);
                return (
                  <tr key={s.id}>
                    <td>
                      <div className="list-title"><Link href={`/services/${s.id}`}>{s.name}</Link></div>
                      <div className="list-meta" style={{ maxWidth: 360, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{s.description}</div>
                    </td>
                    <td className="muted">{s.owner || <span style={{ color: "var(--crimson)" }}>No owner</span>}</td>
                    <td className="muted">{s.team}</td>
                    <td><StatusBadge status={s.status} /></td>
                    <td><TierBadge tier={s.tier} /></td>
                    <td className="muted">
                      {fmtDate(s.sunsetDate)}
                      {d !== null && s.status !== "active" && <span style={{ marginLeft: 8, fontSize: 12, color: d < 0 ? "var(--crimson)" : d <= 30 ? "var(--gold)" : "var(--ink-faint)" }}>{d < 0 ? `${Math.abs(d)}d overdue` : `${d}d left`}</span>}
                    </td>
                    <td className="muted">{s.dependents}</td>
                  </tr>
                );
              })}
              {filtered.length === 0 && <tr><td colSpan={7}><div className="empty">No matches. Try clearing a filter or registering a new service.</div></td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
