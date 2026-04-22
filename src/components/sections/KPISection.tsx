import { Users, BookOpen, Award, FlaskConical } from "lucide-react";
import { Card } from "@/components/ui/card";
import { useLanguage } from "@/context/LanguageContext";

const kpiIcons = [Users, BookOpen, Award, FlaskConical];

const chartData = [
  { label: "2556", labelEn: "2013", value: 120 },
  { label: "2558", labelEn: "2015", value: 180 },
  { label: "2560", labelEn: "2017", value: 245 },
  { label: "2562", labelEn: "2019", value: 320 },
  { label: "2564", labelEn: "2021", value: 380 },
  { label: "2566", labelEn: "2023", value: 450 },
  { label: "2568", labelEn: "2025", value: 476 },
];

export const KPISection = () => {
  const { t } = useLanguage();
  const maxValue = Math.max(...chartData.map((d) => d.value));

  return (
    <section className="section-padding bg-primary text-white">
      <div className="container-width">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 lg:mb-12">
          <p className="text-sm font-medium tracking-widest uppercase text-white/60 mb-3">
            {t.kpi.sectionLabel}
          </p>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold tracking-tight mb-4">
            {t.kpi.title}
          </h2>
          <p className="text-white/70 text-sm sm:text-base">
            {t.kpi.subtitle}
          </p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-5 mb-10 lg:mb-12">
          {t.kpi.items.map((kpi, i) => (
            <Card key={kpi.title} className="bg-white/10 backdrop-blur-sm border-white/10 text-white">
              <div className="p-4 lg:p-5 text-center">
                {React.createElement(kpiIcons[i], { className: "h-5 w-5 mx-auto mb-3 text-accent" })}
                <p className="text-sm text-white/60 mb-1">{kpi.title}</p>
                <p className="text-xl lg:text-2xl font-bold mb-2">{kpi.value}</p>
                <span className="inline-block text-xs bg-accent/20 text-accent px-2 py-0.5 rounded-full">
                  {kpi.change}
                </span>
              </div>
            </Card>
          ))}
        </div>

        {/* Chart */}
        <Card className="bg-white/10 backdrop-blur-sm border-white/10">
          <div className="p-5 lg:p-6">
            <h3 className="font-semibold mb-6 text-center text-sm sm:text-base">
              {t.kpi.chartTitle}
            </h3>
            <div className="flex items-end gap-2 sm:gap-3 lg:gap-4 h-28 sm:h-36 lg:h-40">
              {chartData.map((bar) => (
                <div key={bar.label} className="flex-1 flex flex-col items-center gap-2">
                  <div
                    className="w-full bg-accent/40 rounded-t hover:bg-accent transition-colors"
                    style={{ height: `${(bar.value / maxValue) * 100}%` }}
                  />
                  <span className="text-xs text-white/60">{bar.label}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};