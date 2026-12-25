import Link from "next/link";
import Aurora from "@/components/reactbits/Aurora";
import BlurText from "@/components/reactbits/BlurText";
import ShinyText from "@/components/reactbits/ShinyText";
import CountUp from "@/components/reactbits/CountUp";
import SpotlightCard from "@/components/reactbits/SpotlightCard";
import AnimatedContent from "@/components/reactbits/AnimatedContent";
import ClickSpark from "@/components/reactbits/ClickSpark";
import StarBorder from "@/components/reactbits/StarBorder";

function MockBadge({ tone, children }: { tone: "good" | "warn" | "bad"; children: React.ReactNode }) {
  const cls = tone === "good" ? "badge badge-active" : tone === "warn" ? "badge badge-deprecated" : "badge badge-sunset";
  return <span className={cls}><span className="badge-dot" />{children}</span>;
}

export default function LandingPage() {
  return (
    <ClickSpark sparkColor="#f2a45a" sparkSize={12} sparkRadius={20} sparkCount={9} duration={500}>
    <div className="landing">
      <div className="grain-overlay" aria-hidden="true" />
      <header className="landing-nav">
        <Link className="landing-brand" href="/">
          <span className="brand-mark" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="7" stroke="#f2a45a" strokeWidth="1.6"/>
              <path d="M3 16.5h18" stroke="#f2a45a" strokeWidth="1.6" strokeLinecap="round"/>
              <path d="M6 19.5h12" stroke="#6b6a67" strokeWidth="1.2" strokeLinecap="round"/>
            </svg>
          </span>
          <span className="brand-name" style={{ fontSize: 28 }}><ShinyText text="Sunset" speed={4} color="#1c1b19" shineColor="#f2a45a" /></span>
        </Link>
        <div className="landing-nav-links">
          <a className="landing-link" href="#how">How it works</a>
          <a className="landing-link" href="#capabilities">Capabilities</a>
          <Link className="btn btn-secondary btn-sm" href="/dashboard">Open app</Link>
        </div>
      </header>

      <section className="hero">
        <div className="hero-aurora" aria-hidden="true">
          <Aurora colorStops={["#f2a45a", "#d9772b", "#ffd29a"]} amplitude={1.0} blend={0.75} speed={0.45} height={0.55} glow={1.0} brightness={0.95} mouseInteraction={true} />
        </div>
        <div className="hero-copy">
          <AnimatedContent distance={30} direction="vertical" duration={0.6}>
            <div className="page-kicker"><ShinyText text="Service lifecycle control" speed={5} color="#d9772b" shineColor="#ffd29a" /></div>
          </AnimatedContent>
          <h1 className="hero-title">
            <BlurText text="Retire systems without the surprise." delay={90} animateBy="words" direction="top" className="hero-blur" />
          </h1>
          <AnimatedContent distance={24} direction="vertical" duration={0.7} delay={0.15}>
            <p className="hero-sub">
              Sunset gives platform teams a single place to track deprecations, owners, replacements, and dependency impact.
              See what is going away before it becomes an incident.
            </p>
          </AnimatedContent>
          <div className="hero-actions">
            <StarBorder as="div" color="#f2a45a" speed="4s"><Link className="btn btn-primary" href="/dashboard">Open dashboard</Link></StarBorder>
            <Link className="btn btn-secondary" href="/services">Browse catalog</Link>
          </div>
          <div className="hero-proof">
            <AnimatedContent distance={20} direction="vertical" duration={0.6} delay={0.1}>
              <div className="proof-item"><span className="proof-num">01</span><span>Track lifecycle status</span></div>
            </AnimatedContent>
            <AnimatedContent distance={20} direction="vertical" duration={0.6} delay={0.2}>
              <div className="proof-item"><span className="proof-num">02</span><span>Map migration impact</span></div>
            </AnimatedContent>
            <AnimatedContent distance={20} direction="vertical" duration={0.6} delay={0.3}>
              <div className="proof-item"><span className="proof-num">03</span><span>Catch orphaned owners</span></div>
            </AnimatedContent>
          </div>
        </div>

        <AnimatedContent distance={50} direction="horizontal" reverse={false} duration={0.9} delay={0.1}>
        <div className="hero-panel" aria-label="Product preview">
          <div className="preview-window">
            <div className="preview-top">
              <div className="preview-dots"><span /><span /><span /></div>
              <div className="preview-title"><ShinyText text="sunset / overview" speed={6} color="#8a8884" shineColor="#f2a45a" /></div>
            </div>
            <div className="preview-body">
              <div className="preview-stats">
                <SpotlightCard className="pstat-spot" spotlightColor="rgba(47,125,92,0.18)"><div className="pstat"><div className="pstat-label">Active</div><div className="pstat-value"><CountUp to={24} duration={1.6} /></div></div></SpotlightCard>
                <SpotlightCard className="pstat-spot" spotlightColor="rgba(184,106,27,0.18)"><div className="pstat"><div className="pstat-label">Deprecated</div><div className="pstat-value warn"><CountUp to={7} duration={1.6} /></div></div></SpotlightCard>
                <SpotlightCard className="pstat-spot" spotlightColor="rgba(179,75,60,0.18)"><div className="pstat"><div className="pstat-label">Sunset</div><div className="pstat-value danger"><CountUp to={3} duration={1.6} /></div></div></SpotlightCard>
              </div>
              <div className="preview-card">
                <div className="preview-card-head">
                  <span>Upcoming sunsets</span>
                  <span className="preview-muted">next 90 days</span>
                </div>
                <div className="prow">
                  <div>
                    <div className="prow-name">Legacy LDAP Bridge</div>
                    <div className="prow-meta">Platform Security · 2 dependents</div>
                  </div>
                  <div className="prow-right"><MockBadge tone="warn">Deprecated</MockBadge><div className="prow-date">Sep 30</div></div>
                </div>
                <div className="prow">
                  <div>
                    <div className="prow-name">ReportRunner</div>
                    <div className="prow-meta">Business Ops · no owner</div>
                  </div>
                  <div className="prow-right"><MockBadge tone="warn">Deprecated</MockBadge><div className="prow-date">Dec 1</div></div>
                </div>
                <div className="prow">
                  <div>
                    <div className="prow-name">Old Metrics Daemon</div>
                    <div className="prow-meta">SRE · migrated to Prometheus</div>
                  </div>
                  <div className="prow-right"><MockBadge tone="bad">Sunset</MockBadge><div className="prow-date">Jun 1</div></div>
                </div>
              </div>
            </div>
          </div>
        </div>
        </AnimatedContent>
      </section>

      <section className="section" id="capabilities">
        <div className="section-head">
          <div className="page-kicker"><ShinyText text="Capabilities" speed={5} color="#d9772b" shineColor="#ffd29a" /></div>
          <h2 className="section-title"><BlurText text="Everything you need to retire software safely." delay={60} animateBy="words" direction="top" /></h2>
          <p className="section-sub">A calm system of record for the messy middle between "we should deprecate this" and "it is finally gone."</p>
        </div>
        <div className="features">
          <AnimatedContent distance={35} direction="vertical" duration={0.6} delay={0.05}><SpotlightCard className="feature-spot" spotlightColor="rgba(242,164,90,0.16)"><div className="feature">
            <div className="feature-icon">◷</div>
            <h3 className="feature-title">Lifecycle tracking</h3>
            <p className="feature-text">Mark services active, deprecated, or sunset with clear dates and a single source of truth.</p>
          </div></SpotlightCard></AnimatedContent>
          <AnimatedContent distance={35} direction="vertical" duration={0.6} delay={0.12}><SpotlightCard className="feature-spot" spotlightColor="rgba(242,164,90,0.16)"><div className="feature">
            <div className="feature-icon">◎</div>
            <h3 className="feature-title">Dependency impact</h3>
            <p className="feature-text">See which systems still rely on a deprecated service so migrations do not break production.</p>
          </div></SpotlightCard></AnimatedContent>
          <AnimatedContent distance={35} direction="vertical" duration={0.6} delay={0.19}><SpotlightCard className="feature-spot" spotlightColor="rgba(242,164,90,0.16)"><div className="feature">
            <div className="feature-icon">◇</div>
            <h3 className="feature-title">Ownership clarity</h3>
            <p className="feature-text">Surface orphaned services with no owner before they become mystery infrastructure.</p>
          </div></SpotlightCard></AnimatedContent>
          <AnimatedContent distance={35} direction="vertical" duration={0.6} delay={0.26}><SpotlightCard className="feature-spot" spotlightColor="rgba(242,164,90,0.16)"><div className="feature">
            <div className="feature-icon">↗</div>
            <h3 className="feature-title">Migration paths</h3>
            <p className="feature-text">Attach the replacement and migration doc so consumers know exactly where to go.</p>
          </div></SpotlightCard></AnimatedContent>
        </div>
      </section>

      <section className="section how" id="how">
        <div className="section-head">
          <div className="page-kicker"><ShinyText text="How it works" speed={5} color="#d9772b" shineColor="#ffd29a" /></div>
          <h2 className="section-title"><BlurText text="From should retire this to actually done." delay={60} animateBy="words" direction="top" /></h2>
        </div>
        <div className="steps">
          <AnimatedContent distance={30} direction="vertical" duration={0.6} delay={0.05}><SpotlightCard className="step-spot" spotlightColor="rgba(242,164,90,0.14)"><div className="step">
            <div className="step-num">1</div>
            <h3 className="step-title">Register the service</h3>
            <p className="step-text">Add the system, owner, team, tier, and current lifecycle status.</p>
          </div></SpotlightCard></AnimatedContent>
          <AnimatedContent distance={30} direction="vertical" duration={0.6} delay={0.15}><SpotlightCard className="step-spot" spotlightColor="rgba(242,164,90,0.14)"><div className="step">
            <div className="step-num">2</div>
            <h3 className="step-title">Map dependencies</h3>
            <p className="step-text">Link what it depends on and what depends on it to understand blast radius.</p>
          </div></SpotlightCard></AnimatedContent>
          <AnimatedContent distance={30} direction="vertical" duration={0.6} delay={0.25}><SpotlightCard className="step-spot" spotlightColor="rgba(242,164,90,0.14)"><div className="step">
            <div className="step-num">3</div>
            <h3 className="step-title">Track the sunset</h3>
            <p className="step-text">Set a date, name the replacement, and watch the dashboard until it's safe to retire.</p>
          </div></SpotlightCard></AnimatedContent>
        </div>
      </section>

      <section className="closing">
        <div>
          <div className="page-kicker"><ShinyText text="Ready when you are" speed={5} color="#d9772b" shineColor="#ffd29a" /></div>
          <h2 className="closing-title"><BlurText text="Make deprecations boring." delay={80} animateBy="words" direction="top" /></h2>
          <p className="section-sub" style={{ marginBottom: 0 }}>A calm system of record for the work that prevents outages.</p>
        </div>
        <StarBorder as="div" color="#f2a45a" speed="4s"><Link className="btn btn-primary" href="/dashboard">Open the tracker</Link></StarBorder>
      </section>

      <footer className="landing-footer">
        <div className="landing-footer-left">
          <span className="brand-name" style={{ fontSize: 22 }}><ShinyText text="Sunset" speed={4} color="#1c1b19" shineColor="#f2a45a" /></span>
          <span className="landing-footer-note">Deprecation &amp; migration tracking for platform teams.</span>
        </div>
        <div className="landing-footer-note">Built with Next.js</div>
      </footer>
    </div>
    </ClickSpark>
  );
}
