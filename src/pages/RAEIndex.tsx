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
import { RAELanguageProvider, useRAELanguage } from "@/context/RAELanguageContext";

// Inner component that uses the language context
function RAEIndexContent() {
  const { lang, t } = useRAELanguage();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <RAEHeader 
        lang={lang}
        content={{
          nav: t.nav,
          subtitle: t.subtitle,
          login: lang === 'th' ? 'เข้าสู่ระบบ' : 'Sign In'
        }}
      />

      {/* Main Content */}
      <main className="flex-1">
        <RAEHeroSection 
          lang={lang}
          content={{
            tagline: t.tagline,
            hero: t.hero,
            stats: t.stats,
            actions: {
              accessSystem: lang === 'th' ? 'เข้าใช้งานระบบ' : 'Access System',
              userManual: lang === 'th' ? 'คู่มือการใช้งาน' : 'User Manual'
            }
          }}
          stats={{
            projects: t.stats.projects,
            publications: t.stats.publications,
            researchers: t.stats.researchers,
            budget: t.stats.budget
          }}
        />

        <RAEAboutSection 
          lang={lang}
          content={t.about}
        />

        <RAEServicesSection 
          lang={lang}
          content={t.services}
        />

        <RAEWorkflowSection 
          content={t.workflow}
        />

        <RAENewsSection 
          lang={lang}
          content={{
            ...t.news,
            viewAll: lang === 'th' ? 'ดูทั้งหมด' : 'View All',
            readMore: lang === 'th' ? 'อ่านเพิ่มเติม' : 'Read more'
          }}
        />

        <RAEContactSection 
          lang={lang}
          content={{
            ...t.contact,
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
          copyright: t.footer.copyright,
          privacy: lang === 'th' ? 'นโยบายความเป็นส่วนตัว' : 'Privacy Policy',
          terms: lang === 'th' ? 'ข้อกำหนดการใช้งาน' : 'Terms of Use'
        }}
      />
    </div>
  );
}

// Main export with provider wrapper
export default function RAEIndex() {
  return (
    <RAELanguageProvider>
      <RAEIndexContent />
    </RAELanguageProvider>
  );
}