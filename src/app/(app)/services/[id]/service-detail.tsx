"use client";
import BlurText from "@/components/reactbits/BlurText";
import ShinyText from "@/components/reactbits/ShinyText";
import SpotlightCard from "@/components/reactbits/SpotlightCard";
import AnimatedContent from "@/components/reactbits/AnimatedContent";
import ClickSpark from "@/components/reactbits/ClickSpark";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { StatusBadge, TierBadge } from "@/components/badges";
import { DetailEffectsRow } from "@/components/effect-deck";

type DepEdge = { id: string; note: string | null; to?: any; from?: any };
type Service = {
  id: string; name: string; description: string; owner: string; team: string;
  status: string; tier: string; sunsetDate: string | null; replacement: string | null; migrationDoc: string | null;
  createdAt: string; updatedAt: string; dependsOn: DepEdge[]; dependedBy: DepEdge[];
};
type Mini = { id: string; name: string; status: string };

function fmtDate(iso: string | null) {
  if (!iso) return "No date set";
  return new Date(iso + "T00:00:00").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
}
function daysUntil(iso: string | null) {
  if (!iso) return null;
  const d = new Date(iso + "T00:00:00"); const now = new Date();
  const a = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const b = Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
  return Math.round((b - a) / 86400000);
}

export default function ServiceDetail({ service, allServices }: { service: Service; allServices: Mini[] }) {
  const router = useRouter();
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: service.name, description: service.description, owner: service.owner, team: service.team,
    status: service.status, tier: service.tier, sunsetDate: service.sunsetDate || "", replacement: service.replacement || "", migrationDoc: service.migrationDoc || "",
  });
  const [depTarget, setDepTarget] = useState("");
  const [depNote, setDepNote] = useState("");
  const [depBusy, setDepBusy] = useState(false);

  const days = daysUntil(service.sunsetDate);
  const dependents = service.dependedBy.length;
  const isRisk = service.status !== "active" && dependents > 0;

  const availableDeps = useMemo(() => {
    const used = new Set(service.dependsOn.map(d => d.to.id));
    used.add(service.id);
    return allServices.filter(s => !used.has(s.id));
  }, [allServices, service.dependsOn, service.id]);

  function set<K extends keyof typeof form>(k: K, v: string) { setForm(f => ({ ...f, [k]: v })); }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true); setError("");
    const res = await fetch(`/api/services/${service.id}`, {
      method: "PATCH", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, sunsetDate: form.sunsetDate || null }),
    });
    const data = await res.json();
    if (!res.ok) { setError(data.error || "Save failed"); setSaving(false); return; }
    setSaving(false); setEditing(false); router.refresh();
  }

  async function remove() {
    if (!confirm(`Delete "${service.name}"? This cannot be undone.`)) return;
    await fetch(`/api/services/${service.id}`, { method: "DELETE" });
    router.push("/services"); router.refresh();
  }

  async function addDep(e: React.FormEvent) {
    e.preventDefault();
    if (!depTarget) return;
    setDepBusy(true);
    await fetch("/api/dependencies", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fromId: service.id, toId: depTarget, note: depNote }),
    });
    setDepTarget(""); setDepNote(""); setDepBusy(false); router.refresh();
  }

  async function removeDep(id: string) {
    await fetch(`/api/dependencies?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    router.refresh();
  }

  return (
    <div>
      <div className="page-head">
        <div>
          <div className="page-kicker"><Link href="/services" style={{ color: 'inherit' }}>Catalog</Link> / Service</div>
          <h1 className="page-title"><BlurText text={service.name} delay={55} animateBy="words" direction="top" /></h1>
          <p className="page-sub">{service.team}{service.owner ? ` · owned by ${service.owner}` : " · no owner assigned"}</p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="btn btn-secondary" onClick={() => setEditing(v => !v)}>{editing ? "Cancel edit" : "Edit"}</button>
          <button className="btn btn-danger" onClick={remove}>Delete</button>
        </div>
      </div>

      {isRisk && (
        <div className="risk-banner">
          <strong>Migration risk:</strong> {dependents} service{dependents === 1 ? "" : "s"} still depend{dependents === 1 ? "s" : ""} on this {service.status} service. Coordinate migrations before the sunset date.
        </div>
      )}

      <div className="detail-grid">
        <div className="stack">
          <div className="panel">
            <div className="detail-hero">
              <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                <StatusBadge status={service.status} />
                <TierBadge tier={service.tier} />
                {days !== null && service.status !== "active" && (
                  <span style={{ fontSize: 13, color: days < 0 ? '#ff6659' : days <= 30 ? '#f5b74d' : '#a9a6a0' }}>
                    {days < 0 ? `${Math.abs(days)} days overdue` : `${days} days until sunset`}
                  </span>
                )}
              </div>
              <h2 className="detail-name"><BlurText text={service.name} delay={55} animateBy="words" direction="top" /></h2>
              <p className="detail-desc">{service.description}</p>
            </div>
            <div className="meta-grid">
              <div className="meta-item">
                <div className="meta-label">Owner</div>
                <div className="meta-value" style={{ color: service.owner ? undefined : '#ff6659' }}>{service.owner || "No owner assigned"}</div>
              </div>
              <div className="meta-item">
                <div className="meta-label">Team</div>
                <div className="meta-value">{service.team}</div>
              </div>
              <div className="meta-item">
                <div className="meta-label">Sunset date</div>
                <div className="meta-value">{fmtDate(service.sunsetDate)}</div>
              </div>
              <div className="meta-item">
                <div className="meta-label">Replacement</div>
                <div className="meta-value">{service.replacement || "None specified"}</div>
              </div>
              <div className="meta-item" style={{ gridColumn: '1 / -1', borderRight: 'none', borderBottom: 'none' }}>
                <div className="meta-label">Migration doc</div>
                <div className="meta-value">
                  {service.migrationDoc
                    ? <a href={service.migrationDoc} target="_blank" rel="noreferrer">{service.migrationDoc}</a>
                    : <span style={{ color: '#ff6659' }}>Missing - add a migration doc</span>}
                </div>
              </div>
            </div>
          </div>

          {editing && (
            <div className="panel">
              <div className="panel-head">
                <div>
                  <h2 className="panel-title">Edit service</h2>
                  <div className="panel-sub">Update ownership, lifecycle, or migration details.</div>
                </div>
              </div>
              <div className="panel-body">
                <form className="form" onSubmit={save}>
                  <div className="field">
                    <label>Name *</label>
                    <input className="input" style={{ width: "100%" }} value={form.name} onChange={e => set("name", e.target.value)} required />
                  </div>
                  <div className="field">
                    <label>Description *</label>
                    <textarea className="textarea" value={form.description} onChange={e => set("description", e.target.value)} required />
                  </div>
                  <div className="field-row">
                    <div className="field"><label>Owner</label><input className="input" style={{ width: "100%" }} value={form.owner} onChange={e => set("owner", e.target.value)} /></div>
                    <div className="field"><label>Team *</label><input className="input" style={{ width: "100%" }} value={form.team} onChange={e => set("team", e.target.value)} required /></div>
                  </div>
                  <div className="field-row">
                    <div className="field">
                      <label>Status</label>
                      <select className="select" value={form.status} onChange={e => set("status", e.target.value)}>
                        <option value="active">Active</option>
                        <option value="deprecated">Deprecated</option>
                        <option value="sunset">Sunset</option>
                      </select>
                    </div>
                    <div className="field">
                      <label>Tier</label>
                      <select className="select" value={form.tier} onChange={e => set("tier", e.target.value)}>
                        <option value="critical">Critical</option>
                        <option value="internal">Internal</option>
                        <option value="experimental">Experimental</option>
                      </select>
                    </div>
                  </div>
                  <div className="field-row">
                    <div className="field"><label>Sunset date</label><input type="date" className="input" style={{ width: "100%" }} value={form.sunsetDate} onChange={e => set("sunsetDate", e.target.value)} /></div>
                    <div className="field"><label>Replacement</label><input className="input" style={{ width: "100%" }} value={form.replacement} onChange={e => set("replacement", e.target.value)} /></div>
                  </div>
                  <div className="field"><label>Migration doc URL</label><input className="input" style={{ width: "100%" }} value={form.migrationDoc} onChange={e => set("migrationDoc", e.target.value)} /></div>
                  {error && <div style={{ color: '#ff6659', fontSize: 14 }}>{error}</div>}
                  <div className="form-actions">
                    <button className="btn btn-primary" type="submit" disabled={saving}>{saving ? "Saving..." : "Save changes"}</button>
                    <button type="button" className="btn btn-secondary" onClick={() => setEditing(false)}>Cancel</button>
                  </div>
                </form>
              </div>
            </div>
          )}

          <div className="panel">
            <div className="panel-head">
              <div>
                <h2 className="panel-title">Depends on</h2>
                <div className="panel-sub">Services this one relies on. A dependency on a deprecated service is a migration signal.</div>
              </div>
            </div>
            {service.dependsOn.length === 0 ? (
              <div className="empty">No dependencies recorded.</div>
            ) : (
              <ul className="dep-list">
                {service.dependsOn.map(d => (
                  <li key={d.id} className="dep-item">
                    <div>
                      <div className="dep-name"><Link href={`/services/${d.to.id}`}>{d.to.name}</Link></div>
                      {d.note && <div className="dep-note">{d.note}</div>}
                    </div>
                    <div className="dep-side">
                      <StatusBadge status={d.to.status} />
                      <button className="btn btn-ghost btn-sm" onClick={() => removeDep(d.id)} aria-label="Remove dependency">Remove</button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
            <form className="inline-form" onSubmit={addDep}>
              <div className="field">
                <label>Add dependency</label>
                <select className="select" value={depTarget} onChange={e => setDepTarget(e.target.value)}>
                  <option value="">Select a service...</option>
                  {availableDeps.map(s => <option key={s.id} value={s.id}>{s.name} ({s.status})</option>)}
                </select>
              </div>
              <div className="field">
                <label>Note (optional)</label>
                <input className="input" value={depNote} onChange={e => setDepNote(e.target.value)} placeholder="why this depends on it" />
              </div>
              <button className="btn btn-secondary" type="submit" disabled={depBusy || !depTarget}>{depBusy ? "Adding..." : "Add"}</button>
            </form>
          </div>
        </div>

        <div className="stack">
          <div className="panel">
            <div className="panel-head">
              <div>
                <h2 className="panel-title">Depended on by</h2>
                <div className="panel-sub">Services that will be affected when this one changes.</div>
              </div>
              <div style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 28, color: dependents > 0 && service.status !== 'active' ? '#ff6659' : '#f4f1ea' }}>{dependents}</div>
            </div>
            {service.dependedBy.length === 0 ? (
              <div className="empty">No dependents. Nothing downstream is blocked.</div>
            ) : (
              <ul className="dep-list">
                {service.dependedBy.map(d => (
                  <li key={d.id} className="dep-item">
                    <div>
                      <div className="dep-name"><Link href={`/services/${d.from.id}`}>{d.from.name}</Link></div>
                      <div className="dep-note">{d.from.team}{d.note ? ` · ${d.note}` : ""}</div>
                    </div>
                    <StatusBadge status={d.from.status} />
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="panel">
            <div className="panel-head">
              <div>
                <h2 className="panel-title">Migration checklist</h2>
                <div className="panel-sub">What "safe to sunset" looks like.</div>
              </div>
            </div>
            <ul className="list">
              {[
                { ok: !!service.owner.trim(), label: "Owner assigned", detail: service.owner || "Assign an owner" },
                { ok: !!service.replacement || service.status === 'active', label: "Replacement named", detail: service.replacement || (service.status === 'active' ? 'Not needed while active' : 'Name the replacement') },
                { ok: !!service.sunsetDate || service.status === 'active', label: "Sunset date set", detail: service.sunsetDate ? fmtDate(service.sunsetDate) : (service.status === 'active' ? 'Not needed while active' : 'Pick a target date') },
                { ok: !!service.migrationDoc || service.status === 'active', label: "Migration doc linked", detail: service.migrationDoc ? 'Linked' : (service.status === 'active' ? 'Not needed while active' : 'Add a migration doc') },
                { ok: dependents === 0 || service.status === 'active', label: "No dependents remaining", detail: dependents === 0 ? 'Clear' : `${dependents} dependent${dependents === 1 ? '' : 's'} still attached` },
              ].map((item, i) => (
                <li key={i} className="list-item">
                  <div>
                    <div className="list-title" style={{ color: item.ok ? '#f4f1ea' : '#ff8d7c' }}>{item.ok ? 'âœ“' : 'â—‹'} {item.label}</div>
                    <div className="list-meta">{item.detail}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <DetailEffectsRow />
    </div>
  );
}



