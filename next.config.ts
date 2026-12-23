import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The chat API reads content/ at runtime; make sure Vercel bundles it.
  outputFileTracingIncludes: {
    "/api/chat": ["./content/**/*"],
    "/projects/[slug]/opengraph-image": ["./content/**/*", "./app/fonts/archivo-bold.ttf"],
  },
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
