import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import Services from "@/components/Services";
import WhyUs from "@/components/WhyUs";
import Process from "@/components/Process";
import GlassStats from "@/components/GlassStats";
import Coverage from "@/components/Coverage";
import FAQ from "@/components/FAQ";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Index() {
  return (
    <div className="bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <Hero />
      <TrustBar />
      <Services />
      <WhyUs />
      <Process />
      <GlassStats />
      <Coverage />
      <FAQ />
      <ContactSection />
      <Footer />
    </div>
  );
}
