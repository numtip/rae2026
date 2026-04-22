"use client";

import { ExternalLink } from "lucide-react";

interface RAELinkCardProps {
  label: string;
  href?: string;
}

export function RAELinkCard({ label, href = "#" }: RAELinkCardProps) {
  return (
    <a 
      href={href} 
      className="flex items-center justify-between p-3 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
    >
      <span className="text-sm">{label}</span>
      <ExternalLink className="h-4 w-4 text-white/60" />
    </a>
  );
}