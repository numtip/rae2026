import { useState, useEffect } from "react";
import { Search, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/context/LanguageContext";
import { languages } from "@/content/translations";

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { lang, setLang } = useLanguage();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { key: "home", href: "/" },
    { key: "about", href: "#about" },
    { key: "services", href: "#services" },
    { key: "research", href: "#research" },
    { key: "news", href: "#news" },
    { key: "contact", href: "#contact" },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-white/95 backdrop-blur-sm shadow-sm border-b border-border/50"
          : "bg-white"
      )}
    >
      <div className="container-width">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2.5 lg:gap-3 group">
            <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-lg bg-primary flex items-center justify-center transition-transform group-hover:scale-105">
              <span className="text-white font-bold text-lg lg:text-xl" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                M
              </span>
            </div>
            <div className="hidden sm:block">
              <span className="block font-semibold text-base lg:text-lg tracking-tight" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                {lang === 'th' ? 'มหาวิทยาลัยแม่โจ้' : 'Maejo University'}
              </span>
              <span className="block text-xs text-muted-foreground tracking-wider">
                MAEJO UNIVERSITY
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-0.5">
            {navItems.map((item) => (
              <a
                key={item.key}
                href={item.href}
                className="px-4 py-2 text-sm font-medium text-foreground/80 hover:text-primary transition-colors rounded-md hover:bg-secondary/50"
              >
                {useLanguage().t.nav[item.key as keyof typeof useLanguage().t.nav]}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* Language Switch */}
            <div className="flex items-center border border-border rounded-md overflow-hidden">
              {languages.map((l) => (
                <button
                  key={l.code}
                  onClick={() => setLang(l.code)}
                  className={cn(
                    "px-2.5 py-1.5 text-xs font-medium transition-colors",
                    lang === l.code
                      ? "bg-primary text-white"
                      : "bg-white text-muted-foreground hover:bg-secondary"
                  )}
                >
                  {l.label}
                </button>
              ))}
            </div>

            <Button variant="ghost" size="icon" className="hidden lg:flex">
              <Search className="h-5 w-5" />
            </Button>
            
            <Button size="sm" className="hidden md:inline-flex bg-primary hover:bg-primary/90 text-xs lg:text-sm">
              {useLanguage().t.actions.login}
            </Button>
            
            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-border/50 bg-white">
            <nav className="py-4 space-y-1">
              {navItems.map((item) => (
                <a
                  key={item.key}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-4 py-3 text-sm font-medium hover:bg-secondary rounded-lg mx-2"
                >
                  {useLanguage().t.nav[item.key as keyof typeof useLanguage().t.nav]}
                </a>
              ))}
              <div className="px-4 pt-4 border-t border-border/50">
                <Button className="w-full bg-primary">{useLanguage().t.actions.login}</Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};