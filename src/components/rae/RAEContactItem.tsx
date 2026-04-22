"use client";

import { LucideIcon } from "lucide-react";

interface RAEContactItemProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export function RAEContactItem({ icon: Icon, title, description }: RAEContactItemProps) {
  return (
    <div className="flex items-start gap-4">
      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
        <Icon className="h-5 w-5 text-primary" />
      </div>
      <div>
        <p className="font-semibold text-sm">{title}</p>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
    </div>
  );
}