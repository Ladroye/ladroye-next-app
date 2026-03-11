/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "img.netty.immo" },
    ],
  },
};

module.exports = nextConfig;
