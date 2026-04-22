import { Clock, MapPin } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/context/LanguageContext";

const eventsData = [
  {
    date: "25", month: 0,
    titleTh: "วันเปิดสอนภาคการศึกษาที่ 2",
    titleEn: "Semester 2 Opening Day",
    time: "08:00", location: "อาคารอำนวยการ", locationEn: "Administration Building",
    type: "academic"
  },
  {
    date: "28", month: 0,
    titleTh: "งานรับนักศึกษาใหม่ Orientation",
    titleEn: "New Student Orientation",
    time: "09:00", location: "สถานการณ์จำลอง", locationEn: "Simulation Center",
    type: "event"
  },
  {
    date: "1-3", month: 1,
    titleTh: "การประชุมวิชาการระดับชาติ",
    titleEn: "National Academic Conference",
    time: "08:00", location: "ศูนย์ประชุมนานาชาติ", locationEn: "International Convention Center",
    type: "conference"
  },
  {
    date: "15", month: 1,
    titleTh: "Career Fair 2568",
    titleEn: "Career Fair 2025",
    time: "10:00", location: "อาคารพะเยาดี", locationEn: "Pha Yao Dee Building",
    type: "career"
  },
];

const typeColors: Record<string, string> = {
  academic: "bg-primary/10 text-primary",
  event: "bg-purple-500/10 text-purple-600",
  conference: "bg-emerald-500/10 text-emerald-600",
  career: "bg-amber-500/10 text-amber-600",
};

export const EventsSection = () => {
  const { t, lang } = useLanguage();

  return (
    <section id="events" className="section-padding bg-secondary/40">
      <div className="container-width">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
          <div>
            <p className="section-label">{t.events.sectionLabel}</p>
            <h2 className="heading-section text-xl sm:text-2xl lg:text-3xl">
              {t.events.title}
            </h2>
          </div>
          <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white self-start text-sm">
            {t.actions.viewAll}
          </Button>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Mini Calendar */}
          <Card className="card-surface order-2 lg:order-1">
            <div className="p-5 lg:p-6">
              <h3 className="font-semibold mb-4 text-base lg:text-lg">
                {t.events.calendarTitle}
              </h3>
              <div className="grid grid-cols-7 gap-1 text-center text-xs mb-3">
                {t.events.days.map((day) => (
                  <div key={day} className="text-muted-foreground py-2 font-medium">{day}</div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1 text-center text-sm">
                <div className="aspect-square" />
                {Array.from({ length: 31 }).map((_, i) => (
                  <div
                    key={i + 1}
                    className={`aspect-square flex items-center justify-center rounded-lg text-xs sm:text-sm ${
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
          <div className="lg:col-span-2 space-y-4 order-1 lg:order-2">
            {eventsData.map((event, index) => (
              <Card key={index} className="card-surface overflow-hidden group">
                <div className="p-4 sm:p-5 flex gap-4 sm:gap-5">
                  <div className="w-16 sm:w-18 flex-shrink-0 bg-secondary rounded-lg py-2.5 text-center">
                    <p className="font-bold text-lg text-primary leading-tight">{event.date}</p>
                    <p className="text-xs text-muted-foreground">{t.months[event.month]}</p>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                      <h3 className="font-medium text-sm sm:text-base group-hover:text-primary transition-colors leading-tight">
                        {lang === 'th' ? event.titleTh : event.titleEn}
                      </h3>
                      <Badge className={`text-xs flex-shrink-0 ${typeColors[event.type]}`}>
                        {t.events.types[event.type as keyof typeof t.events.types]}
                      </Badge>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {event.time} {lang === 'th' ? 'น.' : ''}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {lang === 'th' ? event.location : event.locationEn}
                      </span>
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