import { Metadata } from "next";

export const metadata: Metadata = {
  title: "ระบบบริหารงานวิจัยและนวัตกรรม | มหาวิทยาลัยแม่โจ้",
  description: "ระบบสารสนเทศเพื่อการบริหารจัดการงานวิจัยและนวัตกรรม มหาวิทยาลัยแม่โจ้",
};

export default function RAELayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background">
      {children}
    </div>
  );
}