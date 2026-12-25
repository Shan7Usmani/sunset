"use client";
import Link from "next/link";
import DecryptedText from "@/components/bits/DecryptedText";
import SpotlightCard from "@/components/bits/SpotlightCard";
import AnimatedContent from "@/components/bits/AnimatedContent";
import { useServices, fmtDate, daysUntil } from "@/components/story/data";
import {
  StatusBadge, TierBadge, Kicker, StarLink, MetricCard, RelayWidget,
  SignalWidget, ReadinessDial, ConfidenceRating, MigrationDiff, ChapterBlock,
} from "@/components/story/primitives";

export default function DashboardPage() {
  const { services, loading } = useServices();
  const active = services.filter(s => s.status === "active").length;
  const deprecated = services.filter(s => s.status === "deprecated");
  const sunset = services.filter(s => s.status === "sunset");
  const orphaned = services.filter(s => !s.owner.trim() && s.status !== "active").length;
  const upcoming = services
    .filter(s => s.status !== "active" && s.sunsetDate)
    .sort((a, b) => (daysUntil(a.sunsetDate) ?? 9999) - (daysUntil(b.sunsetDate) ?? 9999))
    .slice(0, 6);
  const highImpact = services
    .filter(s => s.status !== "active" && (s.dependents || 0) > 0)
    .sort((a, b) => (b.dependents || 0) - (a.dependents || 0))
    .slice(0, 5);

  return (
    <main className="page">
      <div className="dossier-hero" style={{ paddingTop: 64 }}>
        <div>
          <Kicker text="Act 01 · Overview" />
          <h1 className="title"><DecryptedText text="What is going away" speed={35} maxIterations={8} animateCharacters={false} color="#f5f1e9" /></h1>
          <p className="lead">Live signals from the registry. Deprecations, owners, and the blast radius in one view.</p>
        </div>
        <StarLink href="/services/new" label="Register service" />
      </div>

      <div className="grid-4">
        <MetricCard label="Active services" value={active} meta="healthy and supported" tone="good" />
        <MetricCard label="Deprecated" value={deprecated.length} meta="migration in progress" tone="warn" />
        <MetricCard label="Sunset" value={sunset.length} meta="past end of life" tone="danger" />
        <MetricCard label="Orphaned" value={orphaned} meta="no owner assigned" />
      </div>

      <ChapterBlock delay={.05}>
        <div className="card" style={{ marginTop: 22 }}>
          <div className="card-head"><div><div className="fx-kicker">Lifecycle relay</div><h3 className="h3">Route between states</h3></div><span className="muted" style={{ fontSize: 13 }}>Live registry data</span></div>
          <RelayWidget services={services} />
        </div>
      </ChapterBlock>

      <div className="grid-3" style={{ marginTop: 22 }}>
        <SpotlightCard className="card" spotlightColor="rgba(255,122,53,.14)">
          <div className="card-head"><div><div className="fx-kicker">Readiness</div><h3 className="h3">Migration dial</h3></div></div>
          <div className="center"><ReadinessDial initial={54} /></div>
        </SpotlightCard>
        <SpotlightCard className="card" spotlightColor="rgba(245,183,77,.14)">
          <div className="card-head"><div><div className="fx-kicker">Signal</div><h3 className="h3">System pulse</h3></div></div>
          <div className="center" style={{ minHeight: 250 }}><SignalWidget /></div>
        </SpotlightCard>
        <SpotlightCard className="card" spotlightColor="rgba(70,191,166,.14)">
          <div className="card-head"><div><div className="fx-kicker">Confidence</div><h3 className="h3">Team rating</h3></div></div>
          <ConfidenceRating />
        </SpotlightCard>
      </div>

      <div className="grid-2" style={{ marginTop: 22 }}>
        <AnimatedContent distance={26} direction="vertical" duration={.6}>
          <div className="card">
            <div className="card-head"><div><div className="fx-kicker">On the calendar</div><h3 className="h3">Upcoming sunsets</h3></div></div>
            {upcoming.length === 0 ? <div className="empty">{loading ? "Loading the registry..." : "No dates on the radar."}</div> : (
              <ul className="list">
                {upcoming.map(s => {
                  const d = daysUntil(s.sunsetDate);
                  return (
                    <li className="list-item" key={s.id}>
                      <div><div className="list-title"><Link href={`/services/${s.id}`}>{s.name}</Link></div><div className="list-meta">{s.team}{s.owner ? ` / ${s.owner}` : " / no owner"}</div></div>
                      <div className="list-right"><StatusBadge status={s.status} /><div style={{ marginTop: 6, color: d !== null && d < 0 ? "var(--crimson)" : undefined }}>{fmtDate(s.sunsetDate)}{d !== null ? ` (${d < 0 ? `${Math.abs(d)}d overdue` : `${d}d`})` : ""}</div></div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </AnimatedContent>

        <AnimatedContent distance={26} direction="vertical" duration={.6} delay={.1}>
          <div className="card">
            <div className="card-head"><div><div className="fx-kicker">Blast radius</div><h3 className="h3">High-impact deprecations</h3></div></div>
            {highImpact.length === 0 ? <div className="empty">No blocked migrations right now.</div> : (
              <ul className="list">
                {highImpact.map(s => (
                  <li className="list-item" key={s.id}>
                    <div><div className="list-title"><Link href={`/services/${s.id}`}>{s.name}</Link></div><div className="list-meta">{s.team}</div></div>
                    <div className="list-right"><span style={{ fontFamily: "var(--serif)", fontSize: 26, color: "var(--crimson)" }}>{s.dependents}</span> dependents</div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </AnimatedContent>
      </div>

      <div className="card" style={{ marginTop: 22 }}>
        <div className="card-head"><div><div className="fx-kicker">Policy engine</div><h3 className="h3">Suggested migration edit</h3></div></div>
        <MigrationDiff />
      </div>

      <ChapterBlock delay={.05}>
        <div className="card" style={{ marginTop: 22 }}>
          <div className="card-head"><div><div className="fx-kicker">Registry</div><h3 className="h3">Recent services</h3></div><Link className="btn btn-secondary btn-sm" href="/services">View all</Link></div>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Service</th><th>Owner</th><th>Team</th><th>Status</th><th>Tier</th><th>Sunset date</th></tr></thead>
              <tbody>
                {services.slice(0, 8).map(s => (
                  <tr key={s.id}>
                    <td className="list-title"><Link href={`/services/${s.id}`}>{s.name}</Link></td>
                    <td className="muted">{s.owner || <span style={{ color: "var(--crimson)" }}>No owner</span>}</td>
                    <td className="muted">{s.team}</td>
                    <td><StatusBadge status={s.status} /></td>
                    <td><TierBadge tier={s.tier} /></td>
                    <td className="muted">{fmtDate(s.sunsetDate)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </ChapterBlock>
    </main>
  );
}
