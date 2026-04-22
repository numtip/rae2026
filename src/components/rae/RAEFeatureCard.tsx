"use client";

import { LucideIcon } from "lucide-react";

interface RAEFeatureCardProps {
  icon: LucideIcon;
  label: string;
  sublabel: string;
}

export function RAEFeatureCard({ icon: Icon, label, sublabel }: RAEFeatureCardProps) {
  return (
    <div className="text-center p-4 bg-primary/5 rounded-xl hover:bg-primary/10 transition-colors">
      <Icon className="h-8 w-8 text-primary mx-auto mb-2" />
      <p className="font-semibold">{label}</p>
      <p className="text-xs text-muted-foreground">{sublabel}</p>
    </div>
  );
}