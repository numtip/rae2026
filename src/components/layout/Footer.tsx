import { Facebook, Twitter, Youtube, Mail, Phone, MapPin } from "lucide-react";
import { Separator } from "@/components/ui/separator";

const quickLinks = [
  { label: "หน้าหลัก", href: "/" },
  { label: "เกี่ยวกับเรา", href: "#about" },
  { label: "หลักสูตร", href: "#programs" },
  { label: "งานวิจัย", href: "#research" },
  { label: "บริการวิชาการ", href: "#services" },
];

const services = [
  { label: "ระบบออนไลน์", href: "#" },
  { label: "ห้องสมุด", href: "#" },
  { label: "E-Mail", href: "#" },
  { label: "IT Support", href: "#" },
];

const knowledgeHub = [
  { label: "บทความวิชาการ", href: "#" },
  { label: "วิทยานิพนธ์", href: "#" },
  { label: "ฐานข้อมูลวิจัย", href: "#" },
  { label: "นิตยสาร", href: "#" },
];

export const Footer = () => {
  return (
    <footer className="bg-slate-900 text-background">
      {/* Main Footer */}
      <div className="container-width py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-display font-bold text-xl">
                  M
                </span>
              </div>
              <div>
                <span className="font-display font-bold text-xl tracking-tight">
                  RAE Maejo University
                </span>
                <span className="block text-sm text-muted-foreground/60">
                  มหาวิทยาลัยแม่โจ้
                </span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground/70 mb-6 leading-relaxed">
              มหาวิทยาลัยแม่โจ้ สถาบันการศึกษาระดับอุดมศึกษาที่มุ่งเน้นการวิจัย 
              และการบริการวิชาการเพื่อการพัฒนาที่ยั่งยืน
            </p>
            <div className="flex items-center gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-semibold text-lg mb-6">
              ลิงก์ด่วน
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground/70 hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-display font-semibold text-lg mb-6">
              บริการออนไลน์
            </h3>
            <ul className="space-y-3">
              {services.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground/70 hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display font-semibold text-lg mb-6">
              ติดต่อเรา
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 mt-0.5 flex-shrink-0 text-primary" />
                <span className="text-sm text-muted-foreground/70">
                  63 หมู่ 4 ตำบลแม่แอบ<br />
                  อำเภอเชียงใหม่<br />
                  จังหวัดเชียงใหม่ 50180
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 flex-shrink-0 text-primary" />
                <a
                  href="tel:+6653006200"
                  className="text-sm text-muted-foreground/70 hover:text-foreground transition-colors"
                >
                  053-006-200
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 flex-shrink-0 text-primary" />
                <a
                  href="mailto:info@maejo.ac.th"
                  className="text-sm text-muted-foreground/70 hover:text-foreground transition-colors"
                >
                  info@maejo.ac.th
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container-width py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground/60">
            <p>© 2024 มหาวิทยาลัยแม่โจ้. สงวนลิขสิทธิ์.</p>
            <div className="flex items-center gap-6">
              <a href="#" className="hover:text-foreground transition-colors">
                นโยบายความเป็นส่วนตัว
              </a>
              <a href="#" className="hover:text-foreground transition-colors">
                ข้อกำหนดการใช้งาน
              </a>
              <a href="#" className="hover:text-foreground transition-colors">
                Sitemap
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};