"use client";

import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface RAEHeroSectionProps {
  lang: 'th' | 'en';
  content: {
    tagline: string;
    hero: {
      title: string;
      titleHighlight: string;
      subtitle: string;
    };
    stats: Record<string, string>;
    actions: {
      accessSystem: string;
      userManual: string;
    };
  };
  stats: {
    projects: string;
    publications: string;
    researchers: string;
    budget: string;
  };
}

export function RAEHeroSection({ lang, content, stats }: RAEHeroSectionProps) {
  return (
    <section className="relative pt-24 pb-16 lg:pt-32 lg:pb-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[hsl(152_45%_25%)] via-[hsl(152_45%_22%)] to-[hsl(160_20%_12%)]" />
      
      {/* Pattern Overlay */}
      <div className="absolute inset-0 opacity-[0.03]">
        <svg viewBox="0 0 400 400" className="w-full h-full">
          <circle cx="200" cy="200" r="180" fill="none" stroke="white" strokeWidth="1"/>
          <circle cx="200" cy="200" r="140" fill="none" stroke="white" strokeWidth="1"/>
          <circle cx="200" cy="200" r="100" fill="none" stroke="white" strokeWidth="1"/>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Content */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-px bg-[hsl(45_92%_55%)]" />
              <span className="text-sm font-medium tracking-widest uppercase text-white/60">
                {content.tagline}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
              {content.hero.title}<br />
              <span className="text-[hsl(45_92%_55%)]">{content.hero.titleHighlight}</span>
            </h1>

            <p className="text-base sm:text-lg text-white/70 mb-8 leading-relaxed max-w-lg">
              {content.hero.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <Button 
                size="lg" 
                className="bg-[hsl(45_92%_55%)] hover:bg-[hsl(45_92%_50%)] text-foreground font-semibold"
              >
                {lang === 'th' ? 'เข้าใช้งานระบบ' : 'Access System'}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-2 border-white/30 text-white hover:bg-white hover:text-[hsl(152_45%_25%)]"
              >
                {lang === 'th' ? 'คู่มือการใช้งาน' : 'User Manual'}
              </Button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 gap-3 lg:gap-4">
            <div className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-xl p-5 text-center">
              <p className="text-3xl lg:text-4xl font-bold text-white mb-1">476</p>
              <p className="text-sm text-white/60">{stats.projects}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-xl p-5 text-center">
              <p className="text-3xl lg:text-4xl font-bold text-[hsl(45_92%_55%)] mb-1">785+</p>
              <p className="text-sm text-white/60">{stats.publications}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-xl p-5 text-center">
              <p className="text-3xl lg:text-4xl font-bold text-white mb-1">890+</p>
              <p className="text-sm text-white/60">{stats.researchers}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-xl p-5 text-center">
              <p className="text-3xl lg:text-4xl font-bold text-white mb-1">120+</p>
              <p className="text-sm text-white/60">{stats.budget}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}