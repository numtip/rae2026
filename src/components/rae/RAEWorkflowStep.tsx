"use client";

import { cn } from "@/lib/utils";

interface RAEWorkflowStepProps {
  num: string;
  title: string;
  description: string;
  isLast?: boolean;
}

export function RAEWorkflowStep({ num, title, description, isLast = false }: RAEWorkflowStepProps) {
  return (
    <div className="relative">
      <div className="bg-white rounded-xl border border-border/50 p-5 text-center h-full">
        <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center mx-auto mb-4 font-bold text-lg">
          {num}
        </div>
        <h3 className="font-semibold text-sm mb-2">{title}</h3>
        <p className="text-xs text-muted-foreground">{description}</p>
      </div>
      {/* Connector Line */}
      {!isLast && (
        <div className="hidden lg:block absolute top-1/2 -right-2 w-4 h-0.5 bg-border" />
      )}
    </div>
  );
}