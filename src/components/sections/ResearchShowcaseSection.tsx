import { ArrowRight, Quote } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
    <section id="research" className="section-padding">
      <div className="container-width">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div>
            <Badge variant="secondary" className="mb-3">
              งานวิจัย
            </Badge>
            <h2 className="heading-section text-2xl sm:text-3xl mb-2">
              ผลงานวิจัยเด่น
            </h2>
            <p className="text-muted-foreground max-w-xl">
              สำรวจผลงานวิจัยล่าสุดจากนักวิจัยและทีมงานของเรา
              ที่สร้างคุณค่าให้แก่สังคมและวงการวิชาการ
            </p>
          </div>
          <Button variant="outline" className="self-start group">
            งานวิจัยทั้งหมด
            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Stats Sidebar */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle className="text-lg">สาขาวิจัย</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {researchAreas.map((area) => (
                <div key={area.name} className="flex items-center justify-between">
                  <span className="text-sm font-medium">{area.name}</span>
                  <span className="text-sm text-muted-foreground">
                    {area.count} โครงการ
                  </span>
                </div>
              ))}
              <div className="pt-4 border-t">
                <div className="flex items-center justify-between">
                  <span className="font-semibold">รวมทั้งหมด</span>
                  <span className="font-bold text-primary text-lg">
                    476
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Featured Research */}
          <div className="lg:col-span-2 space-y-6">
            {featuredResearch.map((research, index) => (
              <Card
                key={index}
                className="group cursor-pointer hover:shadow-lg transition-all duration-300"
              >
                <CardHeader>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {research.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <CardTitle className="text-lg group-hover:text-primary transition-colors">
                    {research.title}
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">
                    {research.department}
                  </p>
                </CardHeader>
                <CardContent className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground flex-1 sm:mr-4">
                    {research.summary}
                  </p>
                  <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all flex-shrink-0" />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};