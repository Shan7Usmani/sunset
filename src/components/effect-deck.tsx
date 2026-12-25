"use client";
import { useState } from "react";
import Aurora from "@/components/reactbits/Aurora";
import FaultyTerminal from "@/components/reactbits/FaultyTerminal";
import SignalOrb from "@/components/reactbits/SignalOrb";
import CometDial from "@/components/reactbits/CometDial";
import RewriteDiff from "@/components/reactbits/RewriteDiff";
import SourceStack from "@/components/reactbits/SourceStack";
import MentionDeck from "@/components/reactbits/MentionDeck";
import PaperCrumple from "@/components/reactbits/PaperCrumple";
import PeekRating from "@/components/reactbits/PeekRating";

const TICKET = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="800" viewBox="0 0 640 800">
    <rect width="640" height="800" fill="#f4f0e8"/>
    <rect x="0" y="0" width="640" height="18" fill="#ff7a35"/>
    <text x="56" y="120" font-family="Georgia,serif" font-size="64" fill="#1c1b19">Sunset</text>
    <text x="56" y="170" font-family="sans-serif" font-size="18" letter-spacing="6" fill="#8a5a32">DEPRECATION NOTICE</text>
    <line x1="56" y1="210" x2="584" y2="210" stroke="#d8d5ce" stroke-width="2"/>
    <text x="56" y="270" font-family="Georgia,serif" font-size="34" fill="#1c1b19">Legacy LDAP Bridge</text>
    <text x="56" y="320" font-family="sans-serif" font-size="20" fill="#5f5e5a">Retirement date: Sep 30</text>
    <text x="56" y="360" font-family="sans-serif" font-size="20" fill="#5f5e5a">Replacement: OIDC Gateway</text>
    <text x="56" y="400" font-family="sans-serif" font-size="20" fill="#5f5e5a">Dependents: 2 services</text>
    <rect x="56" y="470" width="220" height="56" rx="8" fill="#1c1b19"/>
    <text x="84" y="506" font-family="sans-serif" font-size="20" fill="#f4f0e8">CRUMPLE TO RETIRE</text>
  </svg>`
)}`;

const sources = [
  {
    publisher: "Sunset",
    title: "Legacy LDAP Bridge - migration doc",
    href: "#capabilities",
    excerpt: "Step-by-step cutover to OIDC Gateway, including token rollout and rollback plan.",
    color: "#ff7a35",
  },
  {
    publisher: "Architecture",
    title: "ADR-042: Retire directory bridges",
    href: "#how",
    excerpt: "Decision record and blast-radius analysis for the two dependent services.",
    color: "#46bfa6",
  },
  {
    publisher: "Runbook",
    title: "Platform ops sunset checklist",
    href: "#how",
    excerpt: "Owner sign-off, dependency verification, and final traffic drain gates.",
    color: "#8b74d6",
  },
];

const mentions = [
  { id: "sec", name: "Platform Security", type: "person", color: "#ff7a35" },
  { id: "ops", name: "Business Ops", type: "agent", color: "#f5b74d" },
  { id: "sre", name: "SRE", type: "person", color: "#46bfa6" },
  { id: "runbook", name: "Migration runbook", type: "document", color: "#91bfff" },
  { id: "adr", name: "ADR-042", type: "document", color: "#a5abdc" },
];

export function HeroAtmosphere() {
  return (
    <div className="hero-atmosphere" aria-hidden="true">
      <FaultyTerminal
        tint="#ff7a35"
        scale={1.1}
        digitSize={1.35}
        timeScale={0.2}
        scanlineIntensity={0.25}
        glitchAmount={0.35}
        flickerAmount={0.25}
        noiseAmp={0.4}
        chromaticAberration={0.15}
        curvature={0.12}
        glow={0.35}
        brightness={0.45}
        vignette={0.5}
        className="hero-terminal"
      />
      <div className="hero-aurora">
        <Aurora
          colorStops={["#ff7a35", "#f5b74d", "#ff4d2d"]}
          amplitude={0.9}
          blend={0.7}
          speed={0.4}
          height={0.5}
          glow={0.9}
          brightness={0.75}
          mouseInteraction={true}
        />
      </div>
    </div>
  );
}

export function SignalWidget() {
  const states = ["thinking", "focused", "waiting", "success"];
  const [idx, setIdx] = useState(0);
  return (
    <div className="fx-widget fx-signal">
      <SignalOrb
        state={states[idx]}
        size={116}
        color="#ff7a35"
        highlight="#ffd29a"
        speed={1.1}
        intensity={1.1}
        onClick={() => setIdx((i) => (i + 1) % states.length)}
        ariaLabel="Cycle system signal state"
      />
      <div className="fx-caption">
        <span className="fx-caption-kicker">Live signal</span>
        <strong>{states[idx]}</strong>
        <span>Click to cycle state</span>
      </div>
    </div>
  );
}

export function ReadinessDial({ label = "Migration readiness", initial = 68 }) {
  const [value, setValue] = useState(initial);
  return (
    <div className="fx-widget fx-dial">
      <CometDial
        value={value}
        onChange={setValue}
        min={0}
        max={100}
        label={label}
        unit="%"
        accent="#ff7a35"
        ink="#f4f1ea"
        size={196}
        sweep={300}
        thickness={5}
        speed={22}
      />
    </div>
  );
}

export function MigrationDiff() {
  return (
    <div className="fx-widget">
      <RewriteDiff
        title="Sunset policy review"
        original="Legacy LDAP Bridge will be shut down on Sep 30. Please migrate."
        suggestion="Legacy LDAP Bridge retires Sep 30. Move 2 dependents to OIDC Gateway using ADR-042 and confirm owner sign-off."
        surfaceColor="#18181d"
        color="#f4f1ea"
        addedColor="#46bfa6"
        removedColor="#ff6659"
        width={460}
        fontSize={15}
      />
    </div>
  );
}

export function DocStack() {
  return (
    <div className="fx-widget">
      <SourceStack
        sources={sources}
        label="Migration sources"
        defaultOpen={false}
        surfaceColor="#18181d"
        color="#f4f1ea"
        width={360}
      />
    </div>
  );
}

export function OwnerMentions() {
  return (
    <div className="fx-widget">
      <MentionDeck
        items={mentions}
        placeholder="Notify owners or attach docs..."
        background="#18181d"
        color="#f4f1ea"
        accent="#ff7a35"
        width={360}
        maxItems={4}
      />
    </div>
  );
}

export function RetireTicket() {
  return (
    <div className="fx-widget fx-ticket">
      <PaperCrumple
        src={TICKET}
        alt="Deprecation notice ticket"
        width={220}
        height={275}
        sceneHeight={330}
        paperColor="#f4f0e8"
        crumpleAmount={0.9}
        foldCount={7}
        seed={11}
      />
      <div className="fx-caption">
        <span className="fx-caption-kicker">Retire the paperwork</span>
        <strong>Crumple the old ticket</strong>
        <span>Drag and release</span>
      </div>
    </div>
  );
}

export function ConfidenceRating() {
  const labels = ["Blocked", "Risky", "In progress", "On track", "Ready"];
  const [value, setValue] = useState(4);
  return (
    <div className="fx-widget fx-rating">
      <span className="fx-caption-kicker">Migration confidence</span>
      <PeekRating
        value={value}
        onChange={setValue}
        count={5}
        labels={labels}
        activeColor="#ff7a35"
        idleColor="#4a4952"
        tipColor="#26262c"
        tipTextColor="#f4f1ea"
        size={30}
      />
      <span className="fx-caption">{labels[value - 1] || "Not rated"}</span>
    </div>
  );
}

export function EffectsBento() {
  return (
    <div className="fx-bento">
      <div className="fx-tile fx-tile--wide">
        <div className="fx-tile-head"><span className="page-kicker">Live system</span><h3>Signal &amp; readiness</h3></div>
        <div className="fx-tile-row"><SignalWidget /><ReadinessDial /></div>
      </div>
      <div className="fx-tile fx-tile--wide">
        <div className="fx-tile-head"><span className="page-kicker">Policy engine</span><h3>Suggested migration edit</h3></div>
        <MigrationDiff />
      </div>
      <div className="fx-tile">
        <div className="fx-tile-head"><span className="page-kicker">Evidence</span><h3>Migration sources</h3></div>
        <DocStack />
      </div>
      <div className="fx-tile">
        <div className="fx-tile-head"><span className="page-kicker">Coordination</span><h3>Notify the owners</h3></div>
        <OwnerMentions />
      </div>
      <div className="fx-tile">
        <div className="fx-tile-head"><span className="page-kicker">Ritual</span><h3>Retire the ticket</h3></div>
        <RetireTicket />
      </div>
      <div className="fx-tile">
        <div className="fx-tile-head"><span className="page-kicker">Confidence</span><h3>Rate the migration</h3></div>
        <ConfidenceRating />
      </div>
    </div>
  );
}

export function OpsEffectsRow() {
  return (
    <div className="fx-ops">
      <div className="fx-tile"><div className="fx-tile-head"><span className="page-kicker">Readiness</span><h3>Migration dial</h3></div><ReadinessDial initial={54} /></div>
      <div className="fx-tile"><div className="fx-tile-head"><span className="page-kicker">Confidence</span><h3>Team rating</h3></div><ConfidenceRating /></div>
      <div className="fx-tile fx-tile--wide"><div className="fx-tile-head"><span className="page-kicker">Signal</span><h3>Live status</h3></div><SignalWidget /></div>
    </div>
  );
}

export function DetailEffectsRow() {
  return (
    <div className="fx-ops">
      <div className="fx-tile"><div className="fx-tile-head"><span className="page-kicker">Evidence</span><h3>Migration docs</h3></div><DocStack /></div>
      <div className="fx-tile"><div className="fx-tile-head"><span className="page-kicker">Sign-off</span><h3>Notify owners</h3></div><OwnerMentions /></div>
      <div className="fx-tile"><div className="fx-tile-head"><span className="page-kicker">Policy</span><h3>Suggested edit</h3></div><MigrationDiff /></div>
    </div>
  );
}
