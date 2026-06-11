import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import ServiceHero from "@/components/services/ServiceHero";
import ServicesGrid from "@/components/services/ServicesGrid";
import WhyChooseServices from "@/components/services/WhyChooseServices";
import ServiceProcess from "@/components/services/ServiceProcess";
import ServiceCTA from "@/components/services/ServiceCTA";

export default function ServicesPage() {
  return (
    <div className="bg-[#FFF4E6] min-h-screen">
      <Navbar />

      <ServiceHero />
      <ServicesGrid />
      <WhyChooseServices />
      <ServiceProcess />
      {/* <ServiceCTA /> */}

      <Footer />
    </div>
  );
}