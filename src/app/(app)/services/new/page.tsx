"use client";
import BlurText from "@/components/reactbits/BlurText";
import ShinyText from "@/components/reactbits/ShinyText";
import AnimatedContent from "@/components/reactbits/AnimatedContent";
import SpotlightCard from "@/components/reactbits/SpotlightCard";
import ClickSpark from "@/components/reactbits/ClickSpark";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";

const empty = {
  name: "", description: "", owner: "", team: "", status: "active",
  tier: "internal", sunsetDate: "", replacement: "", migrationDoc: "",
};

export default function NewServicePage() {
  const router = useRouter();
  const [form, setForm] = useState(empty);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  function set<K extends keyof typeof empty>(k: K, v: string) { setForm(f => ({ ...f, [k]: v })); }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true); setError("");
    const res = await fetch("/api/services", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, sunsetDate: form.sunsetDate || null }),
    });
    const data = await res.json();
    if (!res.ok) { setError(data.error || "Something went wrong"); setSaving(false); return; }
    router.push(`/services/${data.id}`);
    router.refresh();
  }

  return (
    <div>
      <div className="page-head">
        <div>
          <div className="page-kicker">Catalog</div>
          <h1 className="page-title"><BlurText text="Register a service" delay={70} animateBy="words" direction="top" /></h1>
          <p className="page-sub"><ShinyText text="Add a service or tool so its owner, status, and sunset plan are visible." speed={4} color="#5f5e5a" shineColor="#d9772b" /></p>
        </div>
      </div>

      <AnimatedContent distance={30} direction="vertical" duration={0.6}><SpotlightCard className="form-spot" spotlightColor="rgba(242,164,90,0.10)"><div className="panel">
        <div className="panel-head">
          <div>
            <h2 className="panel-title">Service details</h2>
            <div className="panel-sub">Fields marked with * are required.</div>
          </div>
        </div>
        <div className="panel-body">
          <form className="form" onSubmit={submit}>
            <div className="field">
              <label htmlFor="name">Service name *</label>
              <input id="name" className="input" style={{ width: "100%" }} value={form.name} onChange={e => set("name", e.target.value)} required placeholder="e.g. Legacy LDAP Bridge" />
            </div>
            <div className="field">
              <label htmlFor="description">Description *</label>
              <textarea id="description" className="textarea" value={form.description} onChange={e => set("description", e.target.value)} required placeholder="What this service does and who relies on it." />
            </div>
            <div className="field-row">
              <div className="field">
                <label htmlFor="owner">Owner</label>
                <input id="owner" className="input" style={{ width: "100%" }} value={form.owner} onChange={e => set("owner", e.target.value)} placeholder="name or handle" />
                <div className="field-hint">Leave empty to flag it as orphaned.</div>
              </div>
              <div className="field">
                <label htmlFor="team">Team *</label>
                <input id="team" className="input" style={{ width: "100%" }} value={form.team} onChange={e => set("team", e.target.value)} required placeholder="e.g. Platform Security" />
              </div>
            </div>
            <div className="field-row">
              <div className="field">
                <label htmlFor="status">Lifecycle status</label>
                <select id="status" className="select" value={form.status} onChange={e => set("status", e.target.value)}>
                  <option value="active">Active</option>
                  <option value="deprecated">Deprecated</option>
                  <option value="sunset">Sunset</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="tier">Tier</label>
                <select id="tier" className="select" value={form.tier} onChange={e => set("tier", e.target.value)}>
                  <option value="critical">Critical</option>
                  <option value="internal">Internal</option>
                  <option value="experimental">Experimental</option>
                </select>
              </div>
            </div>
            <div className="field-row">
              <div className="field">
                <label htmlFor="sunsetDate">Sunset date</label>
                <input id="sunsetDate" type="date" className="input" style={{ width: "100%" }} value={form.sunsetDate} onChange={e => set("sunsetDate", e.target.value)} />
                <div className="field-hint">When this service should be fully retired.</div>
              </div>
              <div className="field">
                <label htmlFor="replacement">Replacement</label>
                <input id="replacement" className="input" style={{ width: "100%" }} value={form.replacement} onChange={e => set("replacement", e.target.value)} placeholder="Name of the replacement service" />
              </div>
            </div>
            <div className="field">
              <label htmlFor="migrationDoc">Migration doc URL</label>
              <input id="migrationDoc" className="input" style={{ width: "100%" }} value={form.migrationDoc} onChange={e => set("migrationDoc", e.target.value)} placeholder="https://..." />
            </div>
            {error && <div style={{ color: '#b34b3c', fontSize: 14 }}>{error}</div>}
            <div className="form-actions">
              <button className="btn btn-primary" type="submit" disabled={saving}>{saving ? "Saving..." : "Register service"}</button>
              <Link className="btn btn-secondary" href="/services">Cancel</Link>
            </div>
          </form>
        </div>
      </div></SpotlightCard></AnimatedContent>
    </div>
  );
}

