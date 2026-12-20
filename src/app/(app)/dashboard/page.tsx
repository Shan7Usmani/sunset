import Link from "next/link";
import { prisma, daysUntil } from "@/lib/db";
import { StatusBadge, TierBadge } from "@/components/badges";

export const dynamic = "force-dynamic";

function fmtDate(d: Date | null) {
  if (!d) return "No date set";
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export default async function Home() {
  const [services, deps] = await Promise.all([
    prisma.service.findMany({ include: { dependedBy: true }, orderBy: { updatedAt: "desc" } }),
    prisma.dependency.findMany({ include: { from: true, to: true } }),
  ]);

  const active = services.filter(s => s.status === "active").length;
  const deprecated = services.filter(s => s.status === "deprecated");
  const sunset = services.filter(s => s.status === "sunset");
  const orphaned = services.filter(s => !s.owner.trim() && s.status !== "active");
  const upcoming = services
    .filter(s => s.status !== "active" && s.sunsetDate)
    .map(s => ({ ...s, days: daysUntil(s.sunsetDate) as number }))
    .sort((a, b) => a.days - b.days)
    .slice(0, 6);
  const highImpact = services
    .filter(s => s.status !== "active" && s.dependedBy.length > 0)
    .map(s => ({ ...s, dependents: s.dependedBy.length }))
    .sort((a, b) => b.dependents - a.dependents)
    .slice(0, 5);
  const recent = services.slice(0, 6);

  return (
    <div>
      <div className="page-head">
        <div>
          <div className="page-kicker">Overview</div>
          <h1 className="page-title">What is going away</h1>
          <p className="page-sub">Track service deprecations, owners, and migration impact before a sunset becomes an incident.</p>
        </div>
        <Link className="btn btn-primary" href="/services/new">Register service</Link>
      </div>

      <div className="stats">
        <div className="stat">
          <div className="stat-label">Active services</div>
          <div className="stat-value">{active}</div>
          <div className="stat-meta">healthy and supported</div>
        </div>
        <div className="stat">
          <div className="stat-label">Deprecated</div>
          <div className="stat-value warn">{deprecated.length}</div>
          <div className="stat-meta">migration in progress</div>
        </div>
        <div className="stat">
          <div className="stat-label">Sunset</div>
          <div className="stat-value danger">{sunset.length}</div>
          <div className="stat-meta">past end of life</div>
        </div>
        <div className="stat">
          <div className="stat-label">Orphaned</div>
          <div className="stat-value">{orphaned.length}</div>
          <div className="stat-meta">no owner assigned</div>
        </div>
      </div>

      <div className="grid-2">
        <div className="panel">
          <div className="panel-head">
            <div>
              <h2 className="panel-title">Upcoming sunsets</h2>
              <div className="panel-sub">Deprecated or sunset services with a target date.</div>
            </div>
          </div>
          {upcoming.length === 0 ? (
            <div className="empty"><div className="empty-title">No dates on the radar</div>Set a sunset date on a deprecated service to track it here.</div>
          ) : (
            <ul className="list">
              {upcoming.map(s => (
                <li className="list-item" key={s.id}>
                  <div>
                    <div className="list-title"><Link href={`/services/${s.id}`}>{s.name}</Link></div>
                    <div className="list-meta">{s.team}{s.owner ? ` / ${s.owner}` : " / no owner"}{s.replacement ? ` -> ${s.replacement}` : ""}</div>
                  </div>
                  <div className="list-right">
                    <div style={{ marginBottom: 6 }}><StatusBadge status={s.status} /></div>
                    <div style={{ color: s.days < 0 ? "#b34b3c" : s.days <= 30 ? "#b86a1b" : undefined }}>
                      {fmtDate(s.sunsetDate)} {s.days < 0 ? `(${Math.abs(s.days)}d overdue)` : `(${s.days}d)`}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="panel">
          <div className="panel-head">
            <div>
              <h2 className="panel-title">High-impact deprecations</h2>
              <div className="panel-sub">Services other systems still depend on.</div>
            </div>
          </div>
          {highImpact.length === 0 ? (
            <div className="empty"><div className="empty-title">No blocked migrations</div>Deprecated services with dependents will show up here.</div>
          ) : (
            <ul className="list">
              {highImpact.map(s => (
                <li className="list-item" key={s.id}>
                  <div>
                    <div className="list-title"><Link href={`/services/${s.id}`}>{s.name}</Link></div>
                    <div className="list-meta">{s.team}</div>
                  </div>
                  <div className="list-right">
                    <div style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 22, color: '#b34b3c', lineHeight: 1 }}>{s.dependents}</div>
                    <div>dependent{s.dependents === 1 ? "" : "s"}</div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="panel">
        <div className="panel-head">
          <div>
            <h2 className="panel-title">Recent services</h2>
            <div className="panel-sub">Latest entries in the catalog.</div>
          </div>
          <Link className="btn btn-secondary btn-sm" href="/services">View all</Link>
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
              </tr>
            </thead>
            <tbody>
              {recent.map(s => (
                <tr key={s.id}>
                  <td className="td-name"><Link href={`/services/${s.id}`}>{s.name}</Link></td>
                  <td className="td-muted">{s.owner || <span style={{ color: '#b34b3c' }}>No owner</span>}</td>
                  <td className="td-muted">{s.team}</td>
                  <td><StatusBadge status={s.status} /></td>
                  <td><TierBadge tier={s.tier} /></td>
                  <td className="td-muted">{fmtDate(s.sunsetDate)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
