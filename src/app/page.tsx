import { HomeJsonLd } from "@/components/seo/JsonLd";
import { Header } from "@/components/sections/Header";
import { HeroSection } from "@/components/sections/HeroSection";
import { IntroAndDeliverySection } from "@/components/sections/IntroAndDeliverySection";
import { CatalogSection } from "@/components/sections/CatalogSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { QualityStandardsSection } from "@/components/sections/QualityStandardsSection";
import { ChennaiVapeGuideSection } from "@/components/sections/ChennaiVapeGuideSection";
import { WhyChooseUsAndFaqSection } from "@/components/sections/WhyChooseUsAndFaqSection";
import { ChennaiCoverageSection } from "@/components/sections/ChennaiCoverageSection";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/sections/Footer";

export default function HomePage() {
  return (
    <>
      <HomeJsonLd />
      <Header />
      <main className="flex-1 bg-white">
        <HeroSection />
        <IntroAndDeliverySection />
        <CatalogSection />
        <AboutSection />
        <QualityStandardsSection />
        <ChennaiVapeGuideSection />
        <WhyChooseUsAndFaqSection />
        <ChennaiCoverageSection />
        <ReviewsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
