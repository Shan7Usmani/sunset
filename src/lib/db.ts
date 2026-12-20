import { PrismaClient } from '@prisma/client';
import fs from 'fs';
import path from 'path';

function ensureDb() {
  if (process.env.VERCEL) {
    const tmp = '/tmp/sunset.db';
    if (!fs.existsSync(tmp)) {
      const seed = path.join(process.cwd(), 'prisma', 'seed.db');
      if (fs.existsSync(seed)) {
        fs.copyFileSync(seed, tmp);
      }
    }
    if (!process.env.DATABASE_URL) {
      process.env.DATABASE_URL = `file:${tmp}`;
    }
  }
}
ensureDb();

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient | undefined };
export const prisma = globalForPrisma.prisma ?? new PrismaClient();
if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;

export type Status = 'active' | 'deprecated' | 'sunset';
export type Tier = 'critical' | 'internal' | 'experimental';

export function daysUntil(date: Date | string | null): number | null {
  if (!date) return null;
  const d = typeof date === 'string' ? new Date(date) : date;
  const now = new Date();
  const a = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const b = Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
  return Math.round((b - a) / 86400000);
}

export function statusLabel(s: string) {
  return s === 'deprecated' ? 'Deprecated' : s === 'sunset' ? 'Sunset' : 'Active';
}
