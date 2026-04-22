import { Calendar, Clock, MapPin, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const events = [
  {
    date: "25",
    month: "ม.ค.",
    title: "วันเปิดสอนภาคการศึกษาที่ 2",
    time: "08:00 น.",
    location: "อาคารอำนวยการ",
    type: "academic",
  },
  {
    date: "28",
    month: "ม.ค.",
    title: "งานรับนักศึกษาใหม่ Orientation",
    time: "09:00 น.",
    location: "สถานการณ์จำลอง",
    type: "event",
  },
  {
    date: "1-3",
    month: "ก.พ.",
    title: "การประชุมวิชาการระดับชาติ",
    time: "08:00 น.",
    location: "ศูนย์ประชุมนานาชาติ",
    type: "conference",
  },
  {
    date: "15",
    month: "ก.พ.",
    title: "Career Fair 2568",
    time: "10:00 น.",
    location: "อาคารพะเยาดี",
    type: "career",
  },
];

const typeColors = {
  academic: "bg-blue-500/10 text-blue-600",
  event: "bg-purple-500/10 text-purple-600",
  conference: "bg-emerald-500/10 text-emerald-600",
  career: "bg-amber-500/10 text-amber-600",
};

const typeLabels = {
  academic: "วิชาการ",
  event: "กิจกรรม",
  conference: "ประชุมวิชาการ",
  career: "อาชีพ",
};

export const EventsSection = () => {
  return (
    <section className="section-padding bg-secondary/30">
      <div className="container-width">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <Badge variant="secondary" className="mb-3">
              ปฏิทินกิจกรรม
            </Badge>
            <h2 className="heading-section text-2xl sm:text-3xl">
              กิจกรรมและงานต่อไป
            </h2>
          </div>
          <Button variant="outline" className="self-start group">
            ปฏิทินทั้งหมด
            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Mini Calendar */}
          <Card className="lg:col-span-1">
            <CardHeader className="flex-row items-center justify-between">
              <CardTitle className="text-lg">มกราคม 2568</CardTitle>
              <div className="flex gap-1">
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {/* Calendar Grid */}
              <div className="grid grid-cols-7 gap-1 text-center text-xs mb-4">
                {["อา", "จ", "อ", "พ", "พฤ", "ศ", "ส"].map((day) => (
                  <div key={day} className="text-muted-foreground py-2">
                    {day}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1 text-center text-sm">
                {/* Empty cells */}
                {Array.from({ length: 1 }).map((_, i) => (
                  <div key={`empty-${i}`} className="aspect-square" />
                ))}
                {/* Days */}
                {Array.from({ length: 31 }).map((_, i) => (
                  <div
                    key={i + 1}
                    className={`aspect-square flex items-center justify-center rounded-lg ${
                      [25, 28].includes(i + 1)
                        ? "bg-primary text-primary-foreground font-medium"
                        : "hover:bg-secondary cursor-pointer"
                    }`}
                  >
                    {i + 1}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Event List */}
          <div className="lg:col-span-2 space-y-4">
            {events.map((event, index) => (
              <Card
                key={index}
                className="group cursor-pointer hover:shadow-lg transition-all duration-300"
              >
                <CardContent className="p-4 sm:p-6">
                  <div className="flex gap-4">
                    {/* Date Badge */}
                    <div className="flex flex-col items-center justify-center w-16 sm:w-20 bg-secondary rounded-xl py-2 flex-shrink-0">
                      <span className="font-display font-bold text-xl text-primary">
                        {event.date}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {event.month}
                      </span>
                    </div>

                    {/* Event Details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h3 className="font-semibold text-sm sm:text-base group-hover:text-primary transition-colors line-clamp-2">
                          {event.title}
                        </h3>
                        <Badge
                          className={`text-xs flex-shrink-0 ${typeColors[event.type as keyof typeof typeColors]}`}
                        >
                          {typeLabels[event.type as keyof typeof typeLabels]}
                        </Badge>
                      </div>
                      <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {event.time}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {event.location}
                        </span>
                      </div>
                    </div>

                    {/* Arrow */}
                    <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all flex-shrink-0 self-center hidden sm:block" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};