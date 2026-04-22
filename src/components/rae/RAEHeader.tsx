"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { RAELanguageSwitcher } from "./RAELanguageSwitcher";
import { RAELogo } from "./RAELogo";

interface RAEHeaderProps {
  lang: 'th' | 'en';
  content: {
    nav: Record<string, string>;
    subtitle: string;
    login: string;
  };
}

export function RAEHeader({ lang, content }: RAEHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <RAELogo size="md" subtitle={content.subtitle} />

          {/* Navigation - Desktop */}
          <nav className="hidden lg:flex items-center gap-1">
            {Object.entries(content.nav).map(([key, label]) => (
              <a
                key={key}
                href={`#${key}`}
                className="px-3 py-2 text-sm font-medium text-foreground/80 hover:text-primary hover:bg-secondary/50 rounded-md transition-colors"
              >
                {label}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <RAELanguageSwitcher lang={lang} setLang={() => {}} />
            <Button size="sm" className="bg-primary hover:bg-primary/90">
              {content.login}
            </Button>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              <span className="sr-only">Toggle menu</span>
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {mobileOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-border py-4">
            <nav className="flex flex-col space-y-1">
              {Object.entries(content.nav).map(([key, label]) => (
                <a
                  key={key}
                  href={`#${key}`}
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2 text-sm font-medium text-foreground/80 hover:text-primary hover:bg-secondary/50 rounded-md transition-colors"
                >
                  {label}
                </a>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}