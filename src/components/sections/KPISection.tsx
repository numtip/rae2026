import { Users, BookOpen, Award, FlaskConical } from "lucide-react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const kpis = [
  { icon: Users, title: "นักศึกษา", value: "15,234", change: "+12%", color: "text-primary" },
  { icon: BookOpen, title: "หลักสูตร", value: "86", change: "+5", color: "text-primary" },
  { icon: Award, title: "บัณฑิต", value: "42,500+", change: "+2,100", color: "text-primary" },
  { icon: FlaskConical, title: "ผลงานวิจัย", value: "476", change: "+34", color: "text-primary" },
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
    <section className="section-padding bg-primary text-white">
      <div className="container-width">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-sm font-medium tracking-widest uppercase text-white/60 mb-3">
            สถิติและผลการดำเนินงาน
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight mb-4">
            ตัวชี้วัดความเป็นเลิศ
          </h2>
          <p className="text-white/70">
            สถิติที่สะท้อนความสำเร็จและความเป็นเลิศของมหาวิทยาลัยแม่โจ้
          </p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-12">
          {kpis.map((kpi) => (
            <Card key={kpi.title} className="bg-white/10 backdrop-blur-sm border-white/10 text-white">
              <div className="p-5 sm:p-6 text-center">
                <kpi.icon className={cn("h-6 w-6 mx-auto mb-4 text-accent")} />
                <p className="text-sm text-white/60 mb-2">{kpi.title}</p>
                <p className="text-2xl sm:text-3xl font-bold mb-2">{kpi.value}</p>
                <span className="inline-block text-xs bg-accent/20 text-accent px-2 py-1 rounded-full">
                  {kpi.change}
                </span>
              </div>
            </Card>
          ))}
        </div>

        {/* Chart */}
        <Card className="bg-white/10 backdrop-blur-sm border-white/10">
          <div className="p-6">
            <h3 className="font-semibold mb-6 text-center">จำนวนผลงานวิจัยต่อปี</h3>
            <div className="flex items-end gap-3 sm:gap-5 h-32 sm:h-40">
              {barData.map((bar) => (
                <div key={bar.label} className="flex-1 flex flex-col items-center gap-2">
                  <div
                    className="w-full bg-accent/40 rounded-t-lg hover:bg-accent transition-colors"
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