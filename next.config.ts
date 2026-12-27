import type { NextConfig } from "next";

const config: NextConfig = {
  images: { formats: ["image/avif", "image/webp"], qualities: [75, 85] },
  devIndicators: false,
};

export default config;
