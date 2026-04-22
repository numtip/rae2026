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
    <footer className="bg-slate-900 text-white">
      {/* Top Bar */}
      <div className="bg-primary py-2">
        <div className="container-width">
          <div className="flex items-center justify-center gap-6 text-xs text-white/80">
            <a href="#" className="hover:text-white transition-colors">นโยบายความเป็นส่วนตัว</a>
            <span className="text-white/30">|</span>
            <a href="#" className="hover:text-white transition-colors">ข้อกำหนดการใช้งาน</a>
            <span className="text-white/30">|</span>
            <a href="#" className="hover:text-white transition-colors">Sitemap</a>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container-width py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center">
                <span className="font-bold text-xl" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>M</span>
              </div>
              <div>
                <span className="font-semibold text-lg block">มหาวิทยาลัยแม่โจ้</span>
                <span className="text-sm text-white/50">MAEJO UNIVERSITY</span>
              </div>
            </div>
            <p className="text-sm text-white/60 mb-6 leading-relaxed">
              สถาบันการศึกษาระดับอุดมศึกษาที่มุ่งเน้นการวิจัย 
              และการบริการวิชาการเพื่อการพัฒนาที่ยั่งยืน
            </p>
            <div className="flex items-center gap-3">
              <a href="#" className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider mb-5 text-white/80">ลิงก์ด่วน</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-white/60 hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider mb-5 text-white/80">บริการออนไลน์</h4>
            <ul className="space-y-3">
              {services.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-white/60 hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider mb-5 text-white/80">ติดต่อเรา</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 mt-1 flex-shrink-0 text-accent" />
                <span className="text-sm text-white/60">
                  63 หมู่ 4 ตำบลแม่แอบ อำเภอเชียงใหม่<br />จังหวัดเชียงใหม่ 50180
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 flex-shrink-0 text-accent" />
                <a href="tel:+6653006200" className="text-sm text-white/60 hover:text-white transition-colors">
                  053-006-200
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 flex-shrink-0 text-accent" />
                <a href="mailto:info@maejo.ac.th" className="text-sm text-white/60 hover:text-white transition-colors">
                  info@maejo.ac.th
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container-width py-5">
          <div className="flex flex-col md:flex-row items-center justify-center gap-2 text-xs text-white/40">
            <p>© 2567 มหาวิทยาลัยแม่โจ้. สงวนลิขสิทธิ์.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};