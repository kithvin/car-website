import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import ContactHero from "@/components/contact/ContactHero";
import ContactInfo from "@/components/contact/ContactInfo";
import ContactForm from "@/components/contact/ContactForm";
import ContactCTA from "@/components/contact/ContactCTA";

export default function ContactPage() {
  return (
    <>
      <Navbar />

      <ContactHero />
      <ContactInfo />
      <ContactForm />
      <ContactCTA />

      <Footer />
    </>
  );
}

