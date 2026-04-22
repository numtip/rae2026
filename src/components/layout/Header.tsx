import { useState, useEffect } from "react";
import { ChevronDown, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MobileNav } from "./MobileNav";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "หน้าหลัก", labelEn: "Home", href: "/" },
  { label: "เกี่ยวกับเรา", labelEn: "About", href: "#about" },
  { label: "บริการ", labelEn: "Services", href: "#services" },
  { label: "งานวิจัย", labelEn: "Research", href: "#research" },
  { label: "ข่าวสาร", labelEn: "News", href: "#news" },
  { label: "ติดต่อ", labelEn: "Contact", href: "#contact" },
];

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-40 transition-all duration-300",
        isScrolled
          ? "bg-background/95 backdrop-blur-md shadow-sm"
          : "bg-transparent"
      )}
    >
      <div className="container-width">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-display font-bold text-lg">
                M
              </span>
            </div>
            <div className="hidden sm:block">
              <span className="font-display font-bold text-xl tracking-tight">
                RAE Maejo
              </span>
              <span className="block text-xs text-muted-foreground">
                University
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-4 py-2 text-sm font-medium text-foreground/80 hover:text-foreground transition-colors rounded-lg hover:bg-secondary"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="hidden lg:flex">
              <Search className="h-5 w-5" />
            </Button>
            <Button className="hidden lg:inline-flex" size="sm">
              เข้าสู่ระบบ
            </Button>
            <MobileNav />
          </div>
        </div>
      </div>
    </header>
  );
};