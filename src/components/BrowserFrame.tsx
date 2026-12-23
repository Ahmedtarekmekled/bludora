import { LockKeyhole } from "lucide-react";

interface BrowserFrameProps {
  src: string;
  thumb?: string;
  alt: string;
  url: string;
  eager?: boolean;
  className?: string;
  sizes?: string;
}

export default function BrowserFrame({ src, thumb, alt, url, eager, className = "", sizes }: BrowserFrameProps) {
  const host = url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
  return (
    <div className={`project-window overflow-hidden rounded-lg border border-white/10 bg-[#10163c] ${className}`}>
      <div aria-hidden="true" className="relative flex h-7 items-center justify-center border-b border-white/10 bg-[#10163c] px-9 sm:h-9">
        <span className="absolute left-2.5 flex gap-[3px] sm:left-3 sm:gap-1">
          {[0, 1, 2].map(i => <span key={i} className="h-[5px] w-[5px] rounded-full bg-white/25 sm:h-1.5 sm:w-1.5" />)}
        </span>
        <span className="flex min-w-0 items-center gap-1.5 text-[10px] font-medium text-muted sm:text-[11px]">
          <LockKeyhole size={10} aria-hidden="true" /><span className="truncate">{host}</span>
        </span>
      </div>
      <img src={src} srcSet={thumb ? `${thumb} 720w, ${src} 1600w` : undefined} sizes={sizes} alt={alt}
        width={1600} height={1000} loading={eager ? "eager" : "lazy"} decoding="async"
        className="block aspect-[16/10] w-full object-cover object-top" />
    </div>
  );
}
