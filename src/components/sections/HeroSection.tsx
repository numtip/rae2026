import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";

export const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-background via-background to-secondary/30">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl" />

      <div className="container-width relative z-10 py-32 lg:py-40">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div className="max-w-xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-sm font-medium mb-8 animate-fade-in-up">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              Research • Innovation • Service
            </div>

            {/* Headline */}
            <h1 className="heading-display text-4xl sm:text-5xl lg:text-6xl mb-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              มหาวิทยาลัยแม่โจ้
              <span className="block text-primary">
                วิจัยเพื่ออนาคต
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg sm:text-xl text-muted-foreground mb-8 leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              สถาบันการศึกษาชั้นนำด้านการวิจัยและนวัตกรรม 
              มุ่งเน้นการพัฒนาองค์ความรู้เพื่อสังคมที่ยั่งยืน
              ด้วยกำลังคนคุณภาพและเทคโนโลยีทันสมัย
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
              <Button size="lg" className="text-base group">
                สำรวจหลักสูตร
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline" className="text-base group">
                <Play className="mr-2 h-4 w-4" />
                ชมวิดีโอแนะนำ
              </Button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-border animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              <div>
                <p className="font-display font-bold text-2xl sm:text-3xl text-primary">80+</p>
                <p className="text-sm text-muted-foreground">ปีแห่งความเป็นเลิศ</p>
              </div>
              <div>
                <p className="font-display font-bold text-2xl sm:text-3xl text-primary">15K+</p>
                <p className="text-sm text-muted-foreground">นักศึกษา</p>
              </div>
              <div>
                <p className="font-display font-bold text-2xl sm:text-3xl text-primary">500+</p>
                <p className="text-sm text-muted-foreground">โครงการวิจัย</p>
              </div>
            </div>
          </div>

          {/* Visual */}
          <div className="relative hidden lg:block">
            <div className="relative aspect-square max-w-md mx-auto">
              {/* Main Image Placeholder */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/20 to-accent/20 overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-32 h-32 mx-auto mb-6 rounded-2xl bg-primary/10 flex items-center justify-center">
                      <span className="text-6xl">🎓</span>
                    </div>
                    <p className="text-muted-foreground/60 text-sm">Campus Image</p>
                  </div>
                </div>
              </div>

              {/* Floating Card 1 */}
              <div className="absolute -left-8 top-1/4 bg-background rounded-2xl shadow-xl p-4 animate-float" style={{ animationDelay: '0s' }}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-xl">📚</span>
                  </div>
                  <div>
                    <p className="font-semibold text-sm">ห้องสมุดกลาง</p>
                    <p className="text-xs text-muted-foreground">เปิด 24 ชม.</p>
                  </div>
                </div>
              </div>

              {/* Floating Card 2 */}
              <div className="absolute -right-4 bottom-1/4 bg-background rounded-2xl shadow-xl p-4 animate-float" style={{ animationDelay: '2s' }}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                    <span className="text-xl">🏆</span>
                  </div>
                  <div>
                    <p className="font-semibold text-sm">อันดับ A</p>
                    <p className="text-xs text-muted-foreground">มหาวิทยาลัยยอดเยี่ยม</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};