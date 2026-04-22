import { Target, Lightbulb, Globe, Award } from "lucide-react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const highlights = [
  {
    icon: Target,
    title: "พันธกิจ",
    description: "ผลิตบัณฑิตที่มีคุณภาพ วิจัยสร้างองค์ความรู้ บริการวิชาการแก่สังคม อนุรักษ์ทรัพยากรธรรมชาติ",
  },
  {
    icon: Lightbulb,
    title: "วิสัยทัศน์",
    description: "เป็นมหาวิทยาลัยชั้นนำด้านการเกษตรและทรัพยากรธรรมชาติ ติดอันดับ Top 500 ของโลก",
  },
  {
    icon: Globe,
    title: "ค่านิยม",
    description: "คุณภาพ นวัตกรรม ความซื่อสัตย์ การบริการ และการอยู่ร่วมกับธรรมชาติอย่างสมดุล",
  },
  {
    icon: Award,
    title: "ความสำเร็จ",
    description: "มหาวิทยาลัยเกษตรกรรมยอดเยี่ยมอันดับ 1 ของประเทศ และติด Top 50 ในเอเชีย",
  },
];

export const MissionSection = () => {
  return (
    <section id="about" className="section-padding bg-white">
      <div className="container-width">
        {/* Header */}
        <div className="max-w-2xl mb-12">
          <p className="section-label">เกี่ยวกับเรา</p>
          <h2 className="heading-section text-2xl sm:text-3xl mb-4">
            พันธกิจและวิสัยทัศน์
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            มหาวิทยาลัยแม่โจ้ ก่อตั้งเมื่อปี พ.ศ. 2487 เป็นสถาบันการศึกษาระดับอุดมศึกษา
            ที่มุ่งเน้นการวิจัยและการบริการวิชาการเพื่อการพัฒนาที่ยั่งยืน
          </p>
        </div>

        {/* Highlight Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item) => (
            <Card key={item.title} className="card-surface p-6 group hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                <item.icon className="h-6 w-6 text-primary group-hover:text-white" />
              </div>
              <h3 className="font-semibold text-lg mb-3">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </Card>
          ))}
        </div>

        {/* Quote Banner */}
        <div className="mt-16 bg-primary text-white rounded-2xl p-8 lg:p-12">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-xl lg:text-2xl font-medium leading-relaxed mb-4">
              "การศึกษาคือรากฐานของชาติ<br />
              การวิจัยคือเส้นทางสู่อนาคต"
            </p>
            <p className="text-white/70 text-sm">— สโลแกนมหาวิทยาลัยแม่โจ้</p>
          </div>
        </div>
      </div>
    </section>
  );
};