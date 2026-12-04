import type { NextConfig } from "next";

const devOrigins = (process.env.NEXT_DEV_ALLOWED_ORIGINS ?? "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

const nextConfig: NextConfig = {
  output: "standalone",
  serverExternalPackages: ["unpdf"],
  // The cloud preview is served from a different origin than the dev server.
  // Without this, Next blocks HMR and the app never hydrates.
  allowedDevOrigins: ["*.freebuff.site", ...devOrigins],
};

export default nextConfig;
