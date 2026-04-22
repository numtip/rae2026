"use client";

interface RAEFooterProps {
  lang: 'th' | 'en';
  content: {
    copyright: string;
    privacy: string;
    terms: string;
  };
}

export function RAEFooter({ lang, content }: RAEFooterProps) {
  return (
    <footer className="bg-[hsl(160_20%_8%)] text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
              <span className="font-bold text-lg text-white">M</span>
            </div>
            <div>
              <span className="font-semibold text-sm block">ระบบ RAE</span>
              <span className="text-xs text-white/50">มหาวิทยาลัยแม่โจ้</span>
            </div>
          </div>

          {/* Links */}
          <div className="flex items-center gap-4">
            <a href="#" className="text-sm text-white/60 hover:text-white transition-colors">
              {content.privacy}
            </a>
            <span className="text-white/20">|</span>
            <a href="#" className="text-sm text-white/60 hover:text-white transition-colors">
              {content.terms}
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-white/10 text-center">
          <p className="text-sm text-white/40">{content.copyright}</p>
        </div>
      </div>
    </footer>
  );
}