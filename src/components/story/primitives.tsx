"use client";
import { useState } from "react";
import Link from "next/link";
import ShinyText from "@/components/bits/ShinyText";
import BlurText from "@/components/bits/BlurText";
import CountUp from "@/components/bits/CountUp";
import SpotlightCard from "@/components/bits/SpotlightCard";
import StarBorder from "@/components/bits/StarBorder";
import AnimatedContent from "@/components/bits/AnimatedContent";
import AgentRelay from "@/components/bits/AgentRelay";
import SignalOrb from "@/components/bits/SignalOrb";
import CometDial from "@/components/bits/CometDial";
import PeekRating from "@/components/bits/PeekRating";
import RewriteDiff from "@/components/bits/RewriteDiff";
import SourceStack from "@/components/bits/SourceStack";
import MentionDeck from "@/components/bits/MentionDeck";
import PaperCrumple from "@/components/bits/PaperCrumple";
import { LANES, fmtDate, inLane, type Service } from "@/components/story/data";

export function StatusBadge({ status }: { status: string }) {
  const cls = status === "active" ? "badge-active" : status === "deprecated" ? "badge-deprecated" : "badge-sunset";
  return <span className={`badge ${cls}`}><span className="badge-dot" />{status.charAt(0).toUpperCase() + status.slice(1)}</span>;
}

export function TierBadge({ tier }: { tier: string }) {
  return <span className={`badge badge-${tier}`}>{tier.charAt(0).toUpperCase() + tier.slice(1)}</span>;
}

export function Kicker({ text }: { text: string }) {
  return <div className="kicker"><ShinyText text={text} speed={5} color="#ff7a35" shineColor="#ffd29a" /></div>;
}

export function StoryTitle({ text, className = "title" }: { text: string; className?: string }) {
  return <h2 className={className}><BlurText text={text} delay={65} animateBy="words" direction="top" /></h2>;
}

export function StarLink({ href, label }: { href: string; label: string }) {
  return <StarBorder as="div" color="#ff7a35" speed="4s"><Link className="btn btn-primary" href={href}>{label}</Link></StarBorder>;
}

export function MetricCard({ label, value, meta, tone = "" }: { label: string; value: number; meta: string; tone?: string }) {
  return (
    <SpotlightCard className="stat" spotlightColor="rgba(255,122,53,0.16)">
      <div className="stat-label">{label}</div>
      <div className={`stat-value ${tone}`}><CountUp to={value} duration={1.4} /></div>
      <div className="faint" style={{ fontSize: 12 }}>{meta}</div>
    </SpotlightCard>
  );
}

export function RelayWidget({ services, compact = false }: { services: Service[]; compact?: boolean }) {
  const [lane, setLane] = useState("deprecated");
  const list = services.filter(s => inLane(s, lane)).slice(0, compact ? 3 : 5);
  return (
    <div className="relay-stage">
      <div className="fx-widget">
        <AgentRelay
          agents={LANES}
          value={lane}
          onChange={setLane}
          label="Lifecycle"
          width={compact ? 330 : 420}
          spacing={compact ? 8 : 12}
          showTasks={!compact}
          duration={720}
        />
      </div>
      <div className="relay-results">
        <div className="card-head">
          <div>
            <div className="fx-kicker">Current lane</div>
            <h3 className="h3">{LANES.find(l => l.id === lane)?.name}</h3>
          </div>
          <span className="stat-value" style={{ fontSize: 32, margin: 0, color: "var(--ember)" }}><CountUp to={list.length} duration={.6} /></span>
        </div>
        {list.length === 0 ? <div className="empty">Nothing in this lane yet.</div> : (
          <ul className="list">
            {list.map(s => (
              <li className="list-item" key={s.id}>
                <div>
                  <div className="list-title"><Link href={`/services/${s.id}`}>{s.name}</Link></div>
                  <div className="list-meta">{s.team}{s.replacement ? ` → ${s.replacement}` : ""}</div>
                </div>
                <div className="list-right">{fmtDate(s.sunsetDate)}</div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export function SignalWidget() {
  const states = ["thinking", "focused", "waiting", "success"];
  const [idx, setIdx] = useState(0);
  return (
    <div className="fx-widget">
      <SignalOrb state={states[idx]} size={124} color="#ff7a35" highlight="#ffd29a" onClick={() => setIdx(i => (i + 1) % states.length)} ariaLabel="Cycle system signal" />
      <div className="fx-caption"><span className="fx-kicker">Live signal</span><strong>{states[idx]}</strong><span>Click to cycle</span></div>
    </div>
  );
}

export function ReadinessDial({ initial = 68, label = "Migration readiness" }: { initial?: number; label?: string }) {
  const [value, setValue] = useState(initial);
  return <CometDial value={value} onChange={setValue} label={label} unit="%" accent="#ff7a35" ink="#f5f1e9" size={196} sweep={300} />;
}

export function ConfidenceRating() {
  const labels = ["Blocked", "Risky", "In progress", "On track", "Ready"];
  const [value, setValue] = useState(4);
  return (
    <div className="fx-widget">
      <span className="fx-kicker">Migration confidence</span>
      <PeekRating value={value} onChange={setValue} count={5} labels={labels} activeColor="#ff7a35" idleColor="#4a4952" tipColor="#26262c" tipTextColor="#f5f1e9" size={30} />
      <span className="fx-caption">{labels[value - 1] || "Not rated"}</span>
    </div>
  );
}

export function MigrationDiff() {
  return <RewriteDiff
    title="Suggested sunset edit"
    original="Legacy LDAP Bridge will be shut down on Sep 30. Please migrate."
    suggestion="Legacy LDAP Bridge retires Sep 30. Move 2 dependents to OIDC Gateway using ADR-042 and confirm owner sign-off."
    surfaceColor="#141418" color="#f5f1e9" addedColor="#46bfa6" removedColor="#ff6659" width={440} fontSize={14}
  />;
}

const SOURCES = [
  { publisher: "Sunset", title: "Legacy LDAP Bridge - migration doc", href: "/services", excerpt: "Step-by-step cutover to OIDC Gateway with rollback plan.", color: "#ff7a35" },
  { publisher: "Architecture", title: "ADR-042: Retire directory bridges", href: "/services", excerpt: "Decision record and blast-radius analysis.", color: "#46bfa6" },
  { publisher: "Runbook", title: "Platform ops sunset checklist", href: "/services", excerpt: "Owner sign-off and traffic drain gates.", color: "#8b74d6" },
];

export function DocStack() {
  return <SourceStack sources={SOURCES} label="Migration sources" surfaceColor="#141418" color="#f5f1e9" width={340} />;
}

const MENTIONS = [
  { id: "sec", name: "Platform Security", type: "person", color: "#ff7a35" },
  { id: "ops", name: "Business Ops", type: "agent", color: "#f5b74d" },
  { id: "sre", name: "SRE", type: "person", color: "#46bfa6" },
  { id: "runbook", name: "Migration runbook", type: "document", color: "#91bfff" },
];

export function OwnerMentions() {
  return <MentionDeck items={MENTIONS} placeholder="Notify owners or attach docs..." background="#141418" color="#f5f1e9" accent="#ff7a35" width={340} maxItems={4} />;
}

export const TICKET_SRC = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="800" viewBox="0 0 640 800">
    <rect width="640" height="800" fill="#f4f0e8"/>
    <rect width="640" height="18" fill="#ff7a35"/>
    <text x="56" y="120" font-family="Georgia,serif" font-size="64" fill="#1c1b19">Sunset</text>
    <text x="56" y="170" font-family="sans-serif" font-size="18" letter-spacing="6" fill="#8a5a32">DEPRECATION NOTICE</text>
    <line x1="56" y1="210" x2="584" y2="210" stroke="#d8d5ce" stroke-width="2"/>
    <text x="56" y="270" font-family="Georgia,serif" font-size="34" fill="#1c1b19">Legacy LDAP Bridge</text>
    <text x="56" y="320" font-family="sans-serif" font-size="20" fill="#5f5e5a">Retirement date: Sep 30</text>
    <text x="56" y="360" font-family="sans-serif" font-size="20" fill="#5f5e5a">Replacement: OIDC Gateway</text>
    <text x="56" y="400" font-family="sans-serif" font-size="20" fill="#5f5e5a">Dependents: 2 services</text>
    <rect x="56" y="470" width="250" height="56" rx="8" fill="#1c1b19"/>
    <text x="80" y="506" font-family="sans-serif" font-size="20" fill="#f4f0e8">CRUMPLE TO RETIRE</text>
  </svg>`
)}`;

export function RetireTicket() {
  return (
    <div className="fx-widget">
      <PaperCrumple src={TICKET_SRC} alt="Deprecation notice ticket" width={210} height={262} sceneHeight={320} paperColor="#f4f0e8" crumpleAmount={.9} foldCount={7} seed={11} />
      <div className="fx-caption"><span className="fx-kicker">The ritual</span><strong>Crumple the old ticket</strong><span>Drag and release</span></div>
    </div>
  );
}

export function ChapterBlock({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return <AnimatedContent distance={34} direction="vertical" duration={.65} delay={delay}>{children}</AnimatedContent>;
}
