/** @type {import('next').NextConfig} */
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
})

const nextConfig = {
  reactStrictMode: true, // Enable React Strict Mode
  // Next.js 16: Turbopack is enabled by default. Since this project also customizes webpack,
  // provide an explicit Turbopack config to avoid build errors about mixed configurations.
  turbopack: {},

  // Next.js Image Optimization — allow external image sources
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
      {
        protocol: "https",
        hostname: "**.cloudinary.com",
      },
      {
        protocol: "https",
        hostname: "ghulammujtaba.com",
      },
      {
        protocol: "https",
        hostname: "www.ghulammujtaba.com",
      },
      {
        protocol: "https",
        hostname: "img.freepik.com",
      },
      {
        protocol: "https",
        hostname: "www.freepik.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "cdn.jsdelivr.net",
      },
      {
        protocol: "https",
        hostname: "raw.githubusercontent.com",
      },
      {
        protocol: "https",
        hostname: "github.com",
      },
    ],
    // Serve modern formats, fallback to original
    formats: ["image/avif", "image/webp"],
    // Cache optimized images for 30 days
    minimumCacheTTL: 2592000,
    // Allow SVG with content disposition
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },

  async rewrites() {
    // Internal rewrites — these do NOT cause HTTP redirects.
    // They map public-facing URLs to actual page files under /portfolio/.
    return [
      // Homepage: / → /portfolio/index
      { source: "/", destination: "/portfolio" },
      // Resume: /resume → /portfolio/resume
      { source: "/resume", destination: "/portfolio/resume" },
    ];
  },

  // Removed custom www to non-www redirect. Vercel will handle this automatically.

  async redirects() {
    return [
      // Consolidate /portfolio to / — prevents duplicate content
      // These are external 301 redirects that Google will follow.
      {
        source: "/portfolio",
        destination: "/",
        permanent: true,
      },
      {
        source: "/portfolio/resume",
        destination: "/resume",
        permanent: true,
      },
      {
        source: "/portfolio/search",
        destination: "/search",
        permanent: true,
      },
      {
        source: "/blog",
        destination: "/insights",
        permanent: true,
      },
      {
        source: "/blog/:slug*",
        destination: "/insights/:slug*",
        permanent: true,
      },
      {
        source: "/articles",
        destination: "/insights",
        permanent: true,
      },
      {
        source: "/articles/:slug*",
        destination: "/insights/:slug*",
        permanent: true,
      },
      // Redirect old static sitemap URL to the canonical sitemap
      {
        source: "/sitemap-0.xml",
        destination: "/sitemap.xml",
        permanent: true,
      },
      // Redirect legacy supervision URL to about to resolve 404 in Search Console
      {
        source: "/supervision",
        destination: "/about",
        permanent: true,
      },
    ];
  },

  webpack: (config, { buildId, dev, isServer, defaultLoaders, webpack }) => {
    // Example: Add any additional webpack plugins or loaders
    // config.plugins.push(new webpack.IgnorePlugin(/\/__tests__\//));

    return config;
  },
  async headers() {
    return [
      // Cache public pages (exclude admin and API) + expose AI/MCP discovery headers
      {
        source: "/((?!admin|api).*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, s-maxage=3600, stale-while-revalidate=86400",
          },
          {
            key: "Link",
            value: '</llms.txt>; rel="llms", </.well-known/mcp.json>; rel="mcp"',
          },
        ],
      },
      // Machine-readable MCP discovery manifest
      {
        source: "/.well-known/mcp.json",
        headers: [
          { key: "Content-Type", value: "application/json; charset=utf-8" },
          { key: "Access-Control-Allow-Origin", value: "*" },
          { key: "Cache-Control", value: "public, max-age=3600, stale-while-revalidate=86400" },
        ],
      },
      // LLM context files with CORS for browser/agent tooling
      {
        source: "/llms.txt",
        headers: [
          { key: "Content-Type", value: "text/plain; charset=utf-8" },
          { key: "Access-Control-Allow-Origin", value: "*" },
          { key: "Cache-Control", value: "public, max-age=3600, stale-while-revalidate=86400" },
        ],
      },
      {
        source: "/llms-full.txt",
        headers: [
          { key: "Content-Type", value: "text/plain; charset=utf-8" },
          { key: "Access-Control-Allow-Origin", value: "*" },
          { key: "Cache-Control", value: "public, max-age=3600, stale-while-revalidate=86400" },
        ],
      },
      // Prevent indexing of internal search results pages
      {
        source: "/search",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, follow" },
        ],
      },
      // Prevent search engines from indexing API routes
      {
        source: "/api/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
      // Prevent indexing of RSS feed as an HTML page
      {
        source: "/feed.xml",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
      // Long-lived cache for static image/font/icon assets served from /public
      {
        source: "/:path*\\.(png|jpg|jpeg|webp|avif|svg|ico|woff|woff2|ttf)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=2592000, stale-while-revalidate=86400",
          },
        ],
      },
      {
        source: "/admin/:path*",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow, noarchive",
          },
          {
            key: "Cache-Control",
            value: "no-store",
          },
        ],
      },
      {
        source: "/(.*)",
        headers: [
          // Content Security Policy (CSP)
          {
            key: "Content-Security-Policy",
            value:
              "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; style-src-elem 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' data: https://fonts.gstatic.com; img-src 'self' data: blob: https: http:; connect-src 'self' https://www.google-analytics.com https://res.cloudinary.com https://*.cloudinary.com; frame-ancestors 'none'; object-src 'none'; base-uri 'self';",
          },
          // Report-Only CSP to capture violations without breaking pages
          {
            key: "Content-Security-Policy-Report-Only",
            value:
              "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; style-src-elem 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' data: https://fonts.gstatic.com; img-src 'self' data: blob: https: http:; connect-src 'self' https://www.google-analytics.com https://res.cloudinary.com https://*.cloudinary.com; frame-ancestors 'none'; object-src 'none'; base-uri 'self'; report-uri /api/csp-report; report-to csp-endpoint;",
          },
          // Reporting API endpoint mapping
          {
            key: "Reporting-Endpoints",
            value: "csp-endpoint=\"/api/csp-report\"",
          },
          // HTTP Strict Transport Security (HSTS)
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          // Cross-Origin-Opener-Policy (COOP)
          {
            key: "Cross-Origin-Opener-Policy",
            value: "same-origin",
          },
          // X-Frame-Options (XFO)
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
        ],
      },
    ];
  },
};

module.exports = withBundleAnalyzer(nextConfig);
