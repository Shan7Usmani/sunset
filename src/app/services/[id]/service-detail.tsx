"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import DecryptedText from "@/components/bits/DecryptedText";
import GlideSelect from "@/components/bits/GlideSelect";
import SquishSwitch from "@/components/bits/SquishSwitch";
import SpringCheck from "@/components/bits/SpringCheck";
import HoldButton from "@/components/bits/HoldButton";
import SpotlightCard from "@/components/bits/SpotlightCard";
import AnimatedContent from "@/components/bits/AnimatedContent";
import { StatusBadge, TierBadge, Kicker, MigrationDiff, DocStack, OwnerMentions, ConfidenceRating, RetireTicket } from "@/components/story/primitives";
import { fmtDate, daysUntil } from "@/components/story/data";

type DepEdge = { id: string; note: string | null; to?: any; from?: any };
type Service = {
  id: string; name: string; description: string; owner: string; team: string;
  status: string; tier: string; sunsetDate: string | null; replacement: string | null; migrationDoc: string | null;
  createdAt: string; updatedAt: string; dependsOn: DepEdge[]; dependedBy: DepEdge[];
};
type Mini = { id: string; name: string; status: string };

const TABS = ["Overview", "Dependencies", "Migration", "Checklist"] as const;

export default function ServiceDetail({ service, allServices }: { service: Service; allServices: Mini[] }) {
  const router = useRouter();
  const [tab, setTab] = useState<(typeof TABS)[number]>("Overview");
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
  const [checks, setChecks] = useState<boolean[]>([
    !!service.owner.trim(), !!service.replacement || service.status === "active",
    !!service.sunsetDate || service.status === "active", !!service.migrationDoc || service.status === "active",
    service.dependedBy.length === 0 || service.status === "active",
  ]);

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
    e.preventDefault(); setSaving(true); setError("");
    const res = await fetch(`/api/services/${service.id}`, {
      method: "PATCH", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, sunsetDate: form.sunsetDate || null }),
    });
    const data = await res.json();
    if (!res.ok) { setError(data.error || "Save failed"); setSaving(false); return; }
    setSaving(false); setEditing(false); router.refresh();
  }

  async function remove() {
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

  const checklist = [
    { label: "Owner assigned", detail: service.owner || "Assign an owner" },
    { label: "Replacement named", detail: service.replacement || (service.status === "active" ? "Not needed while active" : "Name the replacement") },
    { label: "Sunset date set", detail: service.sunsetDate ? fmtDate(service.sunsetDate) : (service.status === "active" ? "Not needed while active" : "Pick a target date") },
    { label: "Migration doc linked", detail: service.migrationDoc || (service.status === "active" ? "Not needed while active" : "Add a migration doc") },
    { label: "No dependents remaining", detail: dependents === 0 ? "Clear" : `${dependents} dependent${dependents === 1 ? "" : "s"} still attached` },
  ];

  return (
    <main className="page">
      <div className="dossier-hero" style={{ paddingTop: 64 }}>
        <div>
          <Kicker text="Act 04 · Service dossier" />
          <h1 className="title"><DecryptedText text={service.name} speed={28} maxIterations={6} animateCharacters={false} color="#f5f1e9" /></h1>
          <p className="lead">{service.team}{service.owner ? ` · owned by ${service.owner}` : " · no owner assigned"}</p>
        </div>
        <div className="gap-16">
          <button className="btn btn-secondary" onClick={() => setEditing(v => !v)}>{editing ? "Cancel edit" : "Edit"}</button>
          <Link className="btn btn-secondary" href="/services">Back to catalog</Link>
        </div>
      </div>

      {isRisk && <div className="risk-banner"><strong>Migration risk:</strong> {dependents} service{dependents === 1 ? "" : "s"} still depend{dependents === 1 ? "s" : ""} on this {service.status} service. Coordinate migrations before the sunset date.</div>}

      <div className="tabs" role="tablist">
        {TABS.map(t => <button key={t} role="tab" className="tab" data-active={tab === t} onClick={() => setTab(t)}>{t}</button>)}
      </div>

      {tab === "Overview" && (
        <AnimatedContent distance={24} direction="vertical" duration={.55}>
          <SpotlightCard spotlightColor="rgba(255,122,53,.13)">
            <div className="card" style={{ border: 0, boxShadow: "none", background: "transparent" }}>
              <div className="gap-16" style={{ marginBottom: 18 }}>
                <StatusBadge status={service.status} /><TierBadge tier={service.tier} />
                {days !== null && service.status !== "active" && <span className="muted" style={{ fontSize: 13 }}>{days < 0 ? `${Math.abs(days)} days overdue` : `${days} days until sunset`}</span>}
              </div>
              <p className="lead" style={{ marginTop: 0 }}>{service.description}</p>
              <div className="meta-grid" style={{ marginTop: 26 }}>
                <div className="meta-item"><div className="meta-label">Owner</div><div className="meta-value" style={{ color: service.owner ? undefined : "var(--crimson)" }}>{service.owner || "No owner assigned"}</div></div>
                <div className="meta-item"><div className="meta-label">Team</div><div className="meta-value">{service.team}</div></div>
                <div className="meta-item"><div className="meta-label">Sunset date</div><div className="meta-value">{fmtDate(service.sunsetDate)}</div></div>
                <div className="meta-item"><div className="meta-label">Replacement</div><div className="meta-value">{service.replacement || "None specified"}</div></div>
                <div className="meta-item" style={{ gridColumn: "1 / -1", borderRight: 0 }}><div className="meta-label">Migration doc</div><div className="meta-value">{service.migrationDoc ? <a href={service.migrationDoc} target="_blank" rel="noreferrer">{service.migrationDoc}</a> : <span style={{ color: "var(--crimson)" }}>Missing - add a migration doc</span>}</div></div>
              </div>
            </div>
          </SpotlightCard>
          <div className="grid-2" style={{ marginTop: 20 }}>
            <div className="card"><div className="card-head"><div className="fx-kicker">Sign-off</div><h3 className="h3">Notify the owners</h3></div><OwnerMentions /></div>
            <div className="card"><div className="card-head"><div className="fx-kicker">Confidence</div><h3 className="h3">Rate this migration</h3></div><ConfidenceRating /></div>
          </div>
        </AnimatedContent>
      )}

      {tab === "Dependencies" && (
        <AnimatedContent distance={24} direction="vertical" duration={.55}>
          <div className="grid-2">
            <div className="card">
              <div className="card-head"><div><div className="fx-kicker">Upstream</div><h3 className="h3">Depends on ({service.dependsOn.length})</h3></div></div>
              {service.dependsOn.length === 0 ? <div className="empty">No dependencies recorded.</div> : (
                <ul className="list">{service.dependsOn.map(d => (
                  <li className="list-item" key={d.id}>
                    <div><div className="list-title"><Link href={`/services/${d.to.id}`}>{d.to.name}</Link></div>{d.note && <div className="list-meta">{d.note}</div>}</div>
                    <div className="gap-16"><StatusBadge status={d.to.status} /><button className="btn btn-danger btn-sm" onClick={() => removeDep(d.id)}>Remove</button></div>
                  </li>
                ))}</ul>
              )}
              <form className="form" style={{ marginTop: 20 }} onSubmit={addDep}>
                <div className="field"><label>Add dependency</label><GlideSelect options={availableDeps.map(s => ({ value: s.id, label: `${s.name} (${s.status})` }))} value={depTarget} onChange={setDepTarget} accentColor="#ff7a35" surfaceColor="#141418" highlightColor="#2a2a32" textColor="#f5f1e9" placeholder="Select a service" /></div>
                <div className="field"><label>Note (optional)</label><input className="input" value={depNote} onChange={e => setDepNote(e.target.value)} placeholder="why this depends on it" /></div>
                <div><button className="btn btn-primary btn-sm" type="submit" disabled={depBusy || !depTarget}>{depBusy ? "Adding..." : "Add dependency"}</button></div>
              </form>
            </div>
            <div className="card">
              <div className="card-head"><div><div className="fx-kicker">Downstream</div><h3 className="h3">Depended on by ({dependents})</h3></div><span style={{ fontFamily: "var(--serif)", fontSize: 36, color: dependents > 0 && service.status !== "active" ? "var(--crimson)" : "var(--ink)" }}>{dependents}</span></div>
              {service.dependedBy.length === 0 ? <div className="empty">No dependents. Nothing downstream is blocked.</div> : (
                <ul className="list">{service.dependedBy.map(d => (
                  <li className="list-item" key={d.id}>
                    <div><div className="list-title"><Link href={`/services/${d.from.id}`}>{d.from.name}</Link></div><div className="list-meta">{d.from.team}{d.note ? ` · ${d.note}` : ""}</div></div>
                    <StatusBadge status={d.from.status} />
                  </li>
                ))}</ul>
              )}
            </div>
          </div>
        </AnimatedContent>
      )}

      {tab === "Migration" && (
        <AnimatedContent distance={24} direction="vertical" duration={.55}>
          <div className="grid-2">
            <div className="card"><div className="card-head"><div className="fx-kicker">Evidence</div><h3 className="h3">Migration docs</h3></div><DocStack /></div>
            <div className="card"><div className="card-head"><div className="fx-kicker">Policy</div><h3 className="h3">Suggested sunset edit</h3></div><MigrationDiff /></div>
          </div>
        </AnimatedContent>
      )}

      {tab === "Checklist" && (
        <AnimatedContent distance={24} direction="vertical" duration={.55}>
          <div className="grid-2">
            <div className="card">
              <div className="card-head"><div><div className="fx-kicker">Safe to sunset</div><h3 className="h3">Migration checklist</h3></div></div>
              {checklist.map((item, i) => (
                <div className="check-row" key={item.label}>
                  <SpringCheck checked={checks[i]} onChange={(v: boolean) => setChecks(c => c.map((x, j) => j === i ? v : x))} color="#ff7a35" fillColor="#ff7a35" />
                  <div><div className="list-title">{item.label}</div><div className="list-meta">{item.detail}</div></div>
                </div>
              ))}
            </div>
            <div className="card" style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 18 }}>
              <div><div className="fx-kicker">Final act</div><h3 className="h3">Delete this dossier</h3><p className="muted" style={{ fontSize: 13 }}>Hold to permanently remove this service and its dependencies.</p></div>
              <HoldButton backgroundColor="#1a1a20" fillColor="#ff6659" onComplete={remove}>Hold to delete</HoldButton>
              <RetireTicket />
            </div>
          </div>
        </AnimatedContent>
      )}

      {editing && (
        <SpotlightCard spotlightColor="rgba(255,122,53,.12)">
          <div className="card" style={{ border: 0, boxShadow: "none", background: "transparent", marginTop: 24 }}>
            <div className="card-head"><div><div className="fx-kicker">Edit dossier</div><h3 className="h3">Update ownership, lifecycle, or migration details</h3></div></div>
            <form className="form" onSubmit={save}>
              <div className="field"><label>Name *</label><input className="input" value={form.name} onChange={e => set("name", e.target.value)} required /></div>
              <div className="field"><label>Description *</label><textarea className="textarea" value={form.description} onChange={e => set("description", e.target.value)} required /></div>
              <div className="field-row">
                <div className="field"><label>Owner</label><div className="gap-16"><input className="input" style={{ flex: 1 }} value={form.owner} onChange={e => set("owner", e.target.value)} /><SquishSwitch checked={!form.owner} onChange={(v: boolean) => set("owner", v ? "" : form.owner)} trackOnColor="#ff7a35" /></div></div>
                <div className="field"><label>Team *</label><input className="input" value={form.team} onChange={e => set("team", e.target.value)} required /></div>
              </div>
              <div className="field-row">
                <div className="field"><label>Status</label><GlideSelect options={["active", "deprecated", "sunset"]} value={form.status} onChange={(v: string) => set("status", v)} accentColor="#ff7a35" surfaceColor="#141418" highlightColor="#2a2a32" textColor="#f5f1e9" /></div>
                <div className="field"><label>Tier</label><GlideSelect options={["critical", "internal", "experimental"]} value={form.tier} onChange={(v: string) => set("tier", v)} accentColor="#ff7a35" surfaceColor="#141418" highlightColor="#2a2a32" textColor="#f5f1e9" /></div>
              </div>
              <div className="field-row">
                <div className="field"><label>Sunset date</label><input type="date" className="input" value={form.sunsetDate} onChange={e => set("sunsetDate", e.target.value)} /></div>
                <div className="field"><label>Replacement</label><input className="input" value={form.replacement} onChange={e => set("replacement", e.target.value)} /></div>
              </div>
              <div className="field"><label>Migration doc URL</label><input className="input" value={form.migrationDoc} onChange={e => set("migrationDoc", e.target.value)} /></div>
              {error && <div style={{ color: "var(--crimson)", fontSize: 14 }}>{error}</div>}
              <div className="form-actions"><button className="btn btn-primary" type="submit" disabled={saving}>{saving ? "Saving..." : "Save changes"}</button><button type="button" className="btn btn-secondary" onClick={() => setEditing(false)}>Cancel</button></div>
            </form>
          </div>
        </SpotlightCard>
      )}
    </main>
  );
}
