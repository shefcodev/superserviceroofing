import Hero from "@/components/home/Hero";
import TrustBadges from "@/components/home/TrustBadges";
import ServicesPreview from "@/components/home/ServicesPreview";
import Process from "@/components/home/Process";
import AboutPreview from "@/components/home/AboutPreview";
import Testimonials from "@/components/home/Testimonials";
import CTABanner from "@/components/home/CTABanner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBadges />
      <ServicesPreview />
      <Process />
      <AboutPreview />
      <Testimonials />
      <CTABanner />
    </>
  );
}
