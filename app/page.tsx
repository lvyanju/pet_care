import {
  ContactSection,
  Footer,
  GallerySection,
  Header,
  HeroSection,
  PricingSection,
  ReviewsSection,
  ServicesSection,
  StorySection
} from "@/components/sections";

export default function HomePage() {
  return (
    <div className="page-shell">
      <Header />
      <main>
        <HeroSection />
        <ServicesSection />
        <PricingSection />
        <StorySection />
        <GallerySection />
        <ReviewsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
