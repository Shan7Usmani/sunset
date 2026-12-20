/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    outputFileTracingIncludes: {
      "/*": ["./prisma/seed.db"],
      "/api/**/*": ["./prisma/seed.db"],
      "/services/**/*": ["./prisma/seed.db"],
    },
  },
};
module.exports = nextConfig;
