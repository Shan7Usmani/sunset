import Link from "next/link";
import Aurora from "@/components/reactbits/Aurora";

function MockBadge({ tone, children }: { tone: "good" | "warn" | "bad"; children: React.ReactNode }) {
  const cls = tone === "good" ? "badge badge-active" : tone === "warn" ? "badge badge-deprecated" : "badge badge-sunset";
  return <span className={cls}><span className="badge-dot" />{children}</span>;
}

export default function LandingPage() {
  return (
    <div className="landing">
      <header className="landing-nav">
        <Link className="landing-brand" href="/">
          <span className="brand-mark" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="7" stroke="#f2a45a" strokeWidth="1.6"/>
              <path d="M3 16.5h18" stroke="#f2a45a" strokeWidth="1.6" strokeLinecap="round"/>
              <path d="M6 19.5h12" stroke="#6b6a67" strokeWidth="1.2" strokeLinecap="round"/>
            </svg>
          </span>
          <span className="brand-name" style={{ fontSize: 28 }}>Sunset</span>
        </Link>
        <div className="landing-nav-links">
          <a className="landing-link" href="#how">How it works</a>
          <a className="landing-link" href="#capabilities">Capabilities</a>
          <Link className="btn btn-secondary btn-sm" href="/dashboard">Open app</Link>
        </div>
      </header>

      <section className="hero">
        <div className="hero-aurora" aria-hidden="true">
          <Aurora
            colorStops={["#f2a45a", "#d9772b", "#ffd29a"]}
            amplitude={0.9}
            blend={0.7}
            speed={0.45}
            height={0.55}
            glow={0.9}
            brightness={0.9}
            mouseInteraction={true}
          />
        </div>
        <div className="hero-copy">
          <div className="page-kicker">Service lifecycle control</div>
          <h1 className="hero-title">Retire systems <span className="hero-italic">without the surprise.</span></h1>
          <p className="hero-sub">
            Sunset gives platform teams a single place to track deprecations, owners, replacements, and dependency impact.
            See what is going away before it becomes an incident.
          </p>
          <div className="hero-actions">
            <Link className="btn btn-primary" href="/dashboard">Open dashboard</Link>
            <Link className="btn btn-secondary" href="/services">Browse catalog</Link>
          </div>
          <div className="hero-proof">
            <div className="proof-item"><span className="proof-num">01</span><span>Track lifecycle status</span></div>
            <div className="proof-item"><span className="proof-num">02</span><span>Map migration impact</span></div>
            <div className="proof-item"><span className="proof-num">03</span><span>Catch orphaned owners</span></div>
          </div>
        </div>

        <div className="hero-panel" aria-label="Product preview">
          <div className="preview-window">
            <div className="preview-top">
              <div className="preview-dots"><span /><span /><span /></div>
              <div className="preview-title">sunset / overview</div>
            </div>
            <div className="preview-body">
              <div className="preview-stats">
                <div className="pstat"><div className="pstat-label">Active</div><div className="pstat-value">24</div></div>
                <div className="pstat"><div className="pstat-label">Deprecated</div><div className="pstat-value warn">7</div></div>
                <div className="pstat"><div className="pstat-label">Sunset</div><div className="pstat-value danger">3</div></div>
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
                    <div className="prow-name">Build Notifier</div>
                    <div className="prow-meta">Dev Productivity · replaced</div>
                  </div>
                  <div className="prow-right"><MockBadge tone="bad">Sunset</MockBadge><div className="prow-date">Jun 1</div></div>
                </div>
              </div>
              <div className="preview-risk">
                <span className="risk-dot" />
                <span><strong>Migration risk:</strong> User Profile API v1 still has 2 dependents.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="signal-strip">
        <div className="signal-item"><span className="signal-label">Built for</span><span className="signal-value">Platform &amp; infra teams</span></div>
        <div className="signal-item"><span className="signal-label">Tracks</span><span className="signal-value">Services, owners, dependencies</span></div>
        <div className="signal-item"><span className="signal-label">Outcome</span><span className="signal-value">Safer migrations, fewer breakages</span></div>
      </section>

      <section className="section" id="capabilities">
        <div className="section-head">
          <div className="page-kicker">Capabilities</div>
          <h2 className="section-title">Everything a sunset needs, in one place.</h2>
          <p className="section-sub">The details that usually live in spreadsheets, docs, and tribal knowledge - made visible and actionable.</p>
        </div>
        <div className="feature-grid">
          <div className="feature">
            <div className="feature-icon">◷</div>
            <h3 className="feature-title">Lifecycle visibility</h3>
            <p className="feature-text">Mark services active, deprecated, or sunset. Set a target date and keep the plan explicit.</p>
          </div>
          <div className="feature">
            <div className="feature-icon">◎</div>
            <h3 className="feature-title">Dependency impact</h3>
            <p className="feature-text">See what depends on a service before you turn it off. No more guessing who breaks.</p>
          </div>
          <div className="feature">
            <div className="feature-icon">◌</div>
            <h3 className="feature-title">Ownership clarity</h3>
            <p className="feature-text">Every service has an owner and team. Orphaned deprecations surface automatically.</p>
          </div>
          <div className="feature">
            <div className="feature-icon">↗</div>
            <h3 className="feature-title">Migration path</h3>
            <p className="feature-text">Attach the replacement and migration doc so consumers know exactly where to go.</p>
          </div>
        </div>
      </section>

      <section className="section how" id="how">
        <div className="section-head">
          <div className="page-kicker">How it works</div>
          <h2 className="section-title">From “we should retire this” to actually done.</h2>
        </div>
        <div className="steps">
          <div className="step">
            <div className="step-num">1</div>
            <h3 className="step-title">Register the service</h3>
            <p className="step-text">Add the system, owner, team, tier, and current lifecycle status.</p>
          </div>
          <div className="step">
            <div className="step-num">2</div>
            <h3 className="step-title">Map dependencies</h3>
            <p className="step-text">Link what it depends on and what depends on it to understand blast radius.</p>
          </div>
          <div className="step">
            <div className="step-num">3</div>
            <h3 className="step-title">Track the sunset</h3>
            <p className="step-text">Set a date, name the replacement, and watch the dashboard until it’s safe to retire.</p>
          </div>
        </div>
      </section>

      <section className="closing">
        <div>
          <div className="page-kicker">Ready when you are</div>
          <h2 className="closing-title">Make deprecations boring.</h2>
          <p className="section-sub" style={{ marginBottom: 0 }}>A calm system of record for the work that prevents outages.</p>
        </div>
        <Link className="btn btn-primary" href="/dashboard">Open the tracker</Link>
      </section>

      <footer className="landing-footer">
        <div className="landing-footer-left">
          <span className="brand-name" style={{ fontSize: 22 }}>Sunset</span>
          <span className="landing-footer-note">Deprecation &amp; migration tracking for platform teams.</span>
        </div>
        <div className="landing-footer-note">Built with Next.js</div>
      </footer>
    </div>
  );
}
