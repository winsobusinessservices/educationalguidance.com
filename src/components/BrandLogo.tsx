interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  subtitle?: string;
}

const SIZE_MAP = {
  sm: 'h-9 w-9',
  md: 'h-11 w-11',
  lg: 'h-14 w-14',
};

/**
 * Official Educational Guidance circular emblem logo.
 * Rendered from /logo.png (512x512 transparent RGBA).
 */
export function BrandLogo({ size = 'md', showText = true, subtitle }: BrandLogoProps) {
  return (
    <div className="flex items-center gap-3">
      <img
        src="/logo.png"
        alt="Educational Guidance logo"
        className={`${SIZE_MAP[size]} shrink-0 rounded-full object-contain drop-shadow-xs`}
      />
      {showText && (
        <div className="min-w-0 leading-tight">
          <div className="truncate font-heading text-sm font-bold tracking-tight text-ink sm:text-[15px]">
            Educational Guidance
          </div>
          {subtitle && (
            <div className="truncate text-[11px] font-medium text-ink-subtle">{subtitle}</div>
          )}
        </div>
      )}
    </div>
  );
}
