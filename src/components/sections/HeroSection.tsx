import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";

export const HeroSection = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-br from-white via-secondary/30 to-secondary/50 pt-20">
      {/* Decorative Geometric Pattern */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] opacity-[0.03]">
          <svg viewBox="0 0 400 400" className="w-full h-full">
            <circle cx="200" cy="200" r="180" fill="none" stroke="currentColor" strokeWidth="1"/>
            <circle cx="200" cy="200" r="140" fill="none" stroke="currentColor" strokeWidth="1"/>
            <circle cx="200" cy="200" r="100" fill="none" stroke="currentColor" strokeWidth="1"/>
            <line x1="20" y1="200" x2="380" y2="200" stroke="currentColor" strokeWidth="1"/>
            <line x1="200" y1="20" x2="200" y2="380" stroke="currentColor" strokeWidth="1"/>
          </svg>
        </div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] opacity-[0.02]">
          <svg viewBox="0 0 400 400" className="w-full h-full">
            <rect x="50" y="50" width="300" height="300" fill="none" stroke="currentColor" strokeWidth="1"/>
            <rect x="100" y="100" width="200" height="200" fill="none" stroke="currentColor" strokeWidth="1"/>
          </svg>
        </div>
      </div>

      {/* Accent Line */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-accent to-primary" />

      <div className="container-width relative z-10 py-16 lg:py-24">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div className="lg:col-span-7 max-w-2xl">
            {/* Label */}
            <div className="inline-flex items-center gap-3 mb-8 animate-fade-in-up">
              <div className="w-12 h-px bg-primary" />
              <span className="text-sm font-medium tracking-widest uppercase text-primary/80">
                สถาบันการศึกษาชั้นนำ
              </span>
            </div>

            {/* Headline */}
            <h1 className="heading-display text-4xl sm:text-5xl lg:text-6xl mb-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              มหาวิทยาลัย<br />
              <span className="text-primary">แม่โจ้</span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg sm:text-xl text-muted-foreground mb-8 leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              มุ่งมั่นสร้างองค์ความรู้ พัฒนานวัตกรรม 
              และผลิตบัณฑิตที่มีคุณภาพเพื่อการพัฒนาที่ยั่งยืนของสังคมไทย
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-base">
                สำรวจหลักสูตร
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="text-base border-primary text-primary hover:bg-primary hover:text-white">
                รับสมัครนักศึกษา
              </Button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="lg:col-span-5">
            <div className="grid grid-cols-2 gap-4 lg:gap-6 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              <div className="card-surface p-6 text-center">
                <p className="text-3xl lg:text-4xl font-bold text-primary mb-1">80+</p>
                <p className="text-sm text-muted-foreground">ปีแห่งความเป็นเลิศ</p>
              </div>
              <div className="card-surface p-6 text-center">
                <p className="text-3xl lg:text-4xl font-bold text-primary mb-1">15K+</p>
                <p className="text-sm text-muted-foreground">นักศึกษา</p>
              </div>
              <div className="card-surface p-6 text-center">
                <p className="text-3xl lg:text-4xl font-bold text-primary mb-1">86</p>
                <p className="text-sm text-muted-foreground">หลักสูตร</p>
              </div>
              <div className="card-surface p-6 text-center">
                <p className="text-3xl lg:text-4xl font-bold text-primary mb-1">500+</p>
                <p className="text-sm text-muted-foreground">โครงการวิจัย</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};