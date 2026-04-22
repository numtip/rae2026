import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/LanguageContext";

export const HeroSection = () => {
  const { t, lang } = useLanguage();

  return (
    <section className="relative min-h-[85vh] flex items-center overflow-hidden bg-gradient-to-br from-white via-secondary/30 to-secondary/50 pt-20">
      {/* Background Pattern */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] opacity-[0.03]">
          <svg viewBox="0 0 400 400" className="w-full h-full">
            <circle cx="200" cy="200" r="180" fill="none" stroke="currentColor" strokeWidth="1"/>
            <circle cx="200" cy="200" r="140" fill="none" stroke="currentColor" strokeWidth="1"/>
            <circle cx="200" cy="200" r="100" fill="none" stroke="currentColor" strokeWidth="1"/>
          </svg>
        </div>
      </div>

      {/* Top Accent */}
      <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-primary via-accent to-primary" />

      <div className="container-width relative z-10 py-12 lg:py-20">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Content */}
          <div className="lg:col-span-7 max-w-xl">
            {/* Label */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-px bg-primary" />
              <span className="text-sm font-medium tracking-widest uppercase text-primary/70">
                {t.hero.label}
              </span>
            </div>

            {/* Headline - Bilingual Safe */}
            <h1 className="heading-display text-3xl sm:text-4xl lg:text-5xl xl:text-6xl mb-6">
              {lang === 'th' ? (
                <>
                  {t.hero.titleLine1}<br />
                  <span className="text-primary">{t.hero.titleHighlight}</span>
                </>
              ) : (
                <>
                  <span className="text-primary">{t.hero.titleLine1}</span><br />
                  {t.hero.titleHighlight}
                </>
              )}
            </h1>

            {/* Subheadline */}
            <p className="text-base sm:text-lg text-muted-foreground mb-8 leading-relaxed max-w-lg">
              {t.hero.subtitle}
            </p>

            {/* CTAs - Bilingual Safe */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-sm sm:text-base">
                {t.actions.explorePrograms}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="text-sm sm:text-base border-primary text-primary hover:bg-primary hover:text-white"
              >
                {t.actions.applyNow}
              </Button>
            </div>
          </div>

          {/* Stats Cards - Grid */}
          <div className="lg:col-span-5">
            <div className="grid grid-cols-2 gap-3 lg:gap-4">
              <div className="card-surface p-4 lg:p-5 text-center">
                <p className="text-2xl lg:text-3xl font-bold text-primary mb-0.5">80+</p>
                <p className="text-xs sm:text-sm text-muted-foreground">{t.stats.years}</p>
              </div>
              <div className="card-surface p-4 lg:p-5 text-center">
                <p className="text-2xl lg:text-3xl font-bold text-primary mb-0.5">15K+</p>
                <p className="text-xs sm:text-sm text-muted-foreground">{t.stats.students}</p>
              </div>
              <div className="card-surface p-4 lg:p-5 text-center">
                <p className="text-2xl lg:text-3xl font-bold text-primary mb-0.5">86</p>
                <p className="text-xs sm:text-sm text-muted-foreground">{t.stats.programs}</p>
              </div>
              <div className="card-surface p-4 lg:p-5 text-center">
                <p className="text-2xl lg:text-3xl font-bold text-primary mb-0.5">500+</p>
                <p className="text-xs sm:text-sm text-muted-foreground">{t.stats.projects}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};