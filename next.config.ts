import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
    // Two root layouts (app/(en), app/(si)): unmatched URLs use app/global-not-found.tsx
    globalNotFound: true,
  },
  cacheComponents: true,
  async redirects() {
    return [
      // /solutions only listed the product and industry pages, which are hidden for
      // now (lib/features.ts). Keep the old URL working by sending it to the same
      // content on the home page. Temporary, so it can return with those pages.
      { source: "/solutions", destination: "/#what-we-fix", permanent: false },
    ];
  },
  partialPrefetching: true,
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
