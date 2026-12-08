import { Search, ShoppingBag } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  bagCount: number;
  onLogoClick: () => void;
  onSearchClick: () => void;
  onBagClick: () => void;
}

export function Header({
  bagCount,
  onLogoClick,
  onSearchClick,
  onBagClick,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 h-14 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#222222]/8 px-4 flex items-center justify-between">
      <button
        type="button"
        onClick={onLogoClick}
        className="flex items-center gap-2 min-h-[44px] py-1 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B1D2F] rounded-lg"
        aria-label="DHARIGA Home"
      >
        <BrandLogo className="w-[38px] h-[32px] shrink-0" />
        <span className="font-serif text-[20px] font-semibold tracking-[0.15em] text-[#222222] leading-none whitespace-nowrap">
          DHARIGA
        </span>
      </button>

      <div className="flex items-center gap-0.5 shrink-0">
        <button
          type="button"
          onClick={onSearchClick}
          className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full text-[#222222] hover:bg-[#6B1D2F]/6 active:scale-95 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B1D2F]"
          aria-label="Search collection"
        >
          <Search className="w-[20px] h-[20px] stroke-[1.75]" />
        </button>

        <button
          type="button"
          onClick={onBagClick}
          className="relative min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full text-[#222222] hover:bg-[#6B1D2F]/6 active:scale-95 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B1D2F]"
          aria-label={`Shopping bag with ${bagCount} items`}
        >
          <ShoppingBag className="w-[20px] h-[20px] stroke-[1.75]" />
          {bagCount > 0 && (
            <span className="absolute top-1.5 right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#6B1D2F] text-[#FAF8F5] text-[10px] font-semibold tabular-nums flex items-center justify-center leading-none shadow-sm">
              {bagCount > 99 ? '99+' : bagCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
