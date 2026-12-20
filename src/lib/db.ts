import { PrismaClient } from '@prisma/client';
import fs from 'fs';
import path from 'path';
import { seedDbBase64 } from './seed-db';

function resolveDbUrl() {
  if (process.env.VERCEL) {
    const tmp = '/tmp/sunset.db';
    if (!fs.existsSync(tmp)) {
      const candidates = [
        path.join(process.cwd(), 'prisma', 'seed.db'),
        path.join(process.cwd(), 'seed.db'),
      ];
      const seed = candidates.find((p) => fs.existsSync(p));
      if (seed) {
        fs.copyFileSync(seed, tmp);
      } else {
        // Fallback: write the bundled seed DB (reliable on serverless).
        fs.writeFileSync(tmp, Buffer.from(seedDbBase64, 'base64'));
      }
    }
    return `file:${tmp}`;
  }
  return process.env.DATABASE_URL || 'file:./dev.db';
}

const url = resolveDbUrl();
const globalForPrisma = globalThis as unknown as { prisma: PrismaClient | undefined };
export const prisma = globalForPrisma.prisma ?? new PrismaClient({ datasources: { db: { url } } });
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
