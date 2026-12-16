import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // The site moved from harsh-shahu.vercel.app to its own domain. Permanent (308) redirects tell Google to
  // move the old address's ranking to the new one. The Search Console verification file is left alone,
  // so the old property stays verified (Google's Change of Address tool needs both properties verified).
  async redirects() {
    const oldHost = [{ type: "host" as const, value: "harsh-shahu.vercel.app" }]
    return [
      { source: "/", has: oldHost, destination: "https://harshshahu.online/", permanent: true },
      {
        source: "/:path((?!google5ac45784adfc1323\\.html$).+)",
        has: oldHost,
        destination: "https://harshshahu.online/:path",
        permanent: true,
      },
    ]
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
