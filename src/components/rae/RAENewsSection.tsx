"use client";

import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface RAENewsSectionProps {
  lang: 'th' | 'en';
  content: {
    sectionLabel: string;
    title: string;
    items: Array<{ title: string; date: string; category: string }>;
    viewAll: string;
    readMore: string;
  };
}

export function RAENewsSection({ lang, content }: RAENewsSectionProps) {
  return (
    <section id="news" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <div>
            <p className="text-sm font-medium text-primary/70 mb-2 tracking-wider uppercase">
              {content.sectionLabel}
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground">
              {content.title}
            </h2>
          </div>
          <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white self-start">
            {content.viewAll}
          </Button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {content.items.map((item, i) => (
            <Card
              key={i}
              className="bg-background border border-border/50 overflow-hidden group hover:shadow-md transition-shadow"
            >
              <div className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <Badge variant="secondary" className="text-xs">{item.category}</Badge>
                  <span className="text-xs text-muted-foreground">{item.date}</span>
                </div>
                <h3 className="font-medium text-sm leading-snug group-hover:text-primary transition-colors line-clamp-2">
                  {item.title}
                </h3>
              </div>
              <div className="px-5 py-4 border-t bg-primary/5 flex justify-between items-center">
                <span className="text-xs text-muted-foreground">{content.readMore}</span>
                <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}