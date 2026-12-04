/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverActions: {
      bodySizeLimit: "25mb"
    }
  },
  images: {
    localPatterns: [
      { pathname: "/heroStar.webp", search: "" },
      { pathname: "/aboutMe/*.webp", search: "" },
      { pathname: "/media/**" }
    ],
    minimumCacheTTL: 86400
  }
};

export default nextConfig;
