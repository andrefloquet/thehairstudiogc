import { ContactSection } from "@/components/contact-section";
import { FounderSection } from "@/components/founder-section";
import { HeroSection } from "@/components/hero-section";
import { IntroSection } from "@/components/intro-section";
import { ResultsSection } from "@/components/results-section";
import { ReviewsSection } from "@/components/reviews-section";
import { ServicesSection } from "@/components/services-section";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { StudioSection } from "@/components/studio-section";
import { TransformationSection } from "@/components/transformation-section";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <HeroSection />
        <IntroSection />
        <ServicesSection />
        <ResultsSection />
        <TransformationSection />
        <StudioSection />
        <FounderSection />
        <ReviewsSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
