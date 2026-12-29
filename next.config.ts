import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets a phone on the same Wi-Fi use the app while it runs with `npm run dev`.
  allowedDevOrigins: ["192.168.*.*", "*.local"],
  // Hides the Next.js badge, which covers buttons at the bottom of the screen. Errors still show.
  devIndicators: false,
};

export default nextConfig;
