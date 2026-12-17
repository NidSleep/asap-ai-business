import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Both public pages remain prerendered. The consent-gated relay requires
  // one server route; a static export cannot process POSTs.
  images: { unoptimized: true },
  turbopack: {
    rules: {
      // Running the global Tailwind loader on .module.css discards the class map.
      "globals.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
