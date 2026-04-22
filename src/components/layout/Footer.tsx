import { Facebook, Twitter, Youtube, Mail, Phone, MapPin } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export const Footer = () => {
  const { t, lang } = useLanguage();

  return (
    <footer className="bg-slate-900 text-white">
      {/* Top Legal Bar */}
      <div className="bg-primary py-2.5">
        <div className="container-width">
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-white/80">
            <a href="#" className="hover:text-white transition-colors">{t.footer.privacy}</a>
            <span className="text-white/30 hidden sm:inline">|</span>
            <a href="#" className="hover:text-white transition-colors">{t.footer.terms}</a>
            <span className="text-white/30 hidden sm:inline">|</span>
            <a href="#" className="hover:text-white transition-colors">{t.footer.sitemap}</a>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container-width py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-lg bg-white/10 flex items-center justify-center">
                <span className="font-bold text-lg" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>M</span>
              </div>
              <div>
                <span className="font-semibold text-base block">{t.footer.brand}</span>
                <span className="text-xs text-white/50">{t.footer.brandEn}</span>
              </div>
            </div>
            <p className="text-sm text-white/60 mb-5 leading-relaxed">
              {t.footer.description}
            </p>
            <div className="flex items-center gap-2">
              <a href="#" className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider mb-5 text-white/80">
              {t.footer.quickLinks}
            </h4>
            <ul className="space-y-3">
              {Object.entries(t.footer.links).map(([key, label]) => (
                <li key={key}>
                  <a href="#" className="text-sm text-white/60 hover:text-white transition-colors">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider mb-5 text-white/80">
              {t.footer.onlineServices}
            </h4>
            <ul className="space-y-3">
              {Object.entries(t.footer.services).map(([key, label]) => (
                <li key={key}>
                  <a href="#" className="text-sm text-white/60 hover:text-white transition-colors">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider mb-5 text-white/80">
              {t.footer.contactUs}
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0 text-accent" />
                <span className="text-sm text-white/60 leading-relaxed">
                  {t.footer.address}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 flex-shrink-0 text-accent" />
                <a href="tel:+6653006200" className="text-sm text-white/60 hover:text-white transition-colors">
                  053-006-200
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 flex-shrink-0 text-accent" />
                <a href="mailto:info@maejo.ac.th" className="text-sm text-white/60 hover:text-white transition-colors">
                  info@maejo.ac.th
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container-width py-5">
          <p className="text-xs text-white/40 text-center">
            © 2567 {t.footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
};