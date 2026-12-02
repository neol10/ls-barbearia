import Header from "@/components/Header";
import CinematicHero from "@/components/CinematicHero";
import ExperienceSection from "@/components/ExperienceSection";
import ServicesSection from "@/components/ServicesSection";
import GallerySection from "@/components/GallerySection";
import BookingSection from "@/components/BookingSection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-dvh bg-[#080808] text-[#F3EEE5]">
      <Header />
      <main>
        <CinematicHero />
        <ExperienceSection />
        <ServicesSection />
        <GallerySection />
        <BookingSection />
      </main>
      <Footer />
    </div>
  );
}
