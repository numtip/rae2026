import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/LanguageContext";

export const HeroSection = () => {
  const { t, lang } = useLanguage();

  return (
    <section className="relative min-h-[85vh] flex items-center overflow-hidden pt-20">
      {/* Dark Green Background Overlay */}
      <div className="absolute inset-0 bg-[hsl(152_45%_25%)]">
        {/* Layered green gradient for depth */}
        <div className="absolute inset-0 bg-gradient-to-br from-[hsl(152_45%_20%)] via-[hsl(152_45%_25%)] to-[hsl(160_20%_12%)]" />
        
        {/* Subtle pattern overlay */}
        <div className="absolute inset-0 opacity-[0.03]">
          <svg viewBox="0 0 400 400" className="w-full h-full">
            <circle cx="200" cy="200" r="180" fill="none" stroke="white" strokeWidth="1"/>
            <circle cx="200" cy="200" r="140" fill="none" stroke="white" strokeWidth="1"/>
            <circle cx="200" cy="200" r="100" fill="none" stroke="white" strokeWidth="1"/>
          </svg>
        </div>

        {/* Accent line top */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[hsl(45_92%_55%)] via-[hsl(152_45%_40%)] to-[hsl(45_92%_55%)]" />
      </div>

      {/* Content */}
      <div className="container-width relative z-10 py-12 lg:py-20">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Content Side */}
          <div className="lg:col-span-7 max-w-xl">
            {/* Label */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-px bg-[hsl(45_92%_55%)]" />
              <span className="text-sm font-medium tracking-widest uppercase text-white/60">
                {t.hero.label}
              </span>
            </div>

            {/* Headline */}
            <h1 className="heading-display text-3xl sm:text-4xl lg:text-5xl xl:text-6xl mb-6 text-white">
              {lang === 'th' ? (
                <>
                  {t.hero.titleLine1}<br />
                  <span className="text-[hsl(45_92%_55%)]">{t.hero.titleHighlight}</span>
                </>
              ) : (
                <>
                  <span className="text-[hsl(45_92%_55%)]">{t.hero.titleLine1}</span><br />
                  {t.hero.titleHighlight}
                </>
              )}
            </h1>

            {/* Subheadline */}
            <p className="text-base sm:text-lg text-white/70 mb-8 leading-relaxed max-w-lg">
              {t.hero.subtitle}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Button size="lg" className="bg-[hsl(45_92%_55%)] hover:bg-[hsl(45_92%_50%)] text-foreground font-semibold text-sm sm:text-base">
                {t.actions.explorePrograms}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-2 border-white/30 text-white hover:bg-white hover:text-[hsl(152_45%_25%)] text-sm sm:text-base"
              >
                {t.actions.applyNow}
              </Button>
            </div>
          </div>

          {/* Stats Cards - Right Side */}
          <div className="lg:col-span-5">
            <div className="grid grid-cols-2 gap-3 lg:gap-4">
              <div className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-xl p-4 lg:p-5 text-center">
                <p className="text-2xl lg:text-3xl font-bold text-white mb-0.5">87</p>
                <p className="text-xs sm:text-sm text-white/60">{t.stats.years}</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-xl p-4 lg:p-5 text-center">
                <p className="text-2xl lg:text-3xl font-bold text-[hsl(45_92%_55%)] mb-0.5">18.5K+</p>
                <p className="text-xs sm:text-sm text-white/60">{t.stats.students}</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-xl p-4 lg:p-5 text-center">
                <p className="text-2xl lg:text-3xl font-bold text-white mb-0.5">96</p>
                <p className="text-xs sm:text-sm text-white/60">{t.stats.programs}</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-xl p-4 lg:p-5 text-center">
                <p className="text-2xl lg:text-3xl font-bold text-white mb-0.5">785+</p>
                <p className="text-xs sm:text-sm text-white/60">{t.stats.projects}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};