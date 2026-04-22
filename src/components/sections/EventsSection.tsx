import { Calendar, Clock, MapPin, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const events = [
  { date: "25", month: "ม.ค.", title: "วันเปิดสอนภาคการศึกษาที่ 2", time: "08:00 น.", location: "อาคารอำนวยการ", type: "academic" },
  { date: "28", month: "ม.ค.", title: "งานรับนักศึกษาใหม่ Orientation", time: "09:00 น.", location: "สถานการณ์จำลอง", type: "event" },
  { date: "1-3", month: "ก.พ.", title: "การประชุมวิชาการระดับชาติ", time: "08:00 น.", location: "ศูนย์ประชุมนานาชาติ", type: "conference" },
  { date: "15", month: "ก.พ.", title: "Career Fair 2568", time: "10:00 น.", location: "อาคารพะเยาดี", type: "career" },
];

const typeColors: Record<string, string> = {
  academic: "bg-primary/10 text-primary",
  event: "bg-purple-500/10 text-purple-600",
  conference: "bg-emerald-500/10 text-emerald-600",
  career: "bg-amber-500/10 text-amber-600",
};

const typeLabels: Record<string, string> = {
  academic: "วิชาการ",
  event: "กิจกรรม",
  conference: "ประชุมวิชาการ",
  career: "อาชีพ",
};

export const EventsSection = () => {
  return (
    <section id="events" className="section-padding bg-secondary/40">
      <div className="container-width">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <div>
            <p className="section-label">ปฏิทินกิจกรรม</p>
            <h2 className="heading-section text-2xl sm:text-3xl">
              กิจกรรมและงานต่อไป
            </h2>
          </div>
          <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white self-start">
            ปฏิทินทั้งหมด
          </Button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Mini Calendar */}
          <Card className="card-surface">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-semibold text-lg">มกราคม 2568</h3>
                <div className="flex gap-1">
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <div className="grid grid-cols-7 gap-1 text-center text-xs mb-4">
                {["อา", "จ", "อ", "พ", "พฤ", "ศ", "ส"].map((day) => (
                  <div key={day} className="text-muted-foreground py-2 font-medium">{day}</div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1 text-center text-sm">
                <div className="aspect-square" />
                {Array.from({ length: 31 }).map((_, i) => (
                  <div
                    key={i + 1}
                    className={`aspect-square flex items-center justify-center rounded-lg ${
                      [25, 28].includes(i + 1)
                        ? "bg-primary text-white font-medium"
                        : "hover:bg-secondary cursor-pointer"
                    }`}
                  >
                    {i + 1}
                  </div>
                ))}
              </div>
            </div>
          </Card>

          {/* Event List */}
          <div className="lg:col-span-2 space-y-4">
            {events.map((event, index) => (
              <Card key={index} className="card-surface overflow-hidden group">
                <div className="p-5 flex gap-5">
                  <div className="w-16 sm:w-20 flex-shrink-0 bg-secondary rounded-xl py-3 text-center">
                    <p className="font-bold text-lg text-primary">{event.date}</p>
                    <p className="text-xs text-muted-foreground">{event.month}</p>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="font-semibold text-sm sm:text-base group-hover:text-primary transition-colors">
                        {event.title}
                      </h3>
                      <Badge className={`text-xs flex-shrink-0 ${typeColors[event.type]}`}>
                        {typeLabels[event.type]}
                      </Badge>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{event.time}</span>
                      <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{event.location}</span>
                    </div>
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