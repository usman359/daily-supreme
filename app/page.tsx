import { AdStrip } from "@/components/portal/ad-strip";
import { CategoryNav } from "@/components/portal/category-nav";
import { HeroSection } from "@/components/portal/hero-section";
import { LogoBlock } from "@/components/portal/logo-block";
import { OpinionsAndFeed } from "@/components/portal/opinions-and-feed";
import { PakistanSportsBlock } from "@/components/portal/pakistan-sports-block";
import { SectionBusinessBlog } from "@/components/portal/section-business-blog";
import { SectionDenseGrids } from "@/components/portal/section-dense-grids";
import { SectionFourUp } from "@/components/portal/section-four-up";
import { SectionThreeColumns } from "@/components/portal/section-three-columns";
import { SectionTwoFeatures } from "@/components/portal/section-two-features";
import { SiteFooter } from "@/components/portal/site-footer";
import { UtilityHeader } from "@/components/portal/utility-header";
import { VideoStrip } from "@/components/portal/video-strip";

export default function Home() {
  return (
    <>
      <UtilityHeader />
      <LogoBlock />
      <CategoryNav />
      <main className="flex-1">
        <HeroSection />
        <AdStrip />
        <PakistanSportsBlock />
        <SectionFourUp />
        <SectionTwoFeatures />
        <SectionThreeColumns />
        <OpinionsAndFeed />
        <VideoStrip />
        <SectionDenseGrids />
        <SectionBusinessBlog />
      </main>
      <SiteFooter />
    </>
  );
}
