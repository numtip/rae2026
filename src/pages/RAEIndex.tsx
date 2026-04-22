"use client";

import { useState } from "react";
import { 
  RAEHeader, 
  RAEHeroSection, 
  RAEAboutSection, 
  RAEServicesSection, 
  RAEWorkflowSection,
  RAENewsSection,
  RAEContactSection,
  RAEFooter
} from "@/components/rae";
import { raeContent, type RAELanguage } from "@/content/rae-translations";

export default function RAEIndex() {
  const [lang, setLang] = useState<RAELanguage>('th');
  const content = raeContent[lang];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <RAEHeader 
        lang={lang} 
        setLang={setLang}
        content={{
          nav: content.nav,
          subtitle: content.subtitle,
          login: lang === 'th' ? 'เข้าสู่ระบบ' : 'Sign In'
        }}
      />

      {/* Main Content */}
      <main className="flex-1">
        <RAEHeroSection 
          lang={lang}
          content={{
            tagline: content.tagline,
            hero: content.hero,
            stats: content.stats,
            actions: {
              accessSystem: lang === 'th' ? 'เข้าใช้งานระบบ' : 'Access System',
              userManual: lang === 'th' ? 'คู่มือการใช้งาน' : 'User Manual'
            }
          }}
          stats={{
            projects: content.stats.projects,
            publications: content.stats.publications,
            researchers: content.stats.researchers,
            budget: content.stats.budget
          }}
        />

        <RAEAboutSection 
          lang={lang}
          content={content.about}
        />

        <RAEServicesSection 
          lang={lang}
          content={content.services}
        />

        <RAEWorkflowSection 
          content={content.workflow}
        />

        <RAENewsSection 
          lang={lang}
          content={{
            ...content.news,
            viewAll: lang === 'th' ? 'ดูทั้งหมด' : 'View All',
            readMore: lang === 'th' ? 'อ่านเพิ่มเติม' : 'Read more'
          }}
        />

        <RAEContactSection 
          lang={lang}
          content={{
            ...content.contact,
            relatedLinks: lang === 'th' ? 'ลิงก์ที่เกี่ยวข้อง' : 'Related Links'
          }}
          links={{
            mjuWebsite: lang === 'th' ? 'เว็บไซต์มหาวิทยาลัยแม่โจ้' : 'Maejo University Website',
            curriculum: lang === 'th' ? 'ระบบบริหารจัดการหลักสูตร' : 'Curriculum Management System',
            thesis: lang === 'th' ? 'ฐานข้อมูลวิทยานิพนธ์' : 'Thesis Database',
            journal: lang === 'th' ? 'วารสารวิจัย' : 'Research Journal'
          }}
        />
      </main>

      {/* Footer */}
      <RAEFooter 
        lang={lang}
        content={{
          copyright: content.footer.copyright,
          privacy: lang === 'th' ? 'นโยบายความเป็นส่วนตัว' : 'Privacy Policy',
          terms: lang === 'th' ? 'ข้อกำหนดการใช้งาน' : 'Terms of Use'
        }}
      />
    </div>
  );
}