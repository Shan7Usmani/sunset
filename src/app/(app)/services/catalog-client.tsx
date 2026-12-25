"use client";
import BlurText from "@/components/reactbits/BlurText";
import ShinyText from "@/components/reactbits/ShinyText";
import CountUp from "@/components/reactbits/CountUp";
import AnimatedContent from "@/components/reactbits/AnimatedContent";

import Link from "next/link";
import { useMemo, useState } from "react";
import { StatusBadge, TierBadge } from "@/components/badges";

type Service = {
  id: string; name: string; description: string; owner: string; team: string;
  status: string; tier: string; sunsetDate: string | null; replacement: string | null; dependents: number;
};

function fmtDate(iso: string | null) {
  if (!iso) return "-";
  return new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}
function daysUntil(iso: string | null) {
  if (!iso) return null;
  const d = new Date(iso); const now = new Date();
  const a = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const b = Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
  return Math.round((b - a) / 86400000);
}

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
      if (needle) {
        const hay = `${s.name} ${s.description} ${s.owner} ${s.team} ${s.replacement || ""}`.toLowerCase();
        if (!hay.includes(needle)) return false;
      }
      return true;
    });
  }, [initial, q, status, tier, team]);

  return (
    <div>
      <div className="page-head">
        <div>
          <div className="page-kicker">Catalog</div>
          <h1 className="page-title"><BlurText text="Services" delay={80} animateBy="letters" direction="top" /></h1>
          <p className="page-sub"><ShinyText text="Every service, its owner, and its sunset plan. Filter to find what is at risk." speed={4} color="#a9a6a0" shineColor="#ff7a35" /></p>
        </div>
        <Link className="btn btn-primary" href="/services/new">Register service</Link>
      </div>

      <div className="panel">
        <div className="panel-head">
          <div className="filters">
            <input className="input" placeholder="Search name, owner, team..." value={q} onChange={e => setQ(e.target.value)} />
            <select className="select" value={status} onChange={e => setStatus(e.target.value)}>
              <option value="all">All statuses</option>
              <option value="active">Active</option>
              <option value="deprecated">Deprecated</option>
              <option value="sunset">Sunset</option>
            </select>
            <select className="select" value={tier} onChange={e => setTier(e.target.value)}>
              <option value="all">All tiers</option>
              <option value="critical">Critical</option>
              <option value="internal">Internal</option>
              <option value="experimental">Experimental</option>
            </select>
            <select className="select" value={team} onChange={e => setTeam(e.target.value)}>
              <option value="all">All teams</option>
              {teams.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <div className="panel-sub" style={{ margin: 0 }}><CountUp to={filtered.length} duration={0.8} /> service{filtered.length === 1 ? "" : "s"}</div>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Service</th>
                <th>Owner</th>
                <th>Team</th>
                <th>Status</th>
                <th>Tier</th>
                <th>Sunset date</th>
                <th>Dependents</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(s => {
                const d = daysUntil(s.sunsetDate);
                return (
                  <tr key={s.id}>
                    <td>
                      <div className="td-name"><Link href={`/services/${s.id}`}>{s.name}</Link></div>
                      <div className="td-muted" style={{ fontSize: 12, marginTop: 3, maxWidth: 360, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{s.description}</div>
                    </td>
                    <td className="td-muted">{s.owner || <span style={{ color: '#ff6659' }}>No owner</span>}</td>
                    <td className="td-muted">{s.team}</td>
                    <td><StatusBadge status={s.status} /></td>
                    <td><TierBadge tier={s.tier} /></td>
                    <td className="td-muted">
                      {fmtDate(s.sunsetDate)}
                      {d !== null && s.status !== "active" && (
                        <span style={{ marginLeft: 8, color: d < 0 ? '#ff6659' : d <= 30 ? '#f5b74d' : '#78756f', fontSize: 12 }}>
                          {d < 0 ? `${Math.abs(d)}d overdue` : `${d}d left`}
                        </span>
                      )}
                    </td>
                    <td className="td-muted">{s.dependents}</td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr><td colSpan={7}><div className="empty"><div className="empty-title">No matches</div>Try clearing a filter or registering a new service.</div></td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

