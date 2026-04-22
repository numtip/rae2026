import { GraduationCap, FileText, Users, FlaskConical, Building2, HeartPulse } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const services = [
  {
    icon: GraduationCap,
    title: "สมัครเรียน",
    description: "รับสมัครนักศึกษาใหม่",
    color: "bg-blue-500/10 text-blue-600",
  },
  {
    icon: FileText,
    title: "ขอเอกสาร",
    description: "วุฒิบัตร & ประกาศนียบัตร",
    color: "bg-emerald-500/10 text-emerald-600",
  },
  {
    icon: Users,
    title: "บริการอาจารย์",
    description: "ระบบบริหารงานวิชาการ",
    color: "bg-amber-500/10 text-amber-600",
  },
  {
    icon: FlaskConical,
    title: "บริการวิจัย",
    description: "ศูนย์วิจัย & ห้องปฏิบัติการ",
    color: "bg-purple-500/10 text-purple-600",
  },
  {
    icon: Building2,
    title: "จองสถานที่",
    description: "ห้องประชุม & อาคาร",
    color: "bg-rose-500/10 text-rose-600",
  },
  {
    icon: HeartPulse,
    title: "สุขภาพ",
    description: "คลินิกสุขภาพ & ประกัน",
    color: "bg-cyan-500/10 text-cyan-600",
  },
];

export const QuickServicesSection = () => {
  return (
    <section id="services" className="section-padding bg-secondary/30">
      <div className="container-width">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="heading-section text-2xl sm:text-3xl mb-4">
            บริการยอดนิยม
          </h2>
          <p className="text-muted-foreground">
            เข้าถึงบริการที่คุณต้องการได้อย่างรวดเร็ว
            ครอบคลุมทุกความต้องการของนักศึกษาและบุคลากร
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {services.map((service) => (
            <Card
              key={service.title}
              className="group cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1 border-border/50 hover:border-primary/20"
            >
              <CardContent className="p-4 sm:p-6 text-center">
                <div className={cn(
                  "w-12 h-12 mx-auto mb-4 rounded-xl flex items-center justify-center transition-colors",
                  service.color,
                  "group-hover:scale-110 transition-transform"
                )}>
                  <service.icon className="h-6 w-6" />
                </div>
                <h3 className="font-semibold text-sm sm:text-base mb-1">
                  {service.title}
                </h3>
                <p className="text-xs text-muted-foreground hidden sm:block">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View All Link */}
        <div className="text-center mt-8">
          <a
            href="#"
            className="inline-flex items-center text-sm font-medium text-primary hover:underline"
          >
            ดูบริการทั้งหมด
            <span className="ml-1">→</span>
          </a>
        </div>
      </div>
    </section>
  );
};