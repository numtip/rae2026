"use client";

import { LanguageProvider } from "@/context/LanguageContext";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { 
  HeroSection, 
  QuickServicesSection, 
  NewsSection, 
  MissionSection, 
  ResearchShowcaseSection, 
  KPISection, 
  EventsSection 
} from "@/components/sections";

function HomePageContent() {
  return (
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
  );
}

export default function HomePage() {
  return (
    <LanguageProvider>
      <HomePageContent />
    </LanguageProvider>
  );
}