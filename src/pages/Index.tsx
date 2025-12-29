import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { GPSSection } from "@/components/GPSSection";
import { SecuritySection } from "@/components/SecuritySection";
import { AboutSection } from "@/components/AboutSection";
import { ServicesSection } from "@/components/ServicesSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { SupportChat } from "@/components/SupportChat";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <HeroSection />
        <GPSSection />
        <SecuritySection />
        <AboutSection />
        <ServicesSection />
        <ContactSection />
      </main>
      <Footer />
      <SupportChat />
    </div>
  );
};

export default Index;
