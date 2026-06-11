import AboutHero from "@/components/about/AboutHero";
import OurStory from "@/components/about/OurStory";
import MissionVision from "@/components/about/MissionVision";
import StatsSection from "@/components/about/StatsSection";
import TeamSection from "@/components/about/TeamSection";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function AboutPage() {
  return (
    <div className="bg-[#FFF4E6] min-h-screen">
      <Navbar />

      <AboutHero />
      <OurStory />
      <MissionVision />
      <StatsSection />
      <TeamSection />

      <Footer />
    </div>
  );
}