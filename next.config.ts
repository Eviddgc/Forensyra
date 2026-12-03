import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";
// `/admin` is off in production until a GitHub OAuth proxy exists. Setting
// ENABLE_CMS=true re-enables both the routes and their relaxed CSP.
const cmsEnabled = isDev || process.env.ENABLE_CMS === "true";

/**
 * A nonce-based CSP requires every route to render dynamically, which would
 * trade away this site's fully static output. Following Next's documented
 * non-nonce policy, inline script/style stay allowed (the pre-paint intro
 * script, the JSON-LD blocks and React's style attributes are inline), but
 * every *source* is pinned to this origin, and framing, plugins, workers and
 * cross-origin form posts are blocked.
 */
// Cloudflare Turnstile guards the public forms; its api.js, challenge iframe
// and verification calls all live on challenges.cloudflare.com.
const TURNSTILE_ORIGIN = "https://challenges.cloudflare.com";

const siteContentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' ${TURNSTILE_ORIGIN} https://va.vercel-scripts.com${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  `connect-src 'self' ${TURNSTILE_ORIGIN} https://va.vercel-scripts.com${isDev ? " ws: wss:" : ""}`,
  `frame-src 'self' ${TURNSTILE_ORIGIN}`,
  "media-src 'self'",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

/**
 * Decap CMS (§ content/admin) is a third-party SPA: it loads its bundle from a
 * CDN and talks to GitHub (and, once configured, an OAuth proxy), so the strict
 * policy would break the editor. It gets a relaxed policy that still forbids
 * plugins, framing and <base> hijacking. Tighten this when the OAuth proxy is
 * set up and its origin is known.
 */
const cmsContentSecurityPolicy = [
  "default-src 'self'",
  // Decap loads its bundle from a CDN and validates the config with Ajv, which
  // compiles validators through `new Function` — hence 'unsafe-eval' here.
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://unpkg.com https://cdn.jsdelivr.net",
  // The admin theme mirrors the site's Playfair/Inter/IBM Plex Mono pairing.
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data: https://fonts.gstatic.com",
  // `npx decap-server` (local backend) listens on :8081 in development only.
  `connect-src 'self' https:${isDev ? " http://localhost:8081" : ""}`,
  "media-src 'self' blob:",
  "frame-src 'self' https:",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "frame-ancestors 'none'",
].join("; ");
const nextConfig: NextConfig = {
  // Static export for the githack-hosted preview branch only.
  output: "export",
  basePath: "/Eviddgc/Forensyra/preview-evid-flip",
  trailingSlash: true,
  images: { unoptimized: true },
  typescript: { ignoreBuildErrors: true },
  // Don't advertise the framework in every response.
  poweredByHeader: false,
  // The CMS routes read their shell, config and theme from `content/admin` at
  // request time. Include the folder in the server traces so an opt-in
  // production deploy (ENABLE_CMS=true) still has the files on disk.
  outputFileTracingIncludes: {
    "/admin": ["./content/admin/**/*"],
    "/admin/*": ["./content/admin/**/*"],
  },
  experimental: {
    // Marks this 16.4.0 → 16.4.3 upgrade as a security-driven change, so the
    // dev/build advisory nudge stops firing on every run.
    agentUpgrade: "security",
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "Content-Security-Policy", value: siteContentSecurityPolicy },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
          { key: "Cross-Origin-Resource-Policy", value: "same-site" },
          { key: "X-Permitted-Cross-Domain-Policies", value: "none" },
          { key: "X-DNS-Prefetch-Control", value: "off" },
          {
            key: "Permissions-Policy",
            value:
              "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()",
          },
          // HSTS is production-only: sending it from a plain-HTTP dev server
          // would pin localhost to HTTPS in the browser.
          ...(isDev
            ? []
            : [
                {
                  key: "Strict-Transport-Security",
                  value: "max-age=31536000; includeSubDomains; preload",
                },
              ]),
        ],
      },
      // `/admin` ships disabled unless ENABLE_CMS is set (see
      // src/app/admin/route.ts), so the relaxed CMS policy is opt-in.
      ...(cmsEnabled
        ? [
            {
              // Last match wins for duplicate keys, so this overrides only the
              // CSP.
              source: "/admin/:path*",
              headers: [
                {
                  key: "Content-Security-Policy",
                  value: cmsContentSecurityPolicy,
                },
              ],
            },
          ]
        : []),
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
