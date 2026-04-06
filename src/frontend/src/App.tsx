import { Toaster } from "@/components/ui/sonner";
import AboutSection from "./components/AboutSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import HeroSection from "./components/HeroSection";
import Navbar from "./components/Navbar";
import PricingSection from "./components/PricingSection";
import ToolsSection from "./components/ToolsSection";
import WorkSection from "./components/WorkSection";

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Toaster position="top-right" />
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ToolsSection />
        <WorkSection />
        <PricingSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
