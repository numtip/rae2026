import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center max-w-md mx-auto px-4">
        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
          <span className="text-3xl font-bold text-primary">404</span>
        </div>
        <h1 className="text-2xl font-bold mb-2">ไม่พบหน้าที่ค้นหา</h1>
        <p className="text-muted-foreground mb-6">
          หน้าที่คุณกำลังค้นหาไม่มีอยู่ในระบบ
        </p>
        <Link href="/">
          <Button className="bg-primary hover:bg-primary/90">
            กลับหน้าหลัก
          </Button>
        </Link>
      </div>
    </div>
  );
}