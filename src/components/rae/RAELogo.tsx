"use client";

interface RAELogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  subtitle?: string;
}

export function RAELogo({ size = 'md', showText = true, subtitle }: RAELogoProps) {
  const sizeClasses = {
    sm: 'w-8 h-8 text-sm',
    md: 'w-10 h-10 text-lg',
    lg: 'w-12 h-12 text-xl',
  };

  const textSizeClasses = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base',
  };

  return (
    <div className="flex items-center gap-2.5">
      <div className={`${sizeClasses[size]} rounded-lg bg-primary flex items-center justify-center`}>
        <span className="text-white font-bold" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
          R
        </span>
      </div>
      {showText && (
        <div>
          <span className={`block font-semibold ${textSizeClasses[size]} tracking-tight`}>
            ระบบ RAE
          </span>
          {subtitle && (
            <span className={`block text-muted-foreground ${size === 'sm' ? 'text-[10px]' : 'text-xs'}`}>
              {subtitle}
            </span>
          )}
        </div>
      )}
    </div>
  );
}