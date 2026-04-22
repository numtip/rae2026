import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const researchAreas = [
  { name: "เกษตรยั่งยืน", count: 156 },
  { name: "เทคโนโลยีอาหาร", count: 89 },
  { name: "สิ่งแวดล้อม", count: 74 },
  { name: "พลังงานทดแทน", count: 52 },
  { name: "AI & Digital", count: 38 },
  { name: "สัตวศาสตร์", count: 67 },
];

const featuredResearch = [
  {
    title: "ระบบเกษตรอัจฉริยะ IoT-Farm",
    department: "คณะเทคโนโลยีการเกษตร",
    tags: ["เกษตรอัจฉริยะ", "IoT"],
    summary: "พัฒนาระบบติดตามและควบคุมการเพาะปลูกแบบเรียลไทม์ ลดการใช้น้ำ 40%",
  },
  {
    title: "เทคโนโลยีหมักสมุนไพรไทย",
    department: "คณะเทคโนโลยีอาหาร",
    tags: ["อาหารฟังก์ชัน", "สมุนไพร"],
    summary: "วิจัยกระบวนการหมักเพื่อเพิ่มคุณค่าสมุนไพรไทยสู่ผลิตภัณฑ์มูลค่าสูง",
  },
  {
    title: "ชีววิทยาการฟื้นฟูป่าต้นน้ำ",
    department: "คณะวิศวกรรมทรัพยากรธรรมชาติ",
    tags: ["ป่าไม้", "สิ่งแวดล้อม"],
    summary: "พัฒนาวิธีการฟื้นฟูป่าต้นน้ำด้วยพืชท้องถิ่นและเทคโนโลยีชีวภาพ",
  },
];

export const ResearchShowcaseSection = () => {
  return (
    <section id="research" className="section-padding bg-white">
      <div className="container-width">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-10">
          <div>
            <p className="section-label">งานวิจัย</p>
            <h2 className="heading-section text-2xl sm:text-3xl mb-2">
              ผลงานวิจัยเด่น
            </h2>
            <p className="text-muted-foreground max-w-xl">
              สำรวจผลงานวิจัยล่าสุดจากนักวิจัยและทีมงานของเรา
              ที่สร้างคุณค่าให้แก่สังคมและวงการวิชาการ
            </p>
          </div>
          <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white self-start">
            งานวิจัยทั้งหมด
          </Button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Stats Sidebar */}
          <Card className="card-surface">
            <div className="p-6">
              <h3 className="font-semibold mb-5 text-lg">สาขาวิจัย</h3>
              <div className="space-y-4">
                {researchAreas.map((area) => (
                  <div key={area.name} className="flex items-center justify-between">
                    <span className="text-sm">{area.name}</span>
                    <span className="text-sm text-muted-foreground">{area.count} โครงการ</span>
                  </div>
                ))}
              </div>
              <div className="mt-5 pt-5 border-t">
                <div className="flex items-center justify-between">
                  <span className="font-semibold">รวมทั้งหมด</span>
                  <span className="font-bold text-primary text-lg">476</span>
                </div>
              </div>
            </div>
          </Card>

          {/* Featured Research */}
          <div className="lg:col-span-2 space-y-4">
            {featuredResearch.map((research, index) => (
              <Card key={index} className="card-surface overflow-hidden group">
                <div className="p-6">
                  <div className="flex flex-wrap gap-2 mb-3">
                    {research.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">{tag}</Badge>
                    ))}
                  </div>
                  <h3 className="font-semibold text-lg mb-1 group-hover:text-primary transition-colors">
                    {research.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-3">{research.department}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {research.summary}
                  </p>
                </div>
                <div className="px-6 py-4 bg-secondary/30 border-t border-border/50 flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">ดูรายละเอียด</span>
                  <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};