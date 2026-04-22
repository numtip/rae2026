import { Target, Lightbulb, Globe, Award } from "lucide-react";
import { Card } from "@/components/ui/card";
import { useLanguage } from "@/context/LanguageContext";

const icons = [Target, Lightbulb, Globe, Award];

export const MissionSection = () => {
  const { t, lang } = useLanguage();

  return (
    <section id="about" className="section-padding bg-secondary/40">
      <div className="container-width">
        {/* Header */}
        <div className="max-w-2xl mb-10 lg:mb-12">
          <p className="section-label">{t.mission.sectionLabel}</p>
          <h2 className="heading-section text-xl sm:text-2xl lg:text-3xl mb-4">
            {t.mission.title}
          </h2>
          <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
            {t.mission.intro}
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-12 lg:mb-16">
          {t.mission.items.map((item, i) => (
            <Card key={i} className="card-surface p-5 lg:p-6 group hover:shadow-md transition-shadow">
              <div className="w-11 h-11 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                {React.createElement(icons[i], { className: "h-5 w-5 text-primary group-hover:text-white" })}
              </div>
              <h3 className="font-semibold text-base mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {item.desc}
              </p>
            </Card>
          ))}
        </div>

        {/* Quote Banner */}
        <div className="bg-primary text-white rounded-xl lg:rounded-2xl p-8 lg:p-12">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-lg sm:text-xl lg:text-2xl font-medium leading-relaxed mb-4">
              "{t.mission.quote}"
            </p>
            <p className="text-white/60 text-sm">— {t.mission.quoteAuthor}</p>
          </div>
        </div>
      </div>
    </section>
  );
};