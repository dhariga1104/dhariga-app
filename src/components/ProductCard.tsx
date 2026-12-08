import { Heart, Plus } from 'lucide-react';
import { formatINR } from '../data/products';
import { Product } from '../types';
import { ProductImage } from './BrandLogo';

interface ProductCardProps {
  product: Product;
  isSaved: boolean;
  onSelect: (product: Product) => void;
  onToggleSave: (productId: string) => void;
  onQuickAdd: (product: Product) => void;
}

export function ProductCard({
  product,
  isSaved,
  onSelect,
  onToggleSave,
  onQuickAdd,
}: ProductCardProps) {
  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[3/4] w-full rounded-xl overflow-hidden bg-[#F2ECE3]">
        <button
          type="button"
          onClick={() => onSelect(product)}
          className="block w-full h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#6B1D2F]"
          aria-label={`View ${product.name}`}
        >
          <ProductImage
            src={product.image}
            alt={product.name}
            title={product.name}
            className={`w-full h-full object-cover ${product.imagePosition || 'object-top'} transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
          />
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleSave(product.id);
          }}
          className="absolute top-2 right-2 w-9 h-9 rounded-full bg-[#FAF8F5]/88 backdrop-blur-sm flex items-center justify-center text-[#222222] hover:bg-[#FAF8F5] active:scale-90 transition-all shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B1D2F]"
          aria-label={isSaved ? `Remove ${product.name} from saved` : `Save ${product.name}`}
          aria-pressed={isSaved}
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              isSaved
                ? 'fill-[#6B1D2F] text-[#6B1D2F]'
                : 'text-[#222222]/80 stroke-[1.75]'
            }`}
          />
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onQuickAdd(product);
          }}
          className="absolute bottom-2 right-2 w-9 h-9 rounded-full bg-[#6B1D2F] text-[#FAF8F5] flex items-center justify-center shadow-md hover:bg-[#521423] active:scale-90 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C59B5F]"
          aria-label={`Quick add ${product.name} (Size M) to bag`}
          title="Quick add Size M"
        >
          <Plus className="w-4 h-4 stroke-[2.25]" />
        </button>
      </div>

      <button
        type="button"
        onClick={() => onSelect(product)}
        className="pt-2.5 text-left flex flex-col flex-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B1D2F] rounded-md"
      >
        <span className="text-[10.5px] font-medium tracking-[0.07em] text-[#8E6C3B] leading-tight">
          {product.itemCode}
        </span>

        <h3 className="mt-1 font-sans text-[13px] font-medium text-[#222222] leading-[1.35] line-clamp-2 min-h-[35px]">
          {product.name}
        </h3>

        <div className="mt-1.5 flex items-baseline gap-2">
          <span className="text-[14px] font-semibold text-[#222222] tabular-nums">
            {formatINR(product.price)}
          </span>
          {product.originalPrice && (
            <span className="text-[11px] text-[#222222]/45 line-through tabular-nums">
              {formatINR(product.originalPrice)}
            </span>
          )}
        </div>
      </button>
    </article>
  );
}
