const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  await prisma.dependency.deleteMany();
  await prisma.service.deleteMany();

  const data = [
    { name: 'Identity Gateway', description: 'Central OAuth2/OIDC login and token issuance for all internal apps.', owner: 'aisha.khan', team: 'Platform Security', status: 'active', tier: 'critical', sunsetDate: null, replacement: null, migrationDoc: 'https://wiki.internal/identity' },
    { name: 'Legacy LDAP Bridge', description: 'LDAP compatibility shim for older directory integrations.', owner: 'marco.lee', team: 'Platform Security', status: 'deprecated', tier: 'internal', sunsetDate: new Date('2026-09-30'), replacement: 'Identity Gateway', migrationDoc: 'https://wiki.internal/ldap-migration' },
    { name: 'User Profile API v1', description: 'REST endpoint serving employee profile data.', owner: 'priya.nair', team: 'People Systems', status: 'deprecated', tier: 'critical', sunsetDate: new Date('2027-01-15'), replacement: 'User Profile API v2', migrationDoc: 'https://wiki.internal/profile-v2' },
    { name: 'User Profile API v2', description: 'Unified profile API with GraphQL and batch reads.', owner: 'priya.nair', team: 'People Systems', status: 'active', tier: 'critical', sunsetDate: null, replacement: null, migrationDoc: 'https://wiki.internal/profile-v2' },
    { name: 'Build Notifier', description: 'Sends build status notifications to chat and email.', owner: 'sam.ortiz', team: 'Dev Productivity', status: 'sunset', tier: 'internal', sunsetDate: new Date('2026-06-01'), replacement: 'CI Events Hub', migrationDoc: 'https://wiki.internal/ci-events' },
    { name: 'CI Events Hub', description: 'Unified pipeline event bus with webhooks and subscriptions.', owner: 'sam.ortiz', team: 'Dev Productivity', status: 'active', tier: 'internal', sunsetDate: null, replacement: null, migrationDoc: 'https://wiki.internal/ci-events' },
    { name: 'ReportRunner', description: 'Scheduled PDF report generator for finance and ops.', owner: 'nina.park', team: 'Business Ops', status: 'deprecated', tier: 'internal', sunsetDate: new Date('2026-12-01'), replacement: null, migrationDoc: null },
    { name: 'Asset CDN (legacy)', description: 'Static asset host on the old origin.', owner: 'tom.reed', team: 'Web Platform', status: 'deprecated', tier: 'critical', sunsetDate: new Date('2026-08-15'), replacement: 'Edge Asset Platform', migrationDoc: 'https://wiki.internal/cdn-migrate' },
    { name: 'Edge Asset Platform', description: 'Global edge-hosted asset delivery with signed URLs.', owner: 'tom.reed', team: 'Web Platform', status: 'active', tier: 'critical', sunsetDate: null, replacement: null, migrationDoc: 'https://wiki.internal/edge-assets' },
    { name: 'Metrics Ingest v1', description: 'Legacy metrics intake service.', owner: '', team: 'Observability', status: 'sunset', tier: 'internal', sunsetDate: new Date('2026-05-01'), replacement: 'Metrics Ingest v2', migrationDoc: '' }
  ];

  const created = {};
  for (const s of data) created[s.name] = await prisma.service.create({ data: s });

  const deps = [
    ['Legacy LDAP Bridge', 'Identity Gateway', 'Bridge forwards tokens to gateway'],
    ['User Profile API v1', 'Identity Gateway', 'Authenticates requests'],
    ['User Profile API v2', 'Identity Gateway', 'Authenticates requests'],
    ['ReportRunner', 'User Profile API v1', 'Fetches employee records'],
    ['ReportRunner', 'Asset CDN (legacy)', 'Embeds logo assets in PDFs'],
    ['Build Notifier', 'User Profile API v1', 'Resolves user emails'],
    ['Asset CDN (legacy)', 'Identity Gateway', 'Signed upload auth']
  ];
  for (const [from, to, note] of deps) {
    await prisma.dependency.create({ data: { fromId: created[from].id, toId: created[to].id, note } });
  }
  console.log('Seeded', Object.keys(created).length, 'services');
}

main().catch(e => { console.error(e); process.exit(1); }).finally(() => prisma.$disconnect());
