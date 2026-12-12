const siteUrl = "https://lnsnostylist.ru";

export default function robots() {
  return {
    rules: [
      {
        userAgent: ["*", "GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-User", "PerplexityBot", "Google-Extended", "CCBot", "Bytespider"],
        allow: "/",
        disallow: ["/admin/", "/api/"]
      }
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl
  };
}
