import { Suspense } from "react";
import { connection } from "next/server";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import WorkList from "@/components/WorkList";
import WhyMe from "@/components/WhyMe";
import DesignCarousel from "@/components/DesignCarousel";
import SocialLinks from "@/components/SocialLinks";
import Footer from "@/components/Footer";
import SelectionRandomizer from "@/components/SelectionRandomizer";
import { getPortfolioContent } from "@/lib/content";

async function PortfolioSections() {
  const content = await getPortfolioContent();

  return (
    <>
      <About content={content.about} />
      <WorkList projects={content.projects} />
      <WhyMe />
      <DesignCarousel items={content.designArchive} />
      <SocialLinks links={content.socialLinks} />
    </>
  );
}

export default async function Home() {
  await connection();

  return (
    <>
      <SelectionRandomizer />
      <Header />
      <main>
        <Hero />
        <Suspense>
          <PortfolioSections />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
