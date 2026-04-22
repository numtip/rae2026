import { Calendar, ArrowRight, Clock } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/LanguageContext";

const newsData = [
  {
    category: "admission",
    titleTh: "เปิดรับสมัครนักศึกษาปริญญาตรี ภาคการศึกษาที่ 1/2568",
    titleEn: "Open for Undergraduate Admissions Term 1/2025",
    excerptTh: "มหาวิทยาลัยแม่โจ้ เปิดรับสมัครนักศึกษาใหม่ หลากหลายหลักสูตร",
    excerptEn: "Maejo University opens admission for new students across various programs",
    date: "15 ม.ค. 2568",
    dateEn: "Jan 15, 2025",
    readTime: "3",
    featured: true,
  },
  {
    category: "research",
    titleTh: "ทีมวิจัย Maejo-SET คว้ารางวัลชนะเลิศในเวทีนานาชาติ",
    titleEn: "Maejo-SET Research Team Wins International Award",
    excerptTh: "ความสำเร็จจากการวิจัยด้านเทคโนโลยีสิ่งแวดล้อม",
    excerptEn: "Success in environmental technology research recognized internationally",
    date: "12 ม.ค. 2568",
    dateEn: "Jan 12, 2025",
    readTime: "5",
    featured: false,
  },
  {
    category: "event",
    titleTh: "งานนิทรรศการวิชาการประจำปี 2568",
    titleEn: "Annual Academic Exhibition 2025",
    excerptTh: "เทศกาลนำเสนอผลงานวิจัยและนวัตกรรม",
    excerptEn: "Festival showcasing research and innovation outputs",
    date: "8 ม.ค. 2568",
    dateEn: "Jan 8, 2025",
    readTime: "2",
    featured: false,
  },
  {
    category: "announcement",
    titleTh: "ปิดปรับปรุงระบบออนไลน์ชั่วคราว",
    titleEn: "Temporary System Maintenance",
    excerptTh: "เตรียมพร้อมระบบใหม่เพื่อประสบการณ์ที่ดียิ่งขึ้น",
    excerptEn: "Preparing new system for improved user experience",
    date: "5 ม.ค. 2568",
    dateEn: "Jan 5, 2025",
    readTime: "1",
    featured: false,
  },
];

export const NewsSection = () => {
  const { t, lang } = useLanguage();

  return (
    <section id="news" className="section-padding bg-white">
      <div className="container-width">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
          <div>
            <p className="section-label">{t.news.sectionLabel}</p>
            <h2 className="heading-section text-xl sm:text-2xl lg:text-3xl">
              {t.news.title}
            </h2>
          </div>
          <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white self-start text-sm">
            {t.actions.viewAll}
          </Button>
        </div>

        {/* Grid */}
        <div className="grid lg:grid-cols-2 gap-5 lg:gap-6">
          {/* Featured Article */}
          {newsData.filter(n => n.featured).map((item) => (
            <Card key={item.titleTh} className="card-surface overflow-hidden group lg:row-span-2">
              <div className="aspect-video lg:aspect-auto lg:h-40 bg-gradient-to-br from-primary/5 to-accent/10 flex items-center justify-center">
                <span className="text-4xl opacity-30">📋</span>
              </div>
              <div className="p-5 lg:p-6">
                <div className="flex items-center gap-3 mb-3">
                  <Badge className="bg-primary text-white text-xs">
                    {t.news.categories[item.category as keyof typeof t.news.categories]}
                  </Badge>
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {item.readTime} {t.news.readTime}
                  </span>
                </div>
                <h3 className="font-semibold text-base lg:text-lg mb-2 group-hover:text-primary transition-colors line-clamp-2">
                  {lang === 'th' ? item.titleTh : item.titleEn}
                </h3>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed line-clamp-2">
                  {lang === 'th' ? item.excerptTh : item.excerptEn}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs sm:text-sm text-muted-foreground flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    {lang === 'th' ? item.date : item.dateEn}
                  </span>
                  <a href="#" className="link-accent text-xs sm:text-sm flex items-center gap-1">
                    {t.actions.readMore} <ArrowRight className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </Card>
          ))}

          {/* Side Articles */}
          <div className="space-y-4">
            {newsData.filter(n => !n.featured).map((item) => (
              <Card key={item.titleTh} className="card-surface overflow-hidden group">
                <div className="flex">
                  <div className="w-20 sm:w-28 bg-gradient-to-br from-primary/5 to-secondary flex items-center justify-center flex-shrink-0 py-5">
                    <span className="text-xl opacity-40">📄</span>
                  </div>
                  <div className="p-4 flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="secondary" className="text-xs">
                        {t.news.categories[item.category as keyof typeof t.news.categories]}
                      </Badge>
                    </div>
                    <h3 className="font-medium text-sm mb-1 line-clamp-2 group-hover:text-primary transition-colors">
                      {lang === 'th' ? item.titleTh : item.titleEn}
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      {lang === 'th' ? item.date : item.dateEn}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};