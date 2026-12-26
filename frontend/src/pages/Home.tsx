import HeroSection from "@components/home/HeroSection";
import InstallSection from "@components/home/InstallSection";
import FeatureSection from "@components/home/FeatureSection";
import StatsSection from "@components/home/StatsSection";
import InteractiveSection from "@components/home/InteractiveSection";
import StdLibPreviewSection from "@components/home/StdLibPreviewSection";
import CallToActionSection from "@components/home/CallToActionSection";
import PlaygroundPreview from "@components/home/PlaygroundPreview";
import { PAGE_METADATA, getCanonicalUrl } from "@data/metadata";


export default function Home() {
    const metadata = PAGE_METADATA.home;

  return (
    <>
      <title>{metadata.title}</title>

      <meta name="description" content={metadata.description} />

      <link rel="canonical" href={getCanonicalUrl(metadata.path)} />

      <meta property="og:title" content={metadata.title} />
      <meta property="og:description" content={metadata.description} />
      <meta property="og:url" content={getCanonicalUrl(metadata.path)} />
      <meta property="og:type" content="website" />

      <div className="min-h-screen">
        <HeroSection />
        <InstallSection />
        <StatsSection />
        <FeatureSection />
        <InteractiveSection />
        <StdLibPreviewSection />
        <PlaygroundPreview />
        <CallToActionSection />
      </div>
    </>
  );
}
