import type { NextConfig } from "next";

const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://app.demopage.io",
  "style-src 'self' 'unsafe-inline'",
  "frame-src 'self' https://app.demopage.io",
  "connect-src 'self' https://app.demopage.io",
  "img-src 'self' data: https:",
].join("; ");

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [{ key: "Content-Security-Policy", value: csp }],
      },
    ];
  },
};

export default nextConfig;
