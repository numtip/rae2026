"use client";

import { cn } from "@/lib/utils";

interface RAEStatCardProps {
  value: string | number;
  label: string;
  highlight?: boolean;
  className?: string;
}

export function RAEStatCard({ value, label, highlight = false, className }: RAEStatCardProps) {
  return (
    <div 
      className={cn(
        "bg-white/10 backdrop-blur-sm border border-white/10 rounded-xl p-5 text-center",
        className
      )}
    >
      <p className={cn(
        "text-3xl lg:text-4xl font-bold mb-1",
        highlight ? "text-[hsl(45_92%_55%)]" : "text-white"
      )}>
        {value}
      </p>
      <p className="text-sm text-white/60">{label}</p>
    </div>
  );
}