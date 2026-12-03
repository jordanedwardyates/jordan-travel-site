import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The Instagram desk at /internal/instagram reads the content bank off disk
  // rather than out of /public, so those files have to be traced into the
  // serverless bundle explicitly — otherwise the desk is empty in production
  // while working perfectly in dev.
  outputFileTracingIncludes: {
    "/internal/instagram": ["./content/instagram/**/*.{json,md}"],
    "/internal/instagram/[type]/[slug]": ["./content/instagram/**/*.{json,md}"],
    "/internal/instagram/asset/[...path]": ["./content/instagram/**/*.jpg"],
  },

  // Shareable short links for social bios, signatures, and QR codes.
  async redirects() {
    return [
      // One canonical host. Vercel serves bonvtravelcompany.com and
      // www.bonvtravelcompany.com as two live copies of the site (no redirect
      // between them), while every canonical tag, sitemap URL and JSON-LD id
      // names www. Folding the bare domain into www with a permanent redirect
      // keeps links and ranking signals on one address. /api is excluded so a
      // webhook or cron pointed at the bare domain isn't turned into a
      // redirect that senders may not follow.
      {
        source: "/:path((?!api(?:/|$)).*)",
        has: [{ type: "host", value: "bonvtravelcompany.com" }],
        destination: "https://www.bonvtravelcompany.com/:path",
        permanent: true,
      },
      { source: "/stamped", destination: "/#dispatch", permanent: false },
      { source: "/quote", destination: "/#request-a-quote", permanent: false },
    ];
  },
};

export default nextConfig;
