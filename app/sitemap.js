import { getPortfolioContent } from "@/lib/content";

const siteUrl = "https://lnsnostylist.ru";
export const revalidate = 300;

export default async function sitemap() {
  const { projects, designArchive, about } = await getPortfolioContent();
  const images = [
    ...projects.map(project => project.image),
    ...designArchive.map(item => item.image),
    ...about.slides.map(slide => slide.src)
  ].filter(Boolean).map(src => new URL(src, siteUrl).href.replaceAll("&", "&amp;"));

  return [{
    url: siteUrl,
    images: [...new Set(images)],
    changeFrequency: "monthly",
    priority: 1
  }];
}
