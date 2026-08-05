import { SiteHeader } from "@/components/landing/site-header";
import { HeroSection } from "@/components/landing/hero-section";
import { FeaturePillsSection } from "@/components/landing/feature-pills-section";
import { FeaturesSection } from "@/components/landing/features-section";
import { PortfolioShowcaseSection } from "@/components/landing/portfolio-showcase-section";
import { FrenchSpecificsSection } from "@/components/landing/french-specifics-section";
import { WhyUsSection } from "@/components/landing/why-us-section";
import { ProfilesSection } from "@/components/landing/profiles-section";
import { PricingSection } from "@/components/landing/pricing-section";
import { FinalCtaSection } from "@/components/landing/final-cta-section";
import { SiteFooter } from "@/components/landing/site-footer";
import { CookieConsent } from "@/components/ui/cookie-consent";

export default function LandingPage() {
  return (
    <div className="min-h-screen" style={{ background: "var(--ab-cream)", color: "var(--ab-ink)" }}>
      <SiteHeader />
      <HeroSection />
      <FeaturePillsSection />
      <FeaturesSection />
      <PortfolioShowcaseSection />
      <FrenchSpecificsSection />
      <WhyUsSection />
      <ProfilesSection />
      <PricingSection />
      <FinalCtaSection />
      <CookieConsent />
      <SiteFooter />
    </div>
  );
}
