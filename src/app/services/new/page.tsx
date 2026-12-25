"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import DecryptedText from "@/components/bits/DecryptedText";
import GlideSelect from "@/components/bits/GlideSelect";
import SquishSwitch from "@/components/bits/SquishSwitch";
import SpotlightCard from "@/components/bits/SpotlightCard";
import AnimatedContent from "@/components/bits/AnimatedContent";
import { Kicker, StarLink } from "@/components/story/primitives";

const empty = {
  name: "", description: "", owner: "", team: "", status: "active",
  tier: "internal", sunsetDate: "", replacement: "", migrationDoc: "",
};

export default function NewServicePage() {
  const router = useRouter();
  const [form, setForm] = useState(empty);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [orphan, setOrphan] = useState(false);
  const [sunsetEnabled, setSunsetEnabled] = useState(false);

  function set<K extends keyof typeof empty>(k: K, v: string) { setForm(f => ({ ...f, [k]: v })); }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true); setError("");
    const res = await fetch("/api/services", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, owner: orphan ? "" : form.owner, sunsetDate: sunsetEnabled ? (form.sunsetDate || null) : null }),
    });
    const data = await res.json();
    if (!res.ok) { setError(data.error || "Something went wrong"); setSaving(false); return; }
    router.push(`/services/${data.id}`);
    router.refresh();
  }

  return (
    <main className="page">
      <div className="dossier-hero" style={{ paddingTop: 64 }}>
        <div>
          <Kicker text="Act 03 · Register" />
          <h1 className="title"><DecryptedText text="Add a service to the story" speed={32} maxIterations={7} animateCharacters={false} color="#f5f1e9" /></h1>
          <p className="lead">Give it an owner, a lifecycle state, and a migration path so the rest of the platform can see what is coming.</p>
        </div>
      </div>

      <AnimatedContent distance={30} direction="vertical" duration={.6}>
        <SpotlightCard spotlightColor="rgba(255,122,53,.12)">
          <div className="card" style={{ border: 0, boxShadow: "none", background: "transparent" }}>
            <div className="card-head"><div><div className="fx-kicker">Service details</div><h3 className="h3">Fields marked * are required</h3></div></div>
            <form className="form" onSubmit={submit}>
              <div className="field"><label htmlFor="name">Service name *</label><input id="name" className="input" value={form.name} onChange={e => set("name", e.target.value)} required placeholder="e.g. Legacy LDAP Bridge" /></div>
              <div className="field"><label htmlFor="description">Description *</label><textarea id="description" className="textarea" rows={3} value={form.description} onChange={e => set("description", e.target.value)} required placeholder="What this service does and who relies on it." /></div>
              <div className="field-row">
                <div className="field"><label htmlFor="owner">Owner</label><input id="owner" className="input" disabled={orphan} value={form.owner} onChange={e => set("owner", e.target.value)} placeholder="name or handle" /><div className="field-hint">Leave empty to flag as orphaned.</div><SquishSwitch checked={orphan} onChange={setOrphan} label="Flag as orphaned" trackOnColor="#ff7a35" /></div>
                <div className="field"><label htmlFor="team">Team *</label><input id="team" className="input" value={form.team} onChange={e => set("team", e.target.value)} required placeholder="e.g. Platform Security" /></div>
              </div>
              <div className="field-row">
                <div className="field"><label>Lifecycle status</label><GlideSelect options={["active", "deprecated", "sunset"]} value={form.status} onChange={(v: string) => set("status", v)} accentColor="#ff7a35" surfaceColor="#141418" highlightColor="#2a2a32" textColor="#f5f1e9" /></div>
                <div className="field"><label>Tier</label><GlideSelect options={["critical", "internal", "experimental"]} value={form.tier} onChange={(v: string) => set("tier", v)} accentColor="#ff7a35" surfaceColor="#141418" highlightColor="#2a2a32" textColor="#f5f1e9" /></div>
              </div>
              <div className="field-row">
                <div className="field"><label htmlFor="sunsetDate">Sunset date</label><SquishSwitch checked={sunsetEnabled} onChange={setSunsetEnabled} label="Set a target date" trackOnColor="#ff7a35" /><input id="sunsetDate" type="date" className="input" disabled={!sunsetEnabled} value={form.sunsetDate} onChange={e => set("sunsetDate", e.target.value)} /></div>
                <div className="field"><label htmlFor="replacement">Replacement</label><input id="replacement" className="input" value={form.replacement} onChange={e => set("replacement", e.target.value)} placeholder="Name of the replacement service" /></div>
              </div>
              <div className="field"><label htmlFor="migrationDoc">Migration doc URL</label><input id="migrationDoc" className="input" value={form.migrationDoc} onChange={e => set("migrationDoc", e.target.value)} placeholder="https://..." /></div>
              {error && <div style={{ color: "var(--crimson)", fontSize: 14 }}>{error}</div>}
              <div className="form-actions">
                <button className="btn btn-primary" type="submit" disabled={saving}>{saving ? "Saving..." : "Register service"}</button>
                <Link className="btn btn-secondary" href="/services">Cancel</Link>
              </div>
            </form>
          </div>
        </SpotlightCard>
      </AnimatedContent>
    </main>
  );
}
