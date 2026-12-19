import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

// Set by `npm run build:cloudflare`. All other builds, including Vercel, are unaffected.
const isCloudflare = process.env.DEPLOY_TARGET === "cloudflare";

// No-slash URLs are redirected to the trailing-slash form by `trailingSlash: true` (308 on a Next.js server).
// On Cloudflare, public/_redirects returns a 301 for each of them.

// A static export has no server, so Next.js headers, redirects and image optimisation are unavailable.
const cloudflareConfig: NextConfig = {
  output: "export",
};

const serverConfig: NextConfig = {
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return [
      { source: "/services", destination: "/#services", statusCode: 301 as const },
      { source: "/products", destination: "/#catalogue", statusCode: 301 as const },
      { source: "/contact", destination: "/#enquiry", statusCode: 301 as const },
      { source: "/clients", destination: "/", statusCode: 301 as const },
    ];
  },
};

const nextConfig: NextConfig = {
  poweredByHeader: false,
  trailingSlash: true,
  // Originals are served untouched: no resizing, cropping or re-encoding.
  images: { unoptimized: true },
  ...(isCloudflare ? cloudflareConfig : serverConfig),
};

export default nextConfig;
