import {
  ArrowLeft,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Heart,
  MessageCircle,
  Ruler,
  ShoppingBag,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  buildSingleProductWhatsAppUrl,
  formatINR,
  SIZE_GUIDE_ROWS,
} from '../data/products';
import { CustomMeasurements, Product, SizeOption } from '../types';
import { ProductImage } from './BrandLogo';

interface ProductDetailSheetProps {
  product: Product | null;
  isSaved: boolean;
  onClose: () => void;
  onToggleSave: (productId: string) => void;
  onAddToBag: (
    product: Product,
    size: SizeOption,
    customMeasurements?: CustomMeasurements
  ) => void;
  onGoToBag: () => void;
}

const EMPTY_MEASUREMENTS: CustomMeasurements = {
  bust: '',
  waist: '',
  length: '',
  note: '',
};

export function ProductDetailSheet({
  product,
  isSaved,
  onClose,
  onToggleSave,
  onAddToBag,
  onGoToBag,
}: ProductDetailSheetProps) {
  const [selectedSize, setSelectedSize] = useState<SizeOption>('M');
  const [measurements, setMeasurements] = useState<CustomMeasurements>(EMPTY_MEASUREMENTS);
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const [measurementError, setMeasurementError] = useState('');

  useEffect(() => {
    if (product) {
      setSelectedSize('M');
      setMeasurements(EMPTY_MEASUREMENTS);
      setShowSizeGuide(false);
      setCopiedCode(false);
      setJustAdded(false);
      setMeasurementError('');
    }
  }, [product]);

  if (!product) return null;

  const handleCopyCode = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(product.itemCode).catch(() => {});
    }
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 1800);
  };

  const handleAdd = () => {
    if (selectedSize === 'Custom Fit') {
      const hasAny =
        measurements.bust.trim() ||
        measurements.waist.trim() ||
        measurements.length.trim() ||
        measurements.note.trim();
      if (!hasAny) {
        setMeasurementError('Enter at least your bust or waist measurement, or a note for our tailor.');
        return;
      }
      setMeasurementError('');
      onAddToBag(product, selectedSize, { ...measurements });
    } else {
      onAddToBag(product, selectedSize);
    }

    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 2200);
  };

  const customNoteSummary =
    selectedSize === 'Custom Fit'
      ? [
          measurements.bust ? `Bust ${measurements.bust}"` : '',
          measurements.waist ? `Waist ${measurements.waist}"` : '',
          measurements.length ? `Length ${measurements.length}"` : '',
          measurements.note ? measurements.note : '',
        ]
          .filter(Boolean)
          .join(', ')
      : undefined;

  const whatsappUrl = buildSingleProductWhatsAppUrl(
    product,
    selectedSize,
    customNoteSummary
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-center bg-[#222222]/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <div className="w-full max-w-[430px] h-[100dvh] bg-[#FAF8F5] flex flex-col shadow-2xl overflow-hidden">
        {/* Top Sticky Bar */}
        <div className="h-14 px-3 border-b border-[#222222]/8 flex items-center justify-between bg-[#FAF8F5]/95 backdrop-blur-md shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full text-[#222222] hover:bg-[#222222]/6"
            aria-label="Back to shop"
          >
            <ArrowLeft className="w-5 h-5 stroke-[1.8]" />
          </button>

          <button
            type="button"
            onClick={handleCopyCode}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11.5px] font-medium tracking-[0.06em] text-[#8E6C3B] hover:bg-[#F2ECE3] transition-colors"
            title="Copy item code"
          >
            <span>{product.itemCode}</span>
            {copiedCode ? (
              <Check className="w-3.5 h-3.5 text-[#6B1D2F]" />
            ) : (
              <Copy className="w-3 h-3 opacity-75" />
            )}
          </button>

          <button
            type="button"
            onClick={() => onToggleSave(product.id)}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full text-[#222222] hover:bg-[#222222]/6"
            aria-label={isSaved ? 'Remove from saved' : 'Save piece'}
            aria-pressed={isSaved}
          >
            <Heart
              className={`w-5 h-5 transition-colors ${
                isSaved ? 'fill-[#6B1D2F] text-[#6B1D2F]' : 'text-[#222222] stroke-[1.75]'
              }`}
            />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto">
          <div className="aspect-[3/4] w-full bg-[#F2ECE3] relative">
            <ProductImage
              src={product.image}
              alt={product.name}
              title={product.name}
              className={`w-full h-full object-cover ${product.imagePosition || 'object-top'}`}
            />
          </div>

          <div className="px-4 pt-5 pb-8">
            <div className="flex items-center gap-2 text-[11.5px] text-[#8E6C3B] font-medium">
              <span>{product.category}</span>
              <span aria-hidden="true">·</span>
              <span>{product.itemCode}</span>
              {product.highlight && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#6B1D2F]">{product.highlight}</span>
                </>
              )}
            </div>

            <h2 className="mt-1.5 font-serif text-[23px] font-semibold text-[#222222] leading-[1.22] text-balance">
              {product.name}
            </h2>

            <p className="mt-1 text-[13px] text-[#222222]/65">{product.subtitle}</p>

            <div className="mt-3.5 flex items-baseline gap-2.5">
              <span className="text-[21px] font-semibold text-[#222222] tabular-nums">
                {formatINR(product.price)}
              </span>
              {product.originalPrice && (
                <>
                  <span className="text-[13.5px] text-[#222222]/45 line-through tabular-nums">
                    {formatINR(product.originalPrice)}
                  </span>
                  <span className="text-[12px] font-medium text-[#6B1D2F]">
                    Save {formatINR(product.originalPrice - product.price)}
                  </span>
                </>
              )}
            </div>
            <p className="mt-0.5 text-[11px] text-[#222222]/50">
              Inclusive of all taxes · Free Pan-India delivery on ₹1,999+
            </p>

            {/* Size Selector */}
            <div className="mt-6 pt-5 border-t border-[#222222]/8">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[13px] font-semibold text-[#222222]">
                  Select Size
                </span>
                <button
                  type="button"
                  onClick={() => setShowSizeGuide((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#6B1D2F] hover:text-[#521423] py-1"
                >
                  <Ruler className="w-3.5 h-3.5" />
                  <span>Size Guide</span>
                  {showSizeGuide ? (
                    <ChevronUp className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {product.availableSizes.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => {
                        setSelectedSize(size);
                        setMeasurementError('');
                      }}
                      className={`min-h-[42px] px-3.5 rounded-xl text-[13px] font-medium transition-all whitespace-nowrap border ${
                        active
                          ? 'bg-[#6B1D2F] text-[#FAF8F5] border-[#6B1D2F] shadow-xs'
                          : size === 'Custom Fit'
                            ? 'bg-[#FAF8F5] text-[#6B1D2F] border-[#C59B5F] hover:bg-[#F2ECE3]'
                            : 'bg-[#FAF8F5] text-[#222222] border-[#222222]/15 hover:border-[#6B1D2F]/50'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>

              {/* Expandable Size Guide Table */}
              {showSizeGuide && (
                <div className="mt-4 rounded-xl bg-[#F2ECE3]/75 p-3.5 border border-[#C59B5F]/25">
                  <p className="text-[11.5px] font-medium text-[#222222]/75 mb-2">
                    Garment measurements in inches (includes 2&quot; inner seam margin)
                  </p>
                  <table className="w-full text-[12px] tabular-nums">
                    <thead>
                      <tr className="text-left text-[#222222]/55 border-b border-[#222222]/10">
                        <th className="py-1.5 font-medium">Size</th>
                        <th className="py-1.5 font-medium">Bust</th>
                        <th className="py-1.5 font-medium">Waist</th>
                        <th className="py-1.5 font-medium">Hip</th>
                        <th className="py-1.5 font-medium">Length</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#222222]/6 text-[#222222]">
                      {SIZE_GUIDE_ROWS.map((row) => (
                        <tr key={row.size}>
                          <td className="py-1.5 font-semibold text-[#6B1D2F]">{row.size}</td>
                          <td className="py-1.5">{row.bust}</td>
                          <td className="py-1.5">{row.waist}</td>
                          <td className="py-1.5">{row.hip}</td>
                          <td className="py-1.5">{row.length}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Custom Fit Inputs */}
              {selectedSize === 'Custom Fit' && (
                <div className="mt-4 rounded-xl bg-[#F2ECE3]/70 border border-[#C59B5F]/40 p-4">
                  <p className="font-serif text-[15px] font-semibold text-[#6B1D2F]">
                    Complimentary Custom Fit Tailoring
                  </p>
                  <p className="mt-0.5 text-[12px] text-[#222222]/65">
                    Share your measurements in inches. Our studio tailor will stitch to your exact silhouette.
                  </p>

                  <div className="mt-3 grid grid-cols-3 gap-2.5">
                    <label className="block">
                      <span className="text-[11px] font-medium text-[#222222]/70">
                        Bust (in)
                      </span>
                      <input
                        type="text"
                        inputMode="decimal"
                        placeholder="e.g. 37"
                        value={measurements.bust}
                        onChange={(e) => {
                          setMeasurements((prev) => ({ ...prev, bust: e.target.value }));
                          setMeasurementError('');
                        }}
                        className="mt-1 w-full h-10 px-2.5 rounded-lg bg-[#FAF8F5] border border-[#222222]/15 text-[13px] text-[#222222] focus:outline-none focus:border-[#6B1D2F]"
                      />
                    </label>
                    <label className="block">
                      <span className="text-[11px] font-medium text-[#222222]/70">
                        Waist (in)
                      </span>
                      <input
                        type="text"
                        inputMode="decimal"
                        placeholder="e.g. 31"
                        value={measurements.waist}
                        onChange={(e) => {
                          setMeasurements((prev) => ({ ...prev, waist: e.target.value }));
                          setMeasurementError('');
                        }}
                        className="mt-1 w-full h-10 px-2.5 rounded-lg bg-[#FAF8F5] border border-[#222222]/15 text-[13px] text-[#222222] focus:outline-none focus:border-[#6B1D2F]"
                      />
                    </label>
                    <label className="block">
                      <span className="text-[11px] font-medium text-[#222222]/70">
                        Length (in)
                      </span>
                      <input
                        type="text"
                        inputMode="decimal"
                        placeholder="e.g. 44"
                        value={measurements.length}
                        onChange={(e) => {
                          setMeasurements((prev) => ({ ...prev, length: e.target.value }));
                          setMeasurementError('');
                        }}
                        className="mt-1 w-full h-10 px-2.5 rounded-lg bg-[#FAF8F5] border border-[#222222]/15 text-[13px] text-[#222222] focus:outline-none focus:border-[#6B1D2F]"
                      />
                    </label>
                  </div>

                  <label className="block mt-2.5">
                    <span className="text-[11px] font-medium text-[#222222]/70">
                      Sleeve / Neckline Preference (optional)
                    </span>
                    <input
                      type="text"
                      placeholder="e.g. Full sleeves, modest boat neck"
                      value={measurements.note}
                      onChange={(e) =>
                        setMeasurements((prev) => ({ ...prev, note: e.target.value }))
                      }
                      className="mt-1 w-full h-10 px-3 rounded-lg bg-[#FAF8F5] border border-[#222222]/15 text-[13px] text-[#222222] focus:outline-none focus:border-[#6B1D2F]"
                    />
                  </label>

                  {measurementError && (
                    <p className="mt-2 text-[12px] text-[#6B1D2F] font-medium">
                      {measurementError}
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Description & Craftsmanship */}
            <div className="mt-6 pt-5 border-t border-[#222222]/8">
              <h3 className="font-serif text-[17px] font-semibold text-[#222222]">
                Craft &amp; Silhouette
              </h3>
              <p className="mt-2 text-[13.5px] leading-[1.65] text-[#222222]/78">
                {product.description}
              </p>

              <dl className="mt-4 divide-y divide-[#222222]/8 text-[13px]">
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#222222]/55 shrink-0">Fabric</dt>
                  <dd className="text-right text-[#222222] font-medium">{product.fabric}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#222222]/55 shrink-0">Craft</dt>
                  <dd className="text-right text-[#222222]">{product.craft}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#222222]/55 shrink-0">Fit</dt>
                  <dd className="text-right text-[#222222]">{product.fit}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#222222]/55 shrink-0">Wash Care</dt>
                  <dd className="text-right text-[#222222]">{product.care}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#222222]/55 shrink-0">Dispatch</dt>
                  <dd className="text-right text-[#6B1D2F] font-medium">{product.dispatch}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        {/* Sticky Bottom Purchase Bar */}
        <div className="px-4 py-3 bg-[#FAF8F5] border-t border-[#222222]/10 flex items-center gap-2.5 shrink-0">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="h-12 px-4 rounded-xl border border-[#C59B5F] bg-[#FAF8F5] text-[#6B1D2F] text-[13px] font-medium flex items-center justify-center gap-1.5 hover:bg-[#F2ECE3] active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp</span>
          </a>

          {justAdded ? (
            <button
              type="button"
              onClick={() => {
                onClose();
                onGoToBag();
              }}
              className="flex-1 h-12 rounded-xl bg-[#222222] text-[#FAF8F5] text-[13.5px] font-medium flex items-center justify-center gap-2 transition-all"
            >
              <Check className="w-4 h-4 text-[#C59B5F]" />
              <span>Added · View Bag</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleAdd}
              className="flex-1 h-12 rounded-xl bg-[#6B1D2F] text-[#FAF8F5] text-[13.5px] font-medium flex items-center justify-center gap-2 hover:bg-[#521423] active:scale-[0.98] transition-all shadow-sm"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Add to Bag · {formatINR(product.price)}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
