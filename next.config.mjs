/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  // Keep the portfolio metadata in the initial document head for every crawler.
  htmlLimitedBots: /.*/,
  async headers() {
    const policy = [
      "default-src 'self'",
      "base-uri 'self'",
      "object-src 'none'",
      "frame-ancestors 'self'",
      "form-action 'self'",
      `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""}`,
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob: https:",
      "media-src 'self' blob: https:",
      "connect-src 'self' https://*.supabase.co " + (process.env.NEXT_PUBLIC_SUPABASE_URL || "")
    ].join("; ");
    return [{
      source: "/:path*",
      headers: [
        { key: "Content-Security-Policy", value: policy.trim() },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "SAMEORIGIN" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" }
      ]
    }];
  },
  experimental: {
    serverActions: {
      bodySizeLimit: "25mb"
    }
  },
  images: {
    formats: ["image/avif", "image/webp"],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 320, 384, 480, 560],
    localPatterns: [
      { pathname: "/heroStar.webp", search: "" },
      { pathname: "/aboutMe/*.webp", search: "" },
      { pathname: "/media/**" }
    ],
    minimumCacheTTL: 86400
  }
};

export default nextConfig;
