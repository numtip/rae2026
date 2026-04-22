import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/LanguageContext";

const researchData = [
  {
    titleTh: "ระบบเกษตรอัจฉริยะ IoT-Farm",
    titleEn: "Smart Agriculture System IoT-Farm",
    deptTh: "คณะเทคโนโลยีการเกษตร",
    deptEn: "Faculty of Agricultural Technology",
    tags: ["เกษตรอัจฉริยะ", "IoT"],
    tagsEn: ["Smart Agriculture", "IoT"],
    summaryTh: "พัฒนาระบบติดตามและควบคุมการเพาะปลูกแบบเรียลไทม์ ลดการใช้น้ำ 40%",
    summaryEn: "Developed real-time crop monitoring and control system, reducing water usage by 40%",
  },
  {
    titleTh: "เทคโนโลยีหมักสมุนไพรไทย",
    titleEn: "Thai Herbal Fermentation Technology",
    deptTh: "คณะเทคโนโลยีอาหาร",
    deptEn: "Faculty of Food Technology",
    tags: ["อาหารฟังก์ชัน", "สมุนไพร"],
    tagsEn: ["Functional Food", "Herbs"],
    summaryTh: "วิจัยกระบวนการหมักเพื่อเพิ่มคุณค่าสมุนไพรไทยสู่ผลิตภัณฑ์มูลค่าสูง",
    summaryEn: "Researched fermentation process to add value to Thai herbs for high-value products",
  },
  {
    titleTh: "ชีววิทยาการฟื้นฟูป่าต้นน้ำ",
    titleEn: "Biology of Watershed Forest Restoration",
    deptTh: "คณะวิศวกรรมทรัพยากรธรรมชาติ",
    deptEn: "Faculty of Natural Resources Engineering",
    tags: ["ป่าไม้", "สิ่งแวดล้อม"],
    tagsEn: ["Forestry", "Environment"],
    summaryTh: "พัฒนาวิธีการฟื้นฟูป่าต้นน้ำด้วยพืชท้องถิ่นและเทคโนโลยีชีวภาพ",
    summaryEn: "Developed watershed restoration methods using local plants and biotechnology",
  },
];

export const ResearchShowcaseSection = () => {
  const { t, lang } = useLanguage();

  return (
    <section id="research" className="section-padding bg-white">
      <div className="container-width">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-8">
          <div>
            <p className="section-label">{t.research.sectionLabel}</p>
            <h2 className="heading-section text-xl sm:text-2xl lg:text-3xl mb-2">
              {t.research.title}
            </h2>
            <p className="text-muted-foreground max-w-xl text-sm sm:text-base">
              {t.research.subtitle}
            </p>
          </div>
          <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white self-start text-sm">
            {t.actions.viewAll}
          </Button>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Stats Sidebar */}
          <Card className="card-surface order-2 lg:order-1">
            <div className="p-5 lg:p-6">
              <h3 className="font-semibold mb-5 text-base lg:text-lg">
                {lang === 'th' ? 'สาขาวิจัย' : 'Research Areas'}
              </h3>
              <div className="space-y-3 lg:space-y-4">
                {t.research.areas.map((area) => (
                  <div key={area.name} className="flex items-center justify-between">
                    <span className="text-sm">{area.name}</span>
                    <span className="text-sm text-muted-foreground">{area.count} {t.research.projects}</span>
                  </div>
                ))}
              </div>
              <div className="mt-5 pt-5 border-t">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-sm">{t.research.totalProjects}</span>
                  <span className="font-bold text-primary text-lg">476</span>
                </div>
              </div>
            </div>
          </Card>

          {/* Featured Research */}
          <div className="lg:col-span-2 space-y-4 order-1 lg:order-2">
            {researchData.map((research, index) => (
              <Card key={index} className="card-surface overflow-hidden group">
                <div className="p-5 lg:p-6">
                  <div className="flex flex-wrap gap-2 mb-3">
                    {(lang === 'th' ? research.tags : research.tagsEn).map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">{tag}</Badge>
                    ))}
                  </div>
                  <h3 className="font-semibold text-base lg:text-lg mb-1 group-hover:text-primary transition-colors">
                    {lang === 'th' ? research.titleTh : research.titleEn}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    {lang === 'th' ? research.deptTh : research.deptEn}
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {lang === 'th' ? research.summaryTh : research.summaryEn}
                  </p>
                </div>
                <div className="px-5 lg:px-6 py-4 bg-secondary/30 border-t border-border/50 flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">{t.actions.viewDetails}</span>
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