import { Heart, Package, ShoppingBag, Store } from 'lucide-react';
import { AppTab } from '../types';

interface BottomNavProps {
  activeTab: AppTab;
  savedCount: number;
  bagCount: number;
  ordersCount: number;
  onChangeTab: (tab: AppTab) => void;
}

export function BottomNav({
  activeTab,
  savedCount,
  bagCount,
  ordersCount,
  onChangeTab,
}: BottomNavProps) {
  const tabs: Array<{
    id: AppTab;
    label: string;
    icon: typeof Store;
    badge?: number;
  }> = [
    { id: 'shop', label: 'Shop', icon: Store },
    { id: 'saved', label: 'Saved', icon: Heart, badge: savedCount },
    { id: 'bag', label: 'Bag', icon: ShoppingBag, badge: bagCount },
    { id: 'orders', label: 'Orders', icon: Package, badge: ordersCount },
  ];

  return (
    <nav
      aria-label="Primary navigation"
      className="sticky bottom-0 z-30 h-[60px] bg-[#FAF8F5]/95 backdrop-blur-md border-t border-[#222222]/8 grid grid-cols-4 items-center px-1"
    >
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChangeTab(tab.id)}
            className={`relative h-full flex flex-col items-center justify-center gap-0.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#6B1D2F] ${
              isActive ? 'text-[#6B1D2F]' : 'text-[#222222]/55 hover:text-[#222222]'
            }`}
            aria-current={isActive ? 'page' : undefined}
          >
            <span className="relative flex items-center justify-center">
              <Icon
                className={`w-[20px] h-[20px] transition-transform ${
                  isActive ? 'stroke-[2.2]' : 'stroke-[1.7]'
                }`}
              />
              {tab.badge !== undefined && tab.badge > 0 && (
                <span
                  className={`absolute -top-1.5 -right-2.5 min-w-[16px] h-[16px] px-1 rounded-full text-[9.5px] font-semibold tabular-nums flex items-center justify-center leading-none ${
                    isActive
                      ? 'bg-[#6B1D2F] text-[#FAF8F5]'
                      : 'bg-[#C59B5F] text-[#FAF8F5]'
                  }`}
                >
                  {tab.badge > 99 ? '99+' : tab.badge}
                </span>
              )}
            </span>
            <span
              className={`text-[10.5px] leading-tight whitespace-nowrap ${
                isActive ? 'font-semibold' : 'font-medium'
              }`}
            >
              {tab.label}
            </span>
            {isActive && (
              <span
                className="absolute top-0 w-8 h-[2px] rounded-full bg-[#C59B5F]"
                aria-hidden="true"
              />
            )}
          </button>
        );
      })}
    </nav>
  );
}
