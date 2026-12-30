import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

const originOf = (value?: string) => {
  if (!value) return null;
  try {
    return new URL(value).origin;
  } catch {
    return null;
  }
};

const supabaseOrigin = originOf(process.env.NEXT_PUBLIC_SUPABASE_URL);

// Only the demo and scheduler origins you configure may be framed.
const frameOrigins = [
  process.env.NEXT_PUBLIC_SCHEDULING_URL,
  process.env.NEXT_PUBLIC_DEMO_CHATBOT_URL,
  process.env.NEXT_PUBLIC_DEMO_VOICE_AGENT_URL,
  process.env.NEXT_PUBLIC_DEMO_WHATSAPP_URL,
  process.env.NEXT_PUBLIC_DEMO_ANALYTICS_URL,
  process.env.NEXT_PUBLIC_DEMO_RAG_URL,
]
  .map(originOf)
  .filter(Boolean);

const csp = [
  "default-src 'self'",
  // Next.js needs inline bootstrap scripts on statically rendered pages.
  `script-src 'self' 'unsafe-inline' https://www.googletagmanager.com${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob:${supabaseOrigin ? ` ${supabaseOrigin}` : ""}`,
  "font-src 'self'",
  `connect-src 'self' https://*.google-analytics.com https://www.googletagmanager.com${supabaseOrigin ? ` ${supabaseOrigin}` : ""}${isDev ? " ws:" : ""}`,
  `frame-src ${frameOrigins.length ? frameOrigins.join(" ") : "'none'"}`,
  "frame-ancestors 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  experimental: {
    // Admin image uploads are sent through a server action (3 MB limit enforced in code).
    serverActions: { bodySizeLimit: "4mb" },
  },
  images: {
    remotePatterns: supabaseOrigin
      ? [new URL(`${supabaseOrigin}/storage/v1/object/public/**`)]
      : [],
  },
  async redirects() {
    // Once NEXT_PUBLIC_SITE_URL is a custom domain, send the old Vercel host there.
    const site = originOf(process.env.NEXT_PUBLIC_SITE_URL);
    if (!site || site.endsWith(".vercel.app")) return [];
    return [{ source: "/:path*", has: [{ type: "host", value: "genzbrookai.vercel.app" }], destination: `${site}/:path*`, permanent: true }];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), geolocation=(), microphone=(self)" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
        ],
      },
    ];
  },
};

export default nextConfig;
