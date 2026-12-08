import { useState } from 'react';

export const DHARIGA_LOGO_SRC = '/assets/aistudio/Logo__2___1__51424d8d.png';

interface BrandLogoProps {
  className?: string;
}

export function BrandLogo({ className = 'w-[38px] h-[32px]' }: BrandLogoProps) {
  return (
    <span
      className={`relative inline-block overflow-hidden shrink-0 ${className}`}
      aria-hidden="true"
    >
      <img
        src={DHARIGA_LOGO_SRC}
        alt="DHARIGA emblem"
        className="absolute max-w-none w-[240%] h-auto aspect-square left-[-70%] top-[-54%] mix-blend-multiply select-none pointer-events-none"
      />
    </span>
  );
}

interface ProductImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
}

export function ProductImage({ src, alt, title, className = '' }: ProductImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F2ECE3] via-[#FAF8F5] to-[#EAE0D1] p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <BrandLogo className="w-8 h-8 mb-2 opacity-80" />
        <span className="font-serif text-xs text-[#6B1D2F] tracking-wide">
          {title || 'DHARIGA'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
