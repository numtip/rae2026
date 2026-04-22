"use client";

import { CheckCircle, Award, Lightbulb, Globe, BookOpen } from "lucide-react";

interface RAEAboutSectionProps {
  lang: 'th' | 'en';
  content: {
    sectionLabel: string;
    title: string;
    description: string;
    purpose: string;
    purposes: string[];
  };
}

const features = [
  { icon: Award, label: "Top 100", sublabel: "ASEAN Research" },
  { icon: Lightbulb, label: "Innovation", sublabel: "Hub Center" },
  { icon: Globe, label: "International", sublabel: "Collaboration" },
  { icon: BookOpen, label: "Open Access", sublabel: "Knowledge" },
];

export function RAEAboutSection({ lang, content }: RAEAboutSectionProps) {
  return (
    <section id="about" className="py-16 lg:py-24 bg-tinted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div>
            <p className="text-sm font-medium text-primary/70 mb-2 tracking-wider uppercase">
              {content.sectionLabel}
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-6">
              {content.title}
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              {content.description}
            </p>
            
            <h3 className="font-semibold text-lg mb-4">{content.purpose}</h3>
            <ul className="space-y-3">
              {content.purposes.map((purpose, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-foreground/80">{purpose}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right - Feature Cards */}
          <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-sm border border-border/50">
            <div className="grid grid-cols-2 gap-4">
              {features.map((feature, i) => (
                <div key={i} className="text-center p-4 bg-primary/5 rounded-xl hover:bg-primary/10 transition-colors">
                  <feature.icon className="h-8 w-8 text-primary mx-auto mb-2" />
                  <p className="font-semibold">{feature.label}</p>
                  <p className="text-xs text-muted-foreground">{feature.sublabel}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}