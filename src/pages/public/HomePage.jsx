import React from "react";
import PublicNavbar from "../../components/PublicNavbar";
import HeroSection from "../../components/HeroSection";
import FeaturesSection from "../../components/FeatureSection";
import HowItWorks from "../../components/HowItWorks";
import CTASection from "../../components/CTASection";
import Footer from "../../components/Footer";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <HowItWorks />
      <CTASection />
      <Footer />
    </>
  );
}
