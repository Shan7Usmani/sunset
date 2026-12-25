"use client";
import { useState } from "react";
import Link from "next/link";
import Aurora from "@/components/bits/Aurora";
import FaultyTerminal from "@/components/bits/FaultyTerminal";
import DecryptedText from "@/components/bits/DecryptedText";
import FlipCard from "@/components/bits/FlipCard";
import LiquidDrag from "@/components/bits/LiquidDrag";
import ChapterRail from "@/components/bits/ChapterRail";
import SpotlightCard from "@/components/bits/SpotlightCard";
import { useServices, fmtDate, daysUntil } from "@/components/story/data";
import {
  StatusBadge, Kicker, StoryTitle, StarLink, MetricCard, RelayWidget,
  SignalWidget, ReadinessDial, ConfidenceRating, MigrationDiff,
  DocStack, OwnerMentions, RetireTicket, ChapterBlock,
} from "@/components/story/primitives";

const CAPABILITIES = [
  { front: "Lifecycle tracking", back: "Mark every service active, deprecated, or sunset with one date and one owner." },
  { front: "Dependency impact", back: "See what still relies on a retiring service before you pull the plug." },
  { front: "Ownership clarity", back: "Surface orphaned systems that nobody claims until an incident finds them." },
  { front: "Migration evidence", back: "Attach replacements, runbooks, and ADRs so consumers know where to go." },
];

export default function StoryPage() {
  const { services } = useServices();
  const [timeline, setTimeline] = useState(120);
  const active = services.filter(s => s.status === "active").length;
  const deprecated = services.filter(s => s.status === "deprecated");
  const sunset = services.filter(s => s.status === "sunset");
  const orphaned = services.filter(s => !s.owner.trim() && s.status !== "active").length;
  const upcoming = services
    .filter(s => s.status !== "active" && s.sunsetDate)
    .sort((a, b) => (daysUntil(a.sunsetDate) ?? 9999) - (daysUntil(b.sunsetDate) ?? 9999))
    .slice(0, 4);

  return (
    <div className="page" style={{ maxWidth: "none", padding: 0 }}>
      {/* PROLOGUE */}
      <section className="hero" id="prologue">
        <div className="hero-atmosphere" aria-hidden="true">
          <FaultyTerminal tint="#ff7a35" scale={1.05} digitSize={1.35} timeScale={.2} scanlineIntensity={.22}
            glitchAmount={.3} flickerAmount={.2} noiseAmp={.35} chromaticAberration={.12}
            curvature={.12} glow={.35} brightness={.42} vignette={.5} className="hero-terminal" />
          <div className="hero-aurora">
            <Aurora colorStops={["#ff7a35", "#f5b74d", "#ff4d2d"]} amplitude={.9} blend={.7}
              speed={.4} height={.5} glow={.9} brightness={.75} />
          </div>
          <div className="hero-vignette" />
        </div>
        <div className="hero-inner">
          <Kicker text="Act 00 · Prologue" />
          <h1 className="display">
            <DecryptedText text="Every system" speed={35} maxIterations={8} animateCharacters={false} color="#f5f1e9" className="hero-line" />
            <br />
            <span className="italic-ember">has a sunset.</span>
          </h1>
          <p className="lead">
            Sunset is the story of what your platform is retiring — who owns it, what still depends on it,
            and the exact moment it becomes safe to turn off.
          </p>
          <div className="hero-actions">
            <StarLink href="/dashboard" label="Enter the control room" />
            <Link className="btn btn-secondary" href="/services">Browse the registry</Link>
          </div>
          <div className="hero-meta">
            <div><b>{services.length || "—"}</b><span>services in the story</span></div>
            <div><b>{deprecated.length || "—"}</b><span>deprecations in flight</span></div>
            <div><b>{orphaned || "—"}</b><span>orphaned owners</span></div>
          </div>
        </div>
        <div className="hero-orb"><SignalWidget /></div>
      </section>

      <div className="page">
        {/* CHAPTER 1 */}
        <section className="chapter" id="signal">
          <div className="chapter-index">01</div>
          <ChapterBlock>
            <Kicker text="Act 01 · The signal" />
            <StoryTitle text="Know what is fading before it fails." />
            <p className="lead">The dashboard starts with four numbers. Each one is a question you should be able to answer without a meeting.</p>
          </ChapterBlock>
          <div className="grid-4" style={{ marginTop: 36 }}>
            <MetricCard label="Active" value={active} meta="healthy and supported" tone="good" />
            <MetricCard label="Deprecated" value={deprecated.length} meta="migration in progress" tone="warn" />
            <MetricCard label="Sunset" value={sunset.length} meta="past end of life" tone="danger" />
            <MetricCard label="Orphaned" value={orphaned} meta="no owner assigned" />
          </div>
          <ChapterBlock delay={.1}>
            <div className="card" style={{ marginTop: 24 }}>
              <div className="card-head">
                <div><div className="fx-kicker">Interactive router</div><h3 className="h3">Follow a lifecycle lane</h3></div>
                <span className="muted" style={{ fontSize: 13 }}>Click a lane to route the signal</span>
              </div>
              <RelayWidget services={services} />
            </div>
          </ChapterBlock>
        </section>

        {/* CHAPTER 2 */}
        <section className="chapter" id="impact">
          <div className="chapter-index">02</div>
          <ChapterBlock>
            <Kicker text="Act 02 · The blast radius" />
            <StoryTitle text="A sunset is never just one service." />
            <p className="lead">Every retirement has dependents, a replacement, and a policy. Here is where the hidden coupling becomes visible.</p>
          </ChapterBlock>
          <div className="grid-2" style={{ marginTop: 36 }}>
            <SpotlightCard className="card" spotlightColor="rgba(255,122,53,.14)">
              <div className="card-head"><div><div className="fx-kicker">Policy review</div><h3 className="h3">Rewrite the vague notice</h3></div></div>
              <MigrationDiff />
            </SpotlightCard>
            <SpotlightCard className="card" spotlightColor="rgba(70,191,166,.14)">
              <div className="card-head"><div><div className="fx-kicker">Readiness</div><h3 className="h3">How ready is the migration?</h3></div></div>
              <div className="center" style={{ minHeight: 250 }}><ReadinessDial initial={62} /></div>
            </SpotlightCard>
          </div>
          <ChapterBlock delay={.08}>
            <div className="card" style={{ marginTop: 18 }}>
              <div className="card-head"><div><div className="fx-kicker">On the calendar</div><h3 className="h3">Upcoming sunsets</h3></div><Link className="btn btn-secondary btn-sm" href="/dashboard">Full overview</Link></div>
              {upcoming.length === 0 ? <div className="empty">No sunset dates on the radar yet.</div> : (
                <ul className="list">
                  {upcoming.map(s => (
                    <li className="list-item" key={s.id}>
                      <div><div className="list-title"><Link href={`/services/${s.id}`}>{s.name}</Link></div><div className="list-meta">{s.team}{s.replacement ? ` → ${s.replacement}` : ""}</div></div>
                      <div className="list-right"><StatusBadge status={s.status} /><div style={{ marginTop: 6 }}>{fmtDate(s.sunsetDate)}</div></div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </ChapterBlock>
        </section>

        {/* CHAPTER 3 */}
        <section className="chapter" id="evidence">
          <div className="chapter-index">03</div>
          <ChapterBlock>
            <Kicker text="Act 03 · The evidence" />
            <StoryTitle text="Docs, owners, and a confidence call." />
            <p className="lead">A migration is only real when the runbook exists, the owners know, and someone is willing to rate it.</p>
          </ChapterBlock>
          <div className="grid-3" style={{ marginTop: 36 }}>
            <SpotlightCard className="card" spotlightColor="rgba(255,122,53,.14)">
              <div className="card-head"><div><div className="fx-kicker">Evidence</div><h3 className="h3">Migration sources</h3></div></div>
              <DocStack />
            </SpotlightCard>
            <SpotlightCard className="card" spotlightColor="rgba(245,183,77,.14)">
              <div className="card-head"><div><div className="fx-kicker">Coordination</div><h3 className="h3">Notify the owners</h3></div></div>
              <OwnerMentions />
            </SpotlightCard>
            <SpotlightCard className="card" spotlightColor="rgba(70,191,166,.14)">
              <div className="card-head"><div><div className="fx-kicker">Judgement</div><h3 className="h3">Rate confidence</h3></div></div>
              <ConfidenceRating />
            </SpotlightCard>
          </div>
        </section>

        {/* CHAPTER 4 */}
        <section className="chapter" id="ritual">
          <div className="chapter-index">04</div>
          <ChapterBlock>
            <Kicker text="Act 04 · The ritual" />
            <StoryTitle text="Retire the paperwork. Keep the system of record." />
            <p className="lead">Turn a card to learn what Sunset tracks, scrub the story timeline, and crumple the obsolete deprecation ticket.</p>
          </ChapterBlock>
          <div className="grid-3" style={{ marginTop: 36, alignItems: "stretch" }}>
            <div className="card"><RetireTicket /></div>
            <div className="card span-2">
              <div className="card-head"><div><div className="fx-kicker">Story timeline</div><h3 className="h3">Scrub through the arc</h3></div></div>
              <ChapterRail
                chapters={[
                  { title: "Prologue", start: 0 },
                  { title: "The signal", start: 60 },
                  { title: "Blast radius", start: 120 },
                  { title: "The evidence", start: 180 },
                  { title: "The ritual", start: 240 },
                  { title: "Epilogue", start: 300 },
                ]}
                value={timeline}
                onChange={setTimeline}
                accentColor="#ff7a35"
                surfaceColor="#141418"
                inkColor="#f5f1e9"
                height={8}
              />
              <p className="muted" style={{ fontSize: 13, marginTop: 18 }}>
                Six acts from first signal to final shutdown. Every service in your registry moves through the same arc.
              </p>
            </div>
          </div>
          <div className="grid-4" style={{ marginTop: 18 }}>
            {CAPABILITIES.map(c => (
              <FlipCard key={c.front}
                front={<div className="card" style={{ height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", background: "transparent", boxShadow: "none", border: 0 }}><div className="fx-kicker">Capability</div><h3 className="h3">{c.front}</h3><span className="faint" style={{ fontSize: 12, marginTop: 12 }}>Hover or click to flip</span></div>}
                back={<div className="card" style={{ height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", background: "var(--surface-2)" }}><div className="fx-kicker">Detail</div><p style={{ margin: 0, fontSize: 14, color: "var(--ink-muted)" }}>{c.back}</p></div>}
                width="100%" height={190} tilt={true} glare={true} />
            ))}
          </div>
        </section>

        <section className="chapter" id="liquid-drag" style={{ padding: "40px 0" }}>
          <Kicker text="Act 04b · Liquid" />
          <div style={{ height: 360, borderRadius: 20, overflow: "hidden", marginTop: 18 }}>
            <LiquidDrag style={{ height: 360 }} onIndexChange={() => {}} />
          </div>
        </section>

        {/* EPILOGUE */}
        <section className="chapter" id="epilogue" style={{ textAlign: "center", paddingBottom: 40 }}>
          <Kicker text="Act 05 · Epilogue" />
          <StoryTitle text="Make deprecations boring." />
          <p className="lead" style={{ margin: "18px auto 30px" }}>A calm system of record for the work that prevents outages.</p>
          <StarLink href="/dashboard" label="Open the control room" />
        </section>
      </div>
    </div>
  );
}
