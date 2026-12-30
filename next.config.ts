import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Transpile packages that need it
  transpilePackages: ["three", "lenis", "gsap"],

  // Image optimization
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.hirance.com",
      },
      {
        protocol: "https",
        hostname: "**.hirance.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "**.amazonaws.com",
      },
    ],
  },

  // Production optimizations
  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },

  // Strict mode for catching bugs early
  reactStrictMode: true,

  // Ensure domain verification files are always served with application/json and CORS
  async headers() {
    return [
      {
        source: "/j/:path*",
        headers: [
          { key: "Cache-Control", value: "no-store, no-cache, must-revalidate" },
        ],
      },
      {
        source: "/",
        has: [{ type: "query", key: "ref", value: ".*" }],
        headers: [
          { key: "Cache-Control", value: "no-store, no-cache, must-revalidate" },
        ],
      },
      {
        source: "/.well-known/:path*",
        headers: [
          { key: "Content-Type", value: "application/json" },
          { key: "Access-Control-Allow-Origin", value: "*" },
        ],
      },
      {
        source: "/apple-app-site-association",
        headers: [
          { key: "Content-Type", value: "application/json" },
          { key: "Access-Control-Allow-Origin", value: "*" },
        ],
      },
    ];
  },

  async rewrites() {
    return {
      beforeFiles: [
        {
          source: "/",
          has: [{ type: "query", key: "ref", value: "(?<code>.*)" }],
          destination: "/j/:code",
        },
      ],
    };
  },

  async redirects() {
    return [
      {
        source:
          "/((?!api|_next|favicon|favicons|icons|images|models|pics|videos|about|ats-checker|blog|companies|company|contact|cookies|delete-account|download-app|employers|feedback|fonts|fraud-alert|free-job-alerts|gallery|grievances|how-it-works|job-search|jobs|mobile-privacy-policy|privacy|qr-marketing|request-demo|resume-builder|terms|trust-and-safety|vulnerability-disclosure|apple-app-site-association|robots|sitemap|manifest|og|hiranceiconlogo|\\.well-known).+)",
        destination: "/",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
