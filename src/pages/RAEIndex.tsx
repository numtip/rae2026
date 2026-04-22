"use client";

import { GraduationCap, FileText, Users, FlaskConical, BookOpen, Award, Search, Bell, Settings, Database, ChartBar, FileSearch, ClipboardList, Calendar, ExternalLink, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, BookMarked, Users2, Lightbulb, Globe, CheckCircle } from "lucide-react";

const raeContent = {
  th: {
    pageName: "ระบบบริหารงานวิจัย",
    pageNameShort: "RAE",
    tagline: "ระบบสารสนเทศเพื่อการบริหารจัดการงานวิจัยและนวัตกรรม",
    subtitle: "มหาวิทยาลัยแม่โจ้",
    
    nav: {
      home: "หน้าหลัก",
      about: "เกี่ยวกับระบบ",
      services: "บริการ",
      research: "ผลงานวิจัย",
      news: "ข่าวสาร",
      contact: "ติดต่อ",
    },
    
    hero: {
      title: "ระบบบริหารงานวิจัย",
      titleHighlight: "และนวัตกรรม",
      subtitle: "เครื่องมือบริหารจัดการงานวิจัยและนวัตกรรมของมหาวิทยาลัยแม่โจ้ สำหรับนักวิจัย ผู้บริหาร และผู้เกี่ยวข้อง",
      features: "ครบวงจร",
    },
    
    about: {
      sectionLabel: "เกี่ยวกับระบบ",
      title: "ระบบ RAE คืออะไร?",
      description: "ระบบบริหารงานวิจัยและนวัตกรรม (Research Administration and Evaluation System) เป็นระบบสารสนเทศที่พัฒนาขึ้นเพื่อรองรับการบริหารจัดการงานวิจัยของมหาวิทยาลัยแม่โจ้ ตั้งแต่การลงทะเบียนโครงการ ติดตามความก้าวหน้า จนถึงการประเมินผลและเผยแพร่ผลงาน",
      purpose: "วัตถุประสงค์",
      purposes: [
        "เพื่อรวบรวมข้อมูลงานวิจัยและนวัตกรรมให้เป็นระบบ",
        "เพื่ออำนวยความสะดวกในการติดตามและประเมินผลโครงการ",
        "เพื่อสนับสนุนการตัดสินใจของผู้บริหารด้วยข้อมูลที่ถูกต้อง",
        "เพื่อเผยแพร่ผลงานวิจัยสู่สาธารณะ",
      ],
    },
    
    stats: {
      researchers: "นักวิจัย",
      projects: "โครงการ",
      publications: "ผลงานตีพิมพ์",
      budget: "งบวิจัย(ล้าน)",
    },
    
    services: {
      sectionLabel: "บริการ",
      title: "บริการของระบบ",
      items: [
        { 
          title: "ลงทะเบียนโครงการ", 
          desc: "ยื่นข้อเสนอโครงการวิจัยใหม่",
          icon: FileText 
        },
        { 
          title: "ติดตามโครงการ", 
          desc: "รายงานความก้าวหน้าและสถานะโครงการ",
          icon: ChartBar 
        },
        { 
          title: "ฐานข้อมูลนักวิจัย", 
          desc: "ข้อมูลนักวิจัยและความเชี่ยวชาญ",
          icon: Users2 
        },
        { 
          title: "ค้นหาผลงาน", 
          desc: "สืบค้นผลงานวิจัยและนวัตกรรม",
          icon: Search 
        },
        { 
          title: "ประเมินโครงการ", 
          desc: "ระบบประเมินและให้คะแนนโครงการ",
          icon: ClipboardList 
        },
        { 
          title: "รายงานสถิติ", 
          desc: "รายงานผลการดำเนินงานและสถิติ",
          icon: Database 
        },
      ],
    },
    
    workflow: {
      sectionLabel: "กระบวนการ",
      title: "ขั้นตอนการทำงาน",
      steps: [
        { num: "01", title: "ยื่นข้อเสนอโครงการ", desc: "นักวิจัยสร้างข้อเสนอโครงการผ่านระบบ" },
        { num: "02", title: "พิจารณาอนุมัติ", desc: "ผู้ที่เกี่ยวข้องพิจารณาและอนุมัติโครงการ" },
        { num: "03", title: "ดำเนินโครงการ", desc: "นักวิจัยเริ่มดำเนินงานตามแผน" },
        { num: "04", title: "รายงานผล", desc: "ส่งรายงานความก้าวหน้าและรายงานสิ้นสุด" },
        { num: "05", title: "เผยแพร่ผลงาน", desc: "เผยแพร่ผลงานสู่สาธารณะผ่านฐานข้อมูล" },
      ],
    },
    
    news: {
      sectionLabel: "ข่าวสาร",
      title: "ข่าวประชาสัมพันธ์",
      items: [
        {
          title: "เปิดรับข้อเสนอโครงการวิจัย ประจำปี 2568",
          date: "15 ม.ค. 2568",
          category: "ประกาศ"
        },
        {
          title: "การประชุมเชิงปฏิบัติการ การใช้งานระบบ RAE",
          date: "10 ม.ค. 2568",
          category: "กิจกรรม"
        },
        {
          title: "ผลการประเมินโครงการวิจัย ภาคการศึกษาที่ 2/2567",
          date: "5 ม.ค. 2568",
          category: "ผลการดำเนินงาน"
        },
      ],
    },
    
    contact: {
      sectionLabel: "ติดต่อ",
      title: "ติดต่อสอบถาม",
      unit: "กองบริหารงานวิจัย",
      position: "ชั้น 4 อาคารอำนวยการ",
      phone: "053-006-200 ต่อ 4501-4503",
      email: "rae@maejo.ac.th",
      hours: "จันทร์ - ศุกร์ 08.30 - 16.30 น.",
    },
    
    footer: {
      description: "ระบบบริหารงานวิจัยและนวัตกรรม มหาวิทยาลัยแม่โจ้",
      copyright: "© 2568 มหาวิทยาลัยแม่โจ้. สงวนลิขสิทธิ์.",
    },
  },
  en: {
    pageName: "Research Administration System",
    pageNameShort: "RAE",
    tagline: "Information System for Research and Innovation Management",
    subtitle: "Maejo University",
    
    nav: {
      home: "Home",
      about: "About",
      services: "Services",
      research: "Research",
      news: "News",
      contact: "Contact",
    },
    
    hero: {
      title: "Research Administration",
      titleHighlight: "and Innovation System",
      subtitle: "A comprehensive tool for managing research and innovation at Maejo University for researchers, administrators, and stakeholders",
      features: "Complete",
    },
    
    about: {
      sectionLabel: "About",
      title: "What is RAE System?",
      description: "The Research Administration and Evaluation System (RAE) is an information system developed to support research management at Maejo University, from project registration and progress tracking to evaluation and publication.",
      purpose: "Objectives",
      purposes: [
        "To organize research and innovation data systematically",
        "To facilitate project tracking and evaluation",
        "To support management decision-making with accurate data",
        "To disseminate research outputs to the public",
      ],
    },
    
    stats: {
      researchers: "Researchers",
      projects: "Projects",
      publications: "Publications",
      budget: "Budget(M)",
    },
    
    services: {
      sectionLabel: "Services",
      title: "System Services",
      items: [
        { 
          title: "Project Registration", 
          desc: "Submit new research proposals",
          icon: FileText 
        },
        { 
          title: "Project Tracking", 
          desc: "Report progress and project status",
          icon: ChartBar 
        },
        { 
          title: "Researcher Database", 
          desc: "Researcher profiles and expertise",
          icon: Users2 
        },
        { 
          title: "Search Outputs", 
          desc: "Search research and innovation outputs",
          icon: Search 
        },
        { 
          title: "Project Evaluation", 
          desc: "Evaluation and scoring system",
          icon: ClipboardList 
        },
        { 
          title: "Statistical Reports", 
          desc: "Performance reports and statistics",
          icon: Database 
        },
      ],
    },
    
    workflow: {
      sectionLabel: "Process",
      title: "Workflow Steps",
      steps: [
        { num: "01", title: "Submit Proposal", desc: "Researcher creates proposal through system" },
        { num: "02", title: "Review & Approve", desc: "Stakeholders review and approve projects" },
        { num: "03", title: "Execute Project", desc: "Researcher starts work according to plan" },
        { num: "04", title: "Report Results", desc: "Submit progress and final reports" },
        { num: "05", title: "Publish Outputs", desc: "Publish results through database" },
      ],
    },
    
    news: {
      sectionLabel: "News",
      title: "Announcements",
      items: [
        {
          title: "Open for Research Proposals 2025",
          date: "Jan 15, 2025",
          category: "Announcement"
        },
        {
          title: "RAE System Workshop Training",
          date: "Jan 10, 2025",
          category: "Event"
        },
        {
          title: "Research Project Evaluation Results Term 2/2024",
          date: "Jan 5, 2025",
          category: "Performance"
        },
      ],
    },
    
    contact: {
      sectionLabel: "Contact",
      title: "Contact Us",
      unit: "Research Administration Division",
      position: "4th Floor, Administration Building",
      phone: "053-006-200 ext. 4501-4503",
      email: "rae@maejo.ac.th",
      hours: "Monday - Friday 08.30 - 16.30",
    },
    
    footer: {
      description: "Research Administration and Innovation System, Maejo University",
      copyright: "© 2025 Maejo University. All rights reserved.",
    },
  },
};

type Language = 'th' | 'en';

export default function RAEIndex() {
  const [lang, setLang] = useState<Language>('th');
  const t = raeContent[lang];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-white font-bold text-lg">M</span>
              </div>
              <div>
                <span className="font-semibold text-sm block text-foreground">ระบบ RAE</span>
                <span className="text-xs text-muted-foreground">{t.subtitle}</span>
              </div>
            </div>

            {/* Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {Object.entries(t.nav).map(([key, label]) => (
                <a
                  key={key}
                  href={`#${key}`}
                  className="px-3 py-2 text-sm font-medium text-foreground/80 hover:text-primary hover:bg-secondary/50 rounded-md transition-colors"
                >
                  {label}
                </a>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <Button 
                variant={lang === 'th' ? "default" : "outline"} 
                size="sm"
                onClick={() => setLang('th')}
                className={lang === 'th' ? "bg-primary" : "border-primary text-primary"}
              >
                TH
              </Button>
              <Button 
                variant={lang === 'en' ? "default" : "outline"} 
                size="sm"
                onClick={() => setLang('en')}
                className={lang === 'en' ? "bg-primary" : "border-primary text-primary"}
              >
                EN
              </Button>
              <Button size="sm" className="bg-primary hover:bg-primary/90">
                {lang === 'th' ? 'เข้าสู่ระบบ' : 'Sign In'}
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-24 pb-16 lg:pt-32 lg:pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[hsl(152_45%_25%)] via-[hsl(152_45%_22%)] to-[hsl(160_20%_12%)]" />
        <div className="absolute inset-0 opacity-[0.03]">
          <svg viewBox="0 0 400 400" className="w-full h-full">
            <circle cx="200" cy="200" r="180" fill="none" stroke="white" strokeWidth="1"/>
            <circle cx="200" cy="200" r="140" fill="none" stroke="white" strokeWidth="1"/>
            <circle cx="200" cy="200" r="100" fill="none" stroke="white" strokeWidth="1"/>
          </svg>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-px bg-[hsl(45_92%_55%)]" />
                <span className="text-sm font-medium tracking-widest uppercase text-white/60">
                  {t.tagline}
                </span>
              </div>
              
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
                {t.hero.title}<br />
                <span className="text-[hsl(45_92%_55%)]">{t.hero.titleHighlight}</span>
              </h1>
              
              <p className="text-base sm:text-lg text-white/70 mb-8 leading-relaxed max-w-lg">
                {t.hero.subtitle}
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3">
                <Button size="lg" className="bg-[hsl(45_92%_55%)] hover:bg-[hsl(45_92%_50%)] text-foreground font-semibold">
                  {lang === 'th' ? 'เข้าใช้งานระบบ' : 'Access System'}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-2 border-white/30 text-white hover:bg-white hover:text-[hsl(152_45%_25%)]"
                >
                  {lang === 'th' ? 'คู่มือการใช้งาน' : 'User Manual'}
                </Button>
              </div>
            </div>
            
            {/* Stats Cards */}
            <div className="grid grid-cols-2 gap-3 lg:gap-4">
              <div className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-xl p-5 text-center">
                <p className="text-3xl lg:text-4xl font-bold text-white mb-1">476</p>
                <p className="text-sm text-white/60">{t.stats.projects}</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-xl p-5 text-center">
                <p className="text-3xl lg:text-4xl font-bold text-[hsl(45_92%_55%)] mb-1">785+</p>
                <p className="text-sm text-white/60">{t.stats.publications}</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-xl p-5 text-center">
                <p className="text-3xl lg:text-4xl font-bold text-white mb-1">890+</p>
                <p className="text-sm text-white/60">{t.stats.researchers}</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-xl p-5 text-center">
                <p className="text-3xl lg:text-4xl font-bold text-white mb-1">120+</p>
                <p className="text-sm text-white/60">{t.stats.budget}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 lg:py-24 bg-tinted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div>
              <p className="text-sm font-medium text-primary/70 mb-2 tracking-wider uppercase">{t.about.sectionLabel}</p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-6">
                {t.about.title}
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                {t.about.description}
              </p>
              <h3 className="font-semibold text-lg mb-4">{t.about.purpose}</h3>
              <ul className="space-y-3">
                {t.about.purposes.map((purpose, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-foreground/80">{purpose}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-sm border border-border/50">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-primary/5 rounded-xl">
                  <Award className="h-8 w-8 text-primary mx-auto mb-2" />
                  <p className="font-semibold">Top 100</p>
                  <p className="text-xs text-muted-foreground">ASEAN Research</p>
                </div>
                <div className="text-center p-4 bg-primary/5 rounded-xl">
                  <Lightbulb className="h-8 w-8 text-primary mx-auto mb-2" />
                  <p className="font-semibold">Innovation</p>
                  <p className="text-xs text-muted-foreground">Hub Center</p>
                </div>
                <div className="text-center p-4 bg-primary/5 rounded-xl">
                  <Globe className="h-8 w-8 text-primary mx-auto mb-2" />
                  <p className="font-semibold">International</p>
                  <p className="text-xs text-muted-foreground">Collaboration</p>
                </div>
                <div className="text-center p-4 bg-primary/5 rounded-xl">
                  <BookOpen className="h-8 w-8 text-primary mx-auto mb-2" />
                  <p className="font-semibold">Open Access</p>
                  <p className="text-xs text-muted-foreground">Knowledge</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center mb-10">
            <p className="text-sm font-medium text-primary/70 mb-2 tracking-wider uppercase">{t.services.sectionLabel}</p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground">
              {t.services.title}
            </h2>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {t.services.items.map((service, i) => {
              const IconComponent = service.icon;
              return (
                <div key={i} className="bg-background rounded-xl border border-border/50 p-5 text-center hover:border-primary/30 hover:shadow-md transition-all group">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary group-hover:text-white transition-all">
                    <IconComponent className="h-6 w-6 text-primary group-hover:text-white" />
                  </div>
                  <h3 className="font-semibold text-sm mb-2">{service.title}</h3>
                  <p className="text-xs text-muted-foreground">{service.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Workflow Section */}
      <section id="research" className="py-16 lg:py-24 bg-tinted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center mb-10">
            <p className="text-sm font-medium text-primary/70 mb-2 tracking-wider uppercase">{t.workflow.sectionLabel}</p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4">
              {t.workflow.title}
            </h2>
          </div>
          
          <div className="grid sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {t.workflow.steps.map((step, i) => (
              <div key={i} className="relative">
                <div className="bg-white rounded-xl border border-border/50 p-5 text-center">
                  <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center mx-auto mb-4 font-bold text-lg">
                    {step.num}
                  </div>
                  <h3 className="font-semibold text-sm mb-2">{step.title}</h3>
                  <p className="text-xs text-muted-foreground">{step.desc}</p>
                </div>
                {i < t.workflow.steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-2 w-4 h-0.5 bg-border" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* News Section */}
      <section id="news" className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
            <div>
              <p className="text-sm font-medium text-primary/70 mb-2 tracking-wider uppercase">{t.news.sectionLabel}</p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground">
                {t.news.title}
              </h2>
            </div>
            <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white self-start">
              {lang === 'th' ? 'ดูทั้งหมด' : 'View All'}
            </Button>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {t.news.items.map((item, i) => (
              <Card key={i} className="bg-background border border-border/50 overflow-hidden group hover:shadow-md transition-shadow">
                <div className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <Badge variant="secondary" className="text-xs">{item.category}</Badge>
                    <span className="text-xs text-muted-foreground">{item.date}</span>
                  </div>
                  <h3 className="font-medium text-sm leading-snug group-hover:text-primary transition-colors line-clamp-2">
                    {item.title}
                  </h3>
                </div>
                <div className="px-5 py-4 border-t bg-primary/5 flex justify-between items-center">
                  <span className="text-xs text-muted-foreground">{lang === 'th' ? 'อ่านเพิ่มเติม' : 'Read more'}</span>
                  <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 lg:py-24 bg-soft">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            <div>
              <p className="text-sm font-medium text-primary/70 mb-2 tracking-wider uppercase">{t.contact.sectionLabel}</p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-6">
                {t.contact.title}
              </h2>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Users className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{t.contact.unit}</p>
                    <p className="text-sm text-muted-foreground">{t.contact.position}</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Bell className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{lang === 'th' ? 'โทรศัพท์' : 'Phone'}</p>
                    <p className="text-sm text-muted-foreground">{t.contact.phone}</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Settings className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">E-mail</p>
                    <p className="text-sm text-muted-foreground">{t.contact.email}</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Calendar className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{lang === 'th' ? 'เวลาทำการ' : 'Working Hours'}</p>
                    <p className="text-sm text-muted-foreground">{t.contact.hours}</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-primary rounded-2xl p-6 lg:p-8 text-white">
              <h3 className="font-semibold text-lg mb-6">
                {lang === 'th' ? 'ลิงก์ที่เกี่ยวข้อง' : 'Related Links'}
              </h3>
              <div className="space-y-3">
                <a href="#" className="flex items-center justify-between p-3 rounded-lg bg-white/10 hover:bg-white/20 transition-colors">
                  <span className="text-sm">{lang === 'th' ? 'เว็บไซต์มหาวิทยาลัยแม่โจ้' : 'Maejo University Website'}</span>
                  <ExternalLink className="h-4 w-4 text-white/60" />
                </a>
                <a href="#" className="flex items-center justify-between p-3 rounded-lg bg-white/10 hover:bg-white/20 transition-colors">
                  <span className="text-sm">{lang === 'th' ? 'ระบบบริหารจัดการหลักสูตร' : 'Curriculum Management System'}</span>
                  <ExternalLink className="h-4 w-4 text-white/60" />
                </a>
                <a href="#" className="flex items-center justify-between p-3 rounded-lg bg-white/10 hover:bg-white/20 transition-colors">
                  <span className="text-sm">{lang === 'th' ? 'ฐานข้อมูลวิทยานิพนธ์' : 'Thesis Database'}</span>
                  <ExternalLink className="h-4 w-4 text-white/60" />
                </a>
                <a href="#" className="flex items-center justify-between p-3 rounded-lg bg-white/10 hover:bg-white/20 transition-colors">
                  <span className="text-sm">{lang === 'th' ? 'วารสารวิจัย' : 'Research Journal'}</span>
                  <ExternalLink className="h-4 w-4 text-white/60" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[hsl(160_20%_8%)] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                <span className="font-bold text-lg text-white">M</span>
              </div>
              <div>
                <span className="font-semibold text-sm block">ระบบ RAE</span>
                <span className="text-xs text-white/50">มหาวิทยาลัยแม่โจ้</span>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <a href="#" className="text-sm text-white/60 hover:text-white transition-colors">
                {lang === 'th' ? 'นโยบายความเป็นส่วนตัว' : 'Privacy Policy'}
              </a>
              <span className="text-white/20">|</span>
              <a href="#" className="text-sm text-white/60 hover:text-white transition-colors">
                {lang === 'th' ? 'ข้อกำหนดการใช้งาน' : 'Terms of Use'}
              </a>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/10 text-center">
            <p className="text-sm text-white/40">{t.footer.copyright}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Need to import useState
import { useState } from "react";