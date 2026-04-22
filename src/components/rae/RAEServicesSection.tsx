"use client";

import { FileText, ChartBar, Users2, Search, ClipboardList, Database } from "lucide-react";
import { Button } from "@/components/ui/button";

interface RAEServicesSectionProps {
  lang: 'th' | 'en';
  content: {
    sectionLabel: string;
    title: string;
    items: Array<{ title: string; desc: string }>;
  };
}

const serviceIcons = [FileText, ChartBar, Users2, Search, ClipboardList, Database];

export function RAEServicesSection({ lang, content }: RAEServicesSectionProps) {
  return (
    <section id="services" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="text-center mb-10">
          <p className="text-sm font-medium text-primary/70 mb-2 tracking-wider uppercase">
            {content.sectionLabel}
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground">
            {content.title}
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {content.items.map((service, i) => {
            const IconComponent = serviceIcons[i];
            return (
              <div
                key={i}
                className="bg-background rounded-xl border border-border/50 p-5 text-center hover:border-primary/30 hover:shadow-md transition-all group"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary transition-all">
                  <IconComponent className="h-6 w-6 text-primary group-hover:text-white" />
                </div>
                <h3 className="font-semibold text-sm mb-2">{service.title}</h3>
                <p className="text-xs text-muted-foreground">{service.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}