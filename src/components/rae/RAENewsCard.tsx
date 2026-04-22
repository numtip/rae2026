"use client";

import { ChevronRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface RAENewsCardProps {
  title: string;
  date: string;
  category: string;
  readMoreText: string;
}

export function RAENewsCard({ title, date, category, readMoreText }: RAENewsCardProps) {
  return (
    <Card className="bg-background border border-border/50 overflow-hidden group hover:shadow-md transition-shadow">
      <div className="p-5">
        <div className="flex items-center justify-between mb-3">
          <Badge variant="secondary" className="text-xs">{category}</Badge>
          <span className="text-xs text-muted-foreground">{date}</span>
        </div>
        <h3 className="font-medium text-sm leading-snug group-hover:text-primary transition-colors line-clamp-2">
          {title}
        </h3>
      </div>
      <div className="px-5 py-4 border-t bg-primary/5 flex justify-between items-center">
        <span className="text-xs text-muted-foreground">{readMoreText}</span>
        <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
      </div>
    </Card>
  );
}