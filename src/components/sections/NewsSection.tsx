import { Calendar, ArrowRight, Clock } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const news = [
  {
    category: "รับสมัคร",
    title: "เปิดรับสมัครนักศึกษาปริญญาตรี ภาคการศึกษาที่ 1/2568",
    excerpt: "มหาวิทยาลัยแม่โจ้ เปิดรับสมัครนักศึกษาใหม่ หลากหลายหลักสูตร ทั้งระบบปกติและระบบพิเศษ",
    date: "15 มกราคม 2568",
    readTime: "3 นาที",
    featured: true,
  },
  {
    category: "ผลงานวิจัย",
    title: "ทีมวิจัย Maejo-SET คว้ารางวัลชนะเลิศในเวทีนานาชาติ",
    excerpt: "ความสำเร็จจากการวิจัยด้านเทคโนโลยีสิ่งแวดล้อม ที่ได้รับการยอมรับจากนานาชาติ",
    date: "12 มกราคม 2568",
    readTime: "5 นาที",
    featured: false,
  },
  {
    category: "กิจกรรม",
    title: "งานนิทรรศการวิชาการประจำปี 2568",
    excerpt: "เทศกาลนำเสนอผลงานวิจัยและนวัตกรรมของนักศึกษาและอาจารย์",
    date: "8 มกราคม 2568",
    readTime: "2 นาที",
    featured: false,
  },
  {
    category: "ประกาศ",
    title: "ปิดปรับปรุงระบบออนไลน์ชั่วคราว",
    excerpt: "เตรียมพร้อมระบบใหม่เพื่อประสบการณ์ที่ดียิ่งขึ้น",
    date: "5 มกราคม 2568",
    readTime: "1 นาที",
    featured: false,
  },
];

export const NewsSection = () => {
  return (
    <section id="news" className="section-padding bg-secondary/40">
      <div className="container-width">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <div>
            <p className="section-label">ข่าวสาร</p>
            <h2 className="heading-section text-2xl sm:text-3xl">
              ข่าวและประกาศล่าสุด
            </h2>
          </div>
          <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white self-start">
            ข่าวทั้งหมด
          </Button>
        </div>

        {/* Grid */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Featured Article */}
          {news.slice(0, 1).map((item) => (
            <Card key={item.title} className="card-surface overflow-hidden group lg:row-span-2">
              <div className="aspect-video lg:aspect-auto lg:h-48 bg-gradient-to-br from-primary/5 to-accent/10 flex items-center justify-center">
                <span className="text-5xl opacity-30">📋</span>
              </div>
              <div className="p-6 lg:p-8">
                <div className="flex items-center gap-3 mb-3">
                  <Badge className="bg-primary text-white">{item.category}</Badge>
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {item.readTime}
                  </span>
                </div>
                <h3 className="font-semibold text-lg lg:text-xl mb-3 group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {item.excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    {item.date}
                  </span>
                  <a href="#" className="link-accent text-sm flex items-center gap-1">
                    อ่านเพิ่มเติม <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </Card>
          ))}

          {/* Side Articles */}
          <div className="space-y-4">
            {news.slice(1).map((item) => (
              <Card key={item.title} className="card-surface overflow-hidden group">
                <div className="flex">
                  <div className="w-24 sm:w-32 bg-gradient-to-br from-primary/5 to-secondary flex items-center justify-center flex-shrink-0 py-6">
                    <span className="text-2xl opacity-40">📄</span>
                  </div>
                  <div className="p-4 flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="secondary" className="text-xs">{item.category}</Badge>
                    </div>
                    <h3 className="font-medium text-sm sm:text-base mb-1 line-clamp-2 group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-muted-foreground">{item.date}</p>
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