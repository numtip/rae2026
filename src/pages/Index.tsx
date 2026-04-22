import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { QuickServicesSection } from "@/components/sections/QuickServicesSection";
import { NewsSection } from "@/components/sections/NewsSection";
import { MissionSection } from "@/components/sections/MissionSection";
import { ResearchShowcaseSection } from "@/components/sections/ResearchShowcaseSection";
import { KPISection } from "@/components/sections/KPISection";
import { EventsSection } from "@/components/sections/EventsSection";
import { LanguageProvider } from "@/context/LanguageContext";

const Index = () => {
  return (
    <LanguageProvider>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <HeroSection />
          <QuickServicesSection />
          <NewsSection />
          <MissionSection />
          <ResearchShowcaseSection />
          <KPISection />
          <EventsSection />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
};

export default Index;