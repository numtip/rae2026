"use client";

import { Users, Bell, Settings, Calendar, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

interface RAEContactSectionProps {
  lang: 'th' | 'en';
  content: {
    sectionLabel: string;
    title: string;
    unit: string;
    position: string;
    phone: string;
    email: string;
    hours: string;
    relatedLinks: string;
  };
  links: {
    mjuWebsite: string;
    curriculum: string;
    thesis: string;
    journal: string;
  };
}

export function RAEContactSection({ lang, content, links }: RAEContactSectionProps) {
  return (
    <section id="contact" className="py-16 lg:py-24 bg-soft">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left - Contact Info */}
          <div>
            <p className="text-sm font-medium text-primary/70 mb-2 tracking-wider uppercase">
              {content.sectionLabel}
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-6">
              {content.title}
            </h2>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Users className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-sm">{content.unit}</p>
                  <p className="text-sm text-muted-foreground">{content.position}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Bell className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-sm">{lang === 'th' ? 'โทรศัพท์' : 'Phone'}</p>
                  <p className="text-sm text-muted-foreground">{content.phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Settings className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-sm">E-mail</p>
                  <p className="text-sm text-muted-foreground">{content.email}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Calendar className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-sm">{lang === 'th' ? 'เวลาทำการ' : 'Working Hours'}</p>
                  <p className="text-sm text-muted-foreground">{content.hours}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Related Links */}
          <div className="bg-primary rounded-2xl p-6 lg:p-8 text-white">
            <h3 className="font-semibold text-lg mb-6">
              {content.relatedLinks}
            </h3>
            <div className="space-y-3">
              <a href="#" className="flex items-center justify-between p-3 rounded-lg bg-white/10 hover:bg-white/20 transition-colors">
                <span className="text-sm">{links.mjuWebsite}</span>
                <ExternalLink className="h-4 w-4 text-white/60" />
              </a>
              <a href="#" className="flex items-center justify-between p-3 rounded-lg bg-white/10 hover:bg-white/20 transition-colors">
                <span className="text-sm">{links.curriculum}</span>
                <ExternalLink className="h-4 w-4 text-white/60" />
              </a>
              <a href="#" className="flex items-center justify-between p-3 rounded-lg bg-white/10 hover:bg-white/20 transition-colors">
                <span className="text-sm">{links.thesis}</span>
                <ExternalLink className="h-4 w-4 text-white/60" />
              </a>
              <a href="#" className="flex items-center justify-between p-3 rounded-lg bg-white/10 hover:bg-white/20 transition-colors">
                <span className="text-sm">{links.journal}</span>
                <ExternalLink className="h-4 w-4 text-white/60" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}