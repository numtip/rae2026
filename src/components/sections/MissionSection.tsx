import { Target, Lightbulb, Globe, Award } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const highlights = [
  {
    icon: Target,
    title: "พันธกิจ",
    description: "ผลิตบัณฑิตที่มีคุณภาพ วิจัยสร้างองค์ความรู้ บริการวิชาการแก่สังคม อนุรักษ์ทรัพยากรธรรมชาติ",
    color: "from-blue-500 to-blue-600",
  },
  {
    icon: Lightbulb,
    title: "วิสัยทัศน์",
    description: "มหาวิทยาลัยชั้นนำด้านการเกษตรและทรัพยากรธรรมชาติ ติดอันดับ Top 500 ของโลก",
    color: "from-amber-500 to-amber-600",
  },
  {
    icon: Globe,
    title: "ค่านิยม",
    description: "Quality, Innovation, Integrity, Service และ Harmony กับธรรมชาติ",
    color: "from-emerald-500 to-emerald-600",
  },
  {
    icon: Award,
    title: "รางวัล",
    description: "มหาวิทยาลัยเกษตรกรรมยอดเยี่ยม อันดับ 1 ในประเทศ และ Top 50 ในเอเชีย",
    color: "from-purple-500 to-purple-600",
  },
];

export const MissionSection = () => {
  return (
    <section id="about" className="section-padding bg-secondary/30">
      <div className="container-width">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <Badge variant="secondary" className="mb-3">
            เกี่ยวกับเรา
          </Badge>
          <h2 className="heading-section text-2xl sm:text-3xl mb-4">
            พันธกิจและวิสัยทัศน์
          </h2>
          <p className="text-muted-foreground">
            มหาวิทยาลัยแม่โจ้ มุ่งมั่นในการเป็นสถาบันการศึกษาชั้นนำ
            ที่สร้างคุณค่าให้แก่สังคมด้วยการวิจัยและนวัตกรรม
          </p>
        </div>

        {/* Highlight Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item) => (
            <Card
              key={item.title}
              className="relative overflow-hidden group hover:shadow-lg transition-all duration-300"
            >
              {/* Gradient Bar */}
              <div className={cn(
                "absolute top-0 left-0 right-0 h-1 bg-gradient-to-r",
                item.color
              )} />
              
              <CardContent className="pt-8">
                <div className={cn(
                  "w-14 h-14 rounded-2xl bg-gradient-to-br flex items-center justify-center mb-4",
                  item.color,
                  "text-white group-hover:scale-110 transition-transform"
                )}>
                  <item.icon className="h-7 w-7" />
                </div>
                <h3 className="font-display font-semibold text-xl mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quote */}
        <div className="mt-12 max-w-3xl mx-auto">
          <blockquote className="text-center">
            <p className="font-display text-xl sm:text-2xl font-medium text-foreground/80 leading-relaxed italic">
              "การศึกษาคือรากฐานของชาติ การวิจัยคือเส้นทางสู่อนาคต"
            </p>
            <footer className="mt-4 text-sm text-muted-foreground">
              — สโลแกนมหาวิทยาลัยแม่โจ้
            </footer>
          </blockquote>
        </div>
      </div>
    </section>
  );
};