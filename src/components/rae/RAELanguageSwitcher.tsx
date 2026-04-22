"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface RAELanguageSwitcherProps {
  lang: 'th' | 'en';
  setLang: (lang: 'th' | 'en') => void;
  size?: 'sm' | 'md';
}

export function RAELanguageSwitcher({ lang, setLang, size = 'sm' }: RAELanguageSwitcherProps) {
  return (
    <div className="flex items-center border border-border rounded-md overflow-hidden">
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setLang('th')}
        className={cn(
          "rounded-none",
          size === 'sm' ? "px-3" : "px-4",
          lang === 'th' 
            ? "bg-primary text-white hover:bg-primary/90" 
            : "text-muted-foreground hover:bg-secondary"
        )}
      >
        TH
      </Button>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setLang('en')}
        className={cn(
          "rounded-none",
          size === 'sm' ? "px-3" : "px-4",
          lang === 'en' 
            ? "bg-primary text-white hover:bg-primary/90" 
            : "text-muted-foreground hover:bg-secondary"
        )}
      >
        EN
      </Button>
    </div>
  );
}