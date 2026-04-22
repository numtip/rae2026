import { GraduationCap, FileText, Users, FlaskConical, Building2, HeartPulse } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/LanguageContext";

const icons = [GraduationCap, FileText, Users, FlaskConical, Building2, HeartPulse];

export const QuickServicesSection = () => {
  const { t } = useLanguage();

  return (
    <section id="services" className="section-padding bg-tinted">
      <div className="container-width">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
          <div>
            <p className="section-label">{t.services.sectionLabel}</p>
            <h2 className="heading-section text-xl sm:text-2xl lg:text-3xl">
              {t.services.title}
            </h2>
          </div>
          <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white self-start text-sm">
            {t.actions.viewAll}
          </Button>
        </div>

        {/* Service Cards - White surfaces */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 lg:gap-4">
          {t.services.items.map((service, i) => {
            const Icon = icons[i];
            return (
              <a
                key={i}
                href="#"
                className="card-surface p-4 lg:p-5 text-center group hover:shadow-md transition-all duration-300 flex flex-col items-center"
              >
                <div className="w-11 h-11 rounded-lg bg-primary/8 flex items-center justify-center mb-3 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  <Icon className="h-5 w-5 text-primary group-hover:text-white" />
                </div>
                <h3 className="font-medium text-sm mb-1 leading-tight">{service.title}</h3>
                <p className="text-xs text-muted-foreground hidden xl:block leading-tight">{service.desc}</p>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};