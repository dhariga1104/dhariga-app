import {
  ArrowRight,
  Heart,
  MessageCircle,
  Ruler,
  Sparkles,
  Truck,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { BagView } from './components/BagView';
import { BottomNav } from './components/BottomNav';
import { ProductImage } from './components/BrandLogo';
import { Header } from './components/Header';
import { OrdersView } from './components/OrdersView';
import { ProductCard } from './components/ProductCard';
import { ProductDetailSheet } from './components/ProductDetailSheet';
import { PWAInstallBanner } from './components/PWAInstallBanner';
import { SearchOverlay } from './components/SearchOverlay';
import { TrustBadgeSheet } from './components/TrustBadgeSheet';
import {
  CATEGORY_TABS,
  FREE_DELIVERY_THRESHOLD,
  getProductById,
  HERO_IMAGE,
  PRODUCTS,
  STANDARD_DELIVERY_FEE,
  TRUST_BADGES,
} from './data/products';
import {
  AppTab,
  BagItem,
  CategoryFilter,
  CustomerDetails,
  CustomMeasurements,
  OrderRecord,
  Product,
  SizeOption,
  TrustBadge,
  TrustBadgeId,
} from './types';

const STORAGE_KEYS = {
  bag: 'dhariga_bag_v1',
  saved: 'dhariga_saved_v1',
  orders: 'dhariga_orders_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

const TRUST_BADGE_ICONS: Record<TrustBadgeId, typeof Sparkles> = {
  fabrics: Sparkles,
  'custom-fit': Ruler,
  delivery: Truck,
  whatsapp: MessageCircle,
};

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('shop');
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeTrustBadge, setActiveTrustBadge] = useState<TrustBadge | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);

  const [bag, setBag] = useState<BagItem[]>(() => readStorage(STORAGE_KEYS.bag, []));
  const [savedIds, setSavedIds] = useState<string[]>(() =>
    readStorage(STORAGE_KEYS.saved, [])
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    readStorage(STORAGE_KEYS.orders, [])
  );

  const [toast, setToast] = useState<{ message: string; showBagAction?: boolean } | null>(
    null
  );
  const toastTimerRef = useRef<number | null>(null);
  const catalogRef = useRef<HTMLElement>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.bag, JSON.stringify(bag));
    } catch {
      // Ignore storage quota errors
    }
  }, [bag]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.saved, JSON.stringify(savedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors
    }
  }, [orders]);

  const showToast = (message: string, showBagAction = false) => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ message, showBagAction });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 2600);
  };

  const bagCount = useMemo(
    () => bag.reduce((sum, item) => sum + item.quantity, 0),
    [bag]
  );

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'All') return PRODUCTS;
    return PRODUCTS.filter(
      (p) => p.category === selectedCategory || p.tags.includes(selectedCategory)
    );
  }, [selectedCategory]);

  const savedProducts = useMemo(
    () => PRODUCTS.filter((p) => savedIds.includes(p.id)),
    [savedIds]
  );

  const handleToggleSave = (productId: string) => {
    setSavedIds((prev) => {
      const exists = prev.includes(productId);
      const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      showToast(exists ? 'Removed from Saved' : 'Saved to Wishlist');
      return next;
    });
  };

  const handleAddToBag = (
    product: Product,
    size: SizeOption,
    customMeasurements?: CustomMeasurements
  ) => {
    const customSignature =
      size === 'Custom Fit' && customMeasurements
        ? `${customMeasurements.bust}|${customMeasurements.waist}|${customMeasurements.length}|${customMeasurements.note}`
        : '';
    const key = `${product.id}__${size}__${customSignature}`;

    setBag((prev) => {
      const existing = prev.find((entry) => entry.key === key);
      if (existing) {
        return prev.map((entry) =>
          entry.key === key ? { ...entry, quantity: entry.quantity + 1 } : entry
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          size,
          quantity: 1,
          customMeasurements,
        },
      ];
    });

    showToast(`Added ${product.itemCode} (${size})`, true);
  };

  const handleQuickAdd = (product: Product) => {
    handleAddToBag(product, 'M');
  };

  const handleUpdateBagQuantity = (key: string, delta: number) => {
    setBag((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveBagItem = (key: string) => {
    setBag((prev) => prev.filter((item) => item.key !== key));
  };

  const handleCompleteOrder = (customer: CustomerDetails): OrderRecord => {
    const orderItems = bag
      .map((item) => {
        const product = getProductById(item.productId);
        if (!product) return null;
        return {
          productId: product.id,
          itemCode: product.itemCode,
          name: product.name,
          image: product.image,
          size: item.size,
          quantity: item.quantity,
          unitPrice: product.price,
          customMeasurements: item.customMeasurements,
        };
      })
      .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

    const subtotal = orderItems.reduce(
      (sum, item) => sum + item.unitPrice * item.quantity,
      0
    );
    const shipping = subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : STANDARD_DELIVERY_FEE;
    const hasCustomFit = orderItems.some((item) => item.size === 'Custom Fit');

    const randomDigits = Math.floor(1000 + Math.random() * 9000);
    const record: OrderRecord = {
      orderNumber: `DHG-${randomDigits}`,
      placedAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
      status: hasCustomFit
        ? 'Confirmed — Preparing Tailoring'
        : 'Confirmed — Ready to Dispatch',
      items: orderItems,
      subtotal,
      shipping,
      total: subtotal + shipping,
      customer,
    };

    setOrders((prev) => [record, ...prev]);
    setBag([]);
    return record;
  };

  const handleShopNowScroll = () => {
    setActiveTab('shop');
    setSelectedCategory('All');
    requestAnimationFrame(() => {
      catalogRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const handleLogoClick = () => {
    setActiveTab('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen w-full bg-[#EBE5DC] flex justify-center">
      {/* Strict Mobile App Shell: full-width on phones, centered max-w-[430px] on desktop */}
      <div className="w-full max-w-[430px] mx-auto min-h-screen bg-[#FAF8F5] text-[#222222] shadow-2xl flex flex-col relative">
        <Header
          bagCount={bagCount}
          onLogoClick={handleLogoClick}
          onSearchClick={() => setSearchOpen(true)}
          onBagClick={() => setActiveTab('bag')}
        />

        <PWAInstallBanner hasToastAbove={!!toast} />

        <main className="flex-1 pb-14">
          {activeTab === 'shop' && (
            <div className="pb-8">
              {/* Compact Editorial Hero Card */}
              <section className="px-4 pt-4">
                <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-[#2C151B] shadow-sm">
                  <ProductImage
                    src={HERO_IMAGE}
                    alt="DHARIGA handcrafted deep maroon silk stitched kurti"
                    title="DHARIGA"
                    className="w-full h-full object-cover object-top"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#19080C]/88 via-[#19080C]/35 to-transparent"
                    aria-hidden="true"
                  />

                  <div className="absolute inset-x-0 bottom-0 p-5 flex flex-col items-start">
                    <span className="text-[10.5px] font-medium tracking-[0.18em] text-[#E6C999] uppercase">
                      Handloom Atelier
                    </span>
                    <h1 className="mt-1 font-serif text-[29px] font-semibold text-[#FAF8F5] leading-[1.12] tracking-tight text-balance">
                      Wear Your Freedom
                    </h1>
                    <p className="mt-1.5 text-[12.5px] text-[#FAF8F5]/88 leading-snug max-w-[260px]">
                      Handcrafted Stitched Kurtis &amp; Designer Wear
                    </p>
                    <button
                      type="button"
                      onClick={handleShopNowScroll}
                      className="mt-4 h-10 px-5 rounded-xl bg-[#6B1D2F] text-[#FAF8F5] text-[13px] font-medium inline-flex items-center gap-2 hover:bg-[#521423] active:scale-[0.98] transition-all shadow-md"
                    >
                      <span>Shop Now</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </section>

              {/* Horizontal Scrollable Trust Badges */}
              <section aria-label="DHARIGA promises" className="mt-4">
                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar px-4 py-0.5">
                  {TRUST_BADGES.map((badge) => {
                    const Icon = TRUST_BADGE_ICONS[badge.id];
                    return (
                      <button
                        key={badge.id}
                        type="button"
                        onClick={() => setActiveTrustBadge(badge)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F2ECE3] border border-[#C59B5F]/40 text-[11.5px] font-medium text-[#222222] whitespace-nowrap shrink-0 hover:border-[#6B1D2F]/50 active:scale-[0.97] transition-all"
                      >
                        <Icon className="w-3.5 h-3.5 text-[#6B1D2F] stroke-[1.85]" />
                        <span>{badge.label}</span>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Horizontal Scrollable Category Filter Tabs */}
              <section
                ref={catalogRef}
                aria-label="Shop by category"
                className="mt-5 scroll-mt-16"
              >
                <div className="flex items-center justify-between px-4 mb-2.5">
                  <h2 className="font-serif text-[20px] font-semibold text-[#222222]">
                    Curated Collection
                  </h2>
                  <span className="text-[11.5px] text-[#222222]/55 tabular-nums">
                    {filteredProducts.length}{' '}
                    {filteredProducts.length === 1 ? 'piece' : 'pieces'}
                  </span>
                </div>

                <div
                  role="tablist"
                  aria-label="Product categories"
                  className="flex items-center gap-2 overflow-x-auto no-scrollbar px-4 pb-1"
                >
                  {CATEGORY_TABS.map((category) => {
                    const isActive = selectedCategory === category;
                    return (
                      <button
                        key={category}
                        role="tab"
                        type="button"
                        aria-selected={isActive}
                        onClick={() => setSelectedCategory(category)}
                        className={`h-9 px-3.5 rounded-full text-[12.5px] font-medium whitespace-nowrap shrink-0 transition-all ${
                          isActive
                            ? 'bg-[#6B1D2F] text-[#FAF8F5] shadow-xs'
                            : 'bg-transparent border border-[#222222]/15 text-[#222222]/75 hover:border-[#6B1D2F]/45 hover:text-[#222222]'
                        }`}
                      >
                        {category}
                      </button>
                    );
                  })}
                </div>

                {/* 2-Column Mobile Product Grid */}
                <div className="px-4 mt-4 grid grid-cols-2 gap-x-3.5 gap-y-6">
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      isSaved={savedIds.includes(product.id)}
                      onSelect={setSelectedProduct}
                      onToggleSave={handleToggleSave}
                      onQuickAdd={handleQuickAdd}
                    />
                  ))}
                </div>
              </section>

              {/* Quiet Editorial Brand Footer */}
              <footer className="mt-10 mx-4 pt-6 border-t border-[#222222]/10 text-center">
                <p className="font-serif text-[16px] font-semibold tracking-[0.18em] text-[#6B1D2F]">
                  DHARIGA
                </p>
                <p className="mt-1 text-[11.5px] text-[#8E6C3B] italic font-serif">
                  Wear Your Freedom
                </p>
                <p className="mt-2 text-[11px] text-[#222222]/50">
                  Handcrafted Stitched Kurtis &amp; Designer Wear · Made in India
                </p>
              </footer>
            </div>
          )}

          {activeTab === 'saved' && (
            <section className="px-4 py-4 pb-8">
              <div className="flex items-baseline justify-between mb-4">
                <h2 className="font-serif text-[22px] font-semibold text-[#222222]">
                  Saved Pieces
                </h2>
                <span className="text-[12px] text-[#222222]/55 tabular-nums">
                  {savedProducts.length} saved
                </span>
              </div>

              {savedProducts.length === 0 ? (
                <div className="py-14 text-center">
                  <div className="w-14 h-14 rounded-2xl bg-[#F2ECE3] text-[#6B1D2F] flex items-center justify-center mx-auto">
                    <Heart className="w-6 h-6 stroke-[1.6]" />
                  </div>
                  <h3 className="mt-4 font-serif text-[20px] font-semibold text-[#222222]">
                    No saved styles yet
                  </h3>
                  <p className="mt-1.5 text-[13px] text-[#222222]/60 max-w-[250px] mx-auto">
                    Tap the heart on any stitched kurti or festive silhouette to keep it here for later.
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveTab('shop')}
                    className="mt-5 px-6 h-11 rounded-xl bg-[#6B1D2F] text-[#FAF8F5] text-[13.5px] font-medium hover:bg-[#521423] transition-colors"
                  >
                    Discover Collection
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-x-3.5 gap-y-6">
                  {savedProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      isSaved={true}
                      onSelect={setSelectedProduct}
                      onToggleSave={handleToggleSave}
                      onQuickAdd={handleQuickAdd}
                    />
                  ))}
                </div>
              )}
            </section>
          )}

          {activeTab === 'bag' && (
            <BagView
              items={bag}
              onUpdateQuantity={handleUpdateBagQuantity}
              onRemoveItem={handleRemoveBagItem}
              onBrowseShop={() => setActiveTab('shop')}
              onCompleteOrder={handleCompleteOrder}
              onViewOrders={() => setActiveTab('orders')}
            />
          )}

          {activeTab === 'orders' && (
            <OrdersView
              orders={orders}
              onBrowseShop={() => setActiveTab('shop')}
            />
          )}
        </main>

        {/* Subtle Floating Toast above Bottom Nav */}
        {toast && (
          <div className="fixed bottom-[72px] left-1/2 -translate-x-1/2 z-40 w-[calc(100%-32px)] max-w-[398px] pointer-events-none">
            <div className="pointer-events-auto rounded-xl bg-[#222222] text-[#FAF8F5] px-4 py-2.5 shadow-lg flex items-center justify-between gap-3 text-[12.5px]">
              <span className="truncate">{toast.message}</span>
              {toast.showBagAction && (
                <button
                  type="button"
                  onClick={() => {
                    setToast(null);
                    setActiveTab('bag');
                  }}
                  className="text-[#E6C999] font-semibold whitespace-nowrap shrink-0 hover:underline"
                >
                  View Bag
                </button>
              )}
            </div>
          </div>
        )}

        <BottomNav
          activeTab={activeTab}
          savedCount={savedIds.length}
          bagCount={bagCount}
          ordersCount={orders.length}
          onChangeTab={setActiveTab}
        />

        {/* Overlays & Sheets */}
        <SearchOverlay
          isOpen={searchOpen}
          onClose={() => setSearchOpen(false)}
          onSelectProduct={setSelectedProduct}
        />

        <ProductDetailSheet
          product={selectedProduct}
          isSaved={selectedProduct ? savedIds.includes(selectedProduct.id) : false}
          onClose={() => setSelectedProduct(null)}
          onToggleSave={handleToggleSave}
          onAddToBag={handleAddToBag}
          onGoToBag={() => setActiveTab('bag')}
        />

        <TrustBadgeSheet
          badge={activeTrustBadge}
          onClose={() => setActiveTrustBadge(null)}
        />
      </div>
    </div>
  );
}
