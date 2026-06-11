import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import HomePage from "@/app/home/page"; // Renamed import

import Services from "@/components/home/Services";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import HowItWorks from "@/components/home/HowItWorks";
import Stats from "@/components/home/Stats";
import Testimonials from "@/components/home/Testimonials";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      
      <Services />
      <WhyChooseUs />
      <HowItWorks />
      <Stats />
      <Testimonials />
    
      <Footer />
    </>
  );
}