import Link from "next/link";
import ClickSpark from "@/components/reactbits/ClickSpark";
import ShinyText from "@/components/reactbits/ShinyText";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <ClickSpark sparkColor="#f2a45a" sparkSize={12} sparkRadius={20} sparkCount={9} duration={500}>
      <div className="shell">
        <div className="grain-overlay" aria-hidden="true" />
        <aside className="sidebar">
          <div className="brand">
            <Link href="/" className="brand-mark" aria-label="Sunset home">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="7" stroke="#f2a45a" strokeWidth="1.6"/>
                <path d="M3 16.5h18" stroke="#f2a45a" strokeWidth="1.6" strokeLinecap="round"/>
                <path d="M6 19.5h12" stroke="#6b6a67" strokeWidth="1.2" strokeLinecap="round"/>
              </svg>
            </Link>
            <div>
              <div className="brand-name"><Link href="/"><ShinyText text="Sunset" speed={4} color="#f4f1ea" shineColor="#f2a45a" /></Link></div>
              <div className="brand-tag">deprecation tracker</div>
            </div>
          </div>
          <nav className="nav">
            <a className="nav-link" href="/dashboard"><span className="nav-dot" />Overview</a>
            <a className="nav-link" href="/services"><span className="nav-dot" />Catalog</a>
            <a className="nav-link" href="/services/new"><span className="nav-dot" />Register service</a>
          </nav>
          <div className="sidebar-foot">
            <div className="sidebar-foot-label">Platform ops</div>
            <div className="sidebar-foot-text">Know what is going away before it breaks you.</div>
          </div>
        </aside>
        <main className="main">{children}</main>
      </div>
    </ClickSpark>
  );
}
