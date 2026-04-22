import { GraduationCap, FileText, Users, FlaskConical, Building2, HeartPulse } from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  { icon: GraduationCap, title: "สมัครเรียน", desc: "รับสมัครนักศึกษาใหม่" },
  { icon: FileText, title: "ขอเอกสาร", desc: "วุฒิบัตร & ประกาศนียบัตร" },
  { icon: Users, title: "บริการอาจารย์", desc: "ระบบบริหารงานวิชาการ" },
  { icon: FlaskConical, title: "บริการวิจัย", desc: "ศูนย์วิจัย & ห้องปฏิบัติการ" },
  { icon: Building2, title: "จองสถานที่", desc: "ห้องประชุม & อาคาร" },
  { icon: HeartPulse, title: "สุขภาพ", desc: "คลินิกสุขภาพ & ประกัน" },
];

export const QuickServicesSection = () => {
  return (
    <section id="services" className="section-padding bg-secondary/40">
      <div className="container-width">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <div>
            <p className="section-label">บริการ</p>
            <h2 className="heading-section text-2xl sm:text-3xl">
              บริการยอดนิยม
            </h2>
          </div>
          <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white self-start">
            บริการทั้งหมด
          </Button>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {services.map((service, i) => (
            <a
              key={i}
              href="#"
              className="card-surface p-5 text-center group hover:shadow-md transition-all duration-300"
            >
              <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-primary/8 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-300">
                <service.icon className="h-6 w-6 text-primary group-hover:text-white" />
              </div>
              <h3 className="font-semibold text-sm mb-1">{service.title}</h3>
              <p className="text-xs text-muted-foreground hidden lg:block">{service.desc}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};