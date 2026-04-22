import { Calendar, ArrowRight, Clock } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const news = [
  {
    category: "ข่าวรับสมัคร",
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
    <section id="news" className="section-padding">
      <div className="container-width">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <Badge variant="secondary" className="mb-3">
              ข่าวสาร
            </Badge>
            <h2 className="heading-section text-2xl sm:text-3xl">
              ข่าวและประกาศล่าสุด
            </h2>
          </div>
          <Button variant="outline" className="self-start sm:self-auto group">
            ข่าวทั้งหมด
            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>

        {/* Grid */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Featured Article */}
          {news.slice(0, 1).map((item) => (
            <Card key={item.title} className="lg:row-span-2 overflow-hidden group cursor-pointer">
              <div className="aspect-video lg:aspect-auto lg:h-full bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                <span className="text-6xl opacity-50 group-hover:scale-110 transition-transform">
                  📰
                </span>
              </div>
              <CardHeader>
                <div className="flex items-center gap-2 mb-2">
                  <Badge>{item.category}</Badge>
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {item.readTime}
                  </span>
                </div>
                <CardTitle className="text-xl lg:text-2xl group-hover:text-primary transition-colors">
                  {item.title}
                </CardTitle>
                <CardDescription className="text-base mt-2">
                  {item.excerpt}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  {item.date}
                </span>
                <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
              </CardContent>
            </Card>
          ))}

          {/* Side Articles */}
          <div className="space-y-4">
            {news.slice(1).map((item) => (
              <Card key={item.title} className="overflow-hidden group cursor-pointer">
                <div className="flex">
                  <div className="w-24 sm:w-32 bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl opacity-50">📄</span>
                  </div>
                  <CardHeader className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="secondary" className="text-xs">
                        {item.category}
                      </Badge>
                    </div>
                    <CardTitle className="text-sm sm:text-base line-clamp-2 group-hover:text-primary transition-colors">
                      {item.title}
                    </CardTitle>
                    <CardDescription className="text-xs mt-1 hidden sm:block">
                      {item.date}
                    </CardDescription>
                  </CardHeader>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};