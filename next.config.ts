import type { NextConfig } from "next";

const config: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "ecommerce.routemisr.com", // بدون https هنا
        port: "",
        pathname: "/**", // الأفضل تخليها عامة
      },
    ],
  },
};

export default config;