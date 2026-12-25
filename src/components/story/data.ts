"use client";
import { useEffect, useState } from "react";

export type Service = {
  id: string;
  name: string;
  description: string;
  owner: string;
  team: string;
  status: string;
  tier: string;
  sunsetDate: string | null;
  replacement: string | null;
  migrationDoc: string | null;
  dependents?: number;
};

export type StoryData = {
  services: Service[];
  loading: boolean;
  reload: () => void;
};

export function useServices(): StoryData {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  const reload = () => {
    setLoading(true);
    fetch("/api/services", { cache: "no-store" })
      .then(r => (r.ok ? r.json() : []))
      .then(d => { if (Array.isArray(d)) setServices(d); })
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(reload, []);
  return { services, loading, reload };
}

export const LANES = [
  { id: "active", name: "Active", task: "Healthy & supported", color: "#46bfa6" },
  { id: "deprecated", name: "Deprecated", task: "Migration in progress", color: "#f5b74d" },
  { id: "sunset", name: "Sunset", task: "Past end of life", color: "#ff6659" },
  { id: "orphaned", name: "Orphaned", task: "No owner assigned", color: "#9c98a8" },
];

export function inLane(s: Service, lane: string) {
  return lane === "orphaned" ? (!s.owner.trim() && s.status !== "active") : s.status === lane;
}

export function fmtDate(iso: string | null) {
  if (!iso) return "No date set";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "No date set";
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export function daysUntil(iso: string | null) {
  if (!iso) return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  const now = new Date();
  const a = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const b = Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
  return Math.round((b - a) / 86400000);
}

export const STORY_CHAPTERS = [
  { id: "prologue", label: "Prologue" },
  { id: "signal", label: "The signal" },
  { id: "impact", label: "Blast radius" },
  { id: "evidence", label: "The evidence" },
  { id: "ritual", label: "The ritual" },
  { id: "epilogue", label: "Epilogue" },
];
