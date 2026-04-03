/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ["@cu-lf/shared"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**"
      }
    ]
  }
};

export default nextConfig;
