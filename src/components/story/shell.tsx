"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import ClickSpark from "@/components/bits/ClickSpark";
import ShinyText from "@/components/bits/ShinyText";
import { STORY_CHAPTERS, useServices } from "@/components/story/data";

const PromptBar: any = dynamic(() => import("@/components/bits/PromptBar"), { ssr: false });

const TABS = [
  { href: "/", num: "00", label: "Story" },
  { href: "/dashboard", num: "01", label: "Overview" },
  { href: "/services", num: "02", label: "Catalog" },
  { href: "/services/new", num: "03", label: "Register" },
];

export default function StoryShell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const router = useRouter();
  const { services } = useServices();
  const [open, setOpen] = useState(false);
  const [activeChapter, setActiveChapter] = useState("prologue");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(v => !v);
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (path !== "/") return;
    const observer = new IntersectionObserver(
      entries => {
        const hit = entries.filter(e => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (hit) setActiveChapter(hit.target.id);
      },
      { rootMargin: "-25% 0px -45% 0px", threshold: [0, .1, .3, .6] }
    );
    STORY_CHAPTERS.forEach(c => {
      const el = document.getElementById(c.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [path]);

  const commands = services.slice(0, 8).map(s => ({
    key: s.id,
    name: `/${s.name.toLowerCase().replace(/\s+/g, "-")}`,
    description: `${s.team} · ${s.status}`,
  }));

  return (
    <ClickSpark sparkColor="#ff7a35" sparkSize={10} sparkRadius={18} sparkCount={8} duration={450}>
      <div className="grain" aria-hidden="true" />
      <header className="topbar">
        <Link href="/" className="topbar-brand" aria-label="Sunset home">
          <span className="topbar-mark" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="7" stroke="#ff7a35" strokeWidth="1.7" />
              <path d="M3 16.5h18" stroke="#ff7a35" strokeWidth="1.7" strokeLinecap="round" />
              <path d="M6 19.5h12" stroke="#6f6c66" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
          </span>
          <ShinyText text="Sunset" speed={5} color="#f5f1e9" shineColor="#ff7a35" />
        </Link>

        <nav className="topbar-tabs" aria-label="Story chapters">
          {TABS.map(t => {
            const active = t.href === "/" ? path === "/" : path.startsWith(t.href);
            return (
              <Link key={t.href} href={t.href} className="topbar-tab" data-active={active}>
                <span className="topbar-num">{t.num}</span>{t.label}
              </Link>
            );
          })}
        </nav>

        <div className="topbar-actions">
          <button className="btn btn-secondary btn-sm" onClick={() => setOpen(true)}>
            Jump to <span className="keycap">⌘K</span>
          </button>
        </div>
      </header>

      {path === "/" && (
        <aside className="chapter-rail" aria-label="Chapter progress">
          {STORY_CHAPTERS.map(c => (
            <button key={c.id} data-active={activeChapter === c.id} onClick={() => document.getElementById(c.id)?.scrollIntoView({ behavior: "smooth" })}>
              <span>{c.label}</span><i />
            </button>
          ))}
        </aside>
      )}

      {children}

      {open && (
        <div className="command-overlay" onMouseDown={e => { if (e.target === e.currentTarget) setOpen(false); }}>
          <PromptBar
            placeholder="Jump to a service or command..."
            sources={[
              { key: "services", name: "Service registry", description: "Jump to any service", icon: undefined },
            ]}
            commands={commands}
            models={[]}
            efforts={[]}
            background="#141418"
            color="#f5f1e9"
            menuBackground="#141418"
            sparkColor="#ff7a35"
            width={560}
            onSend={(text: string) => {
              setOpen(false);
              const q = text.trim().toLowerCase();
              const hit = services.find(s => s.name.toLowerCase().includes(q));
              if (hit) router.push(`/services/${hit.id}`);
              else router.push(`/services?q=${encodeURIComponent(q)}`);
            }}
          />
        </div>
      )}
    </ClickSpark>
  );
}
