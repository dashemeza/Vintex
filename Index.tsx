import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroSection from "@/components/home/HeroSection";
import StatsSection from "@/components/home/StatsSection";
import CareersTeaser from "@/components/home/CareersTeaser";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import LeadershipQuote from "@/components/home/LeadershipQuote";
import InsightsSection from "@/components/home/InsightsSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <StatsSection />
      <CareersTeaser />
      <TestimonialsSection />
      <LeadershipQuote />
      <InsightsSection />
      <Footer />
    </div>
  );
};

export default Index;
