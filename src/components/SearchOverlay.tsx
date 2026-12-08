import { ArrowUpRight, Search, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { formatINR, PRODUCTS } from '../data/products';
import { Product } from '../types';
import { ProductImage } from './BrandLogo';

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
}

const SUGGESTIONS = ['Chanderi', 'Chikankari', 'Anarkali', 'Ajrakh', 'Gota Patti', 'DG-STK-001'];

export function SearchOverlay({
  isOpen,
  onClose,
  onSelectProduct,
}: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => inputRef.current?.focus(), 60);
      return () => clearTimeout(timer);
    }
    setQuery('');
  }, [isOpen]);

  const results = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return PRODUCTS;
    return PRODUCTS.filter((product) => {
      const haystack = [
        product.name,
        product.itemCode,
        product.category,
        product.fabric,
        product.craft,
        product.subtitle,
        ...product.tags,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(trimmed);
    });
  }, [query]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-center bg-[#222222]/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Search DHARIGA catalog"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[430px] bg-[#FAF8F5] h-full max-h-[100dvh] flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-14 px-3 border-b border-[#222222]/10 flex items-center gap-2 shrink-0">
          <div className="flex-1 flex items-center gap-2.5 bg-[#F2ECE3] rounded-xl px-3 h-10">
            <Search className="w-4 h-4 text-[#6B1D2F] shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search kurtis, fabric, or code..."
              className="w-full bg-transparent text-[13.5px] text-[#222222] placeholder:text-[#222222]/45 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="p-1 text-[#222222]/55 hover:text-[#222222]"
                aria-label="Clear search text"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-2.5 text-[13px] font-medium text-[#6B1D2F] hover:text-[#521423] whitespace-nowrap"
          >
            Cancel
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-4">
          {!query && (
            <div className="mb-5">
              <p className="text-[11px] font-medium text-[#222222]/55 mb-2.5">
                Popular searches
              </p>
              <div className="flex flex-wrap gap-2">
                {SUGGESTIONS.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="px-3 py-1.5 rounded-full bg-[#F2ECE3] text-[12px] text-[#222222] hover:bg-[#6B1D2F] hover:text-[#FAF8F5] transition-colors whitespace-nowrap"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center justify-between mb-3">
            <p className="text-[11.5px] font-medium text-[#222222]/60">
              {query
                ? `${results.length} ${results.length === 1 ? 'piece' : 'pieces'} found`
                : 'Curated Collection'}
            </p>
          </div>

          {results.length === 0 ? (
            <div className="py-14 text-center">
              <p className="font-serif text-lg text-[#222222]">No matching silhouettes</p>
              <p className="mt-1.5 text-[13px] text-[#222222]/60 max-w-[260px] mx-auto">
                Try searching by fabric like Chanderi, Mulmul, Tussar, or item code such as DG-STK-001.
              </p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="mt-4 px-5 py-2.5 rounded-xl bg-[#6B1D2F] text-[#FAF8F5] text-[13px] font-medium"
              >
                View All Pieces
              </button>
            </div>
          ) : (
            <div className="divide-y divide-[#222222]/8">
              {results.map((product) => (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => {
                    onClose();
                    onSelectProduct(product);
                  }}
                  className="w-full py-3 flex items-center gap-3.5 text-left hover:bg-[#F2ECE3]/60 -mx-2 px-2 rounded-xl transition-colors"
                >
                  <div className="w-12 h-16 rounded-lg overflow-hidden bg-[#F2ECE3] shrink-0">
                    <ProductImage
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 text-[10.5px] text-[#8E6C3B] font-medium">
                      <span>{product.itemCode}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#222222]/55 truncate">{product.category}</span>
                    </div>
                    <p className="text-[13.5px] font-medium text-[#222222] truncate mt-0.5">
                      {product.name}
                    </p>
                    <p className="text-[13px] font-semibold text-[#6B1D2F] tabular-nums mt-0.5">
                      {formatINR(product.price)}
                    </p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#222222]/35 shrink-0" />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
