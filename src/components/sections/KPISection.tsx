import { TrendingUp, Users, BookOpen, Award } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const kpis = [
  {
    icon: Users,
    title: "นักศึกษา",
    value: "15,234",
    change: "+12%",
    trend: "up",
    color: "text-blue-600",
    bgColor: "bg-blue-500/10",
  },
  {
    icon: BookOpen,
    title: "หลักสูตร",
    value: "86",
    change: "+5",
    trend: "up",
    color: "text-emerald-600",
    bgColor: "bg-emerald-500/10",
  },
  {
    icon: Award,
    title: "บัณฑิต",
    value: "42,500+",
    change: "+2,100",
    trend: "up",
    color: "text-purple-600",
    bgColor: "bg-purple-500/10",
  },
  {
    icon: TrendingUp,
    title: "ผลงานวิจัย",
    value: "476",
    change: "+34",
    trend: "up",
    color: "text-amber-600",
    bgColor: "bg-amber-500/10",
  },
];

const barData = [
  { label: "2556", value: 120 },
  { label: "2558", value: 180 },
  { label: "2560", value: 245 },
  { label: "2562", value: 320 },
  { label: "2564", value: 380 },
  { label: "2566", value: 450 },
  { label: "2568", value: 476 },
];

export const KPISection = () => {
  const maxValue = Math.max(...barData.map((d) => d.value));

  return (
    <section className="section-padding bg-primary text-primary-foreground">
      <div className="container-width">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="heading-section text-2xl sm:text-3xl mb-4">
            ตัวชี้วัดความเป็นเลิศ
          </h2>
          <p className="text-primary-foreground/80">
            สถิติและผลการดำเนินงานที่สะท้อนความสำเร็จของมหาวิทยาลัย
          </p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-12">
          {kpis.map((kpi) => (
            <Card
              key={kpi.title}
              className="bg-white/10 backdrop-blur-sm border-white/20 text-primary-foreground"
            >
              <CardContent className="p-4 sm:p-6">
                <div className={cn(
                  "w-12 h-12 rounded-xl flex items-center justify-center mb-4",
                  kpi.bgColor
                )}>
                  <kpi.icon className={cn("h-6 w-6", kpi.color)} />
                </div>
                <p className="text-sm text-white/70 mb-1">{kpi.title}</p>
                <div className="flex items-baseline gap-2">
                  <p className="font-display font-bold text-2xl sm:text-3xl">
                    {kpi.value}
                  </p>
                  <span className="text-xs bg-white/20 px-2 py-0.5 rounded-full">
                    {kpi.change}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Chart Area */}
        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardContent className="p-6">
            <h3 className="font-semibold mb-6">จำนวนผลงานวิจัยต่อปี</h3>
            <div className="flex items-end gap-2 sm:gap-4 h-32 sm:h-40">
              {barData.map((bar) => (
                <div
                  key={bar.label}
                  className="flex-1 flex flex-col items-center gap-2"
                >
                  <div
                    className="w-full bg-white/30 rounded-t-lg transition-all hover:bg-white/50"
                    style={{ height: `${(bar.value / maxValue) * 100}%` }}
                  />
                  <span className="text-xs text-white/70">{bar.label}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};