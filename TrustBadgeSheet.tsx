import { Check, MessageCircle, X } from 'lucide-react';
import { DHARIGA_WHATSAPP_NUMBER } from '../data/products';
import { TrustBadge } from '../types';

interface TrustBadgeSheetProps {
  badge: TrustBadge | null;
  onClose: () => void;
}

export function TrustBadgeSheet({ badge, onClose }: TrustBadgeSheetProps) {
  if (!badge) return null;

  const whatsappDirectHref = `https://wa.me/${DHARIGA_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Hello DHARIGA Studio, I would like assistance choosing a stitched kurti / custom fit.'
  )}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#222222]/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={badge.title}
      onClick={onClose}
    >
      <div
        className="w-full max-w-[430px] bg-[#FAF8F5] rounded-t-3xl px-5 pt-3 pb-7 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-10 h-1 rounded-full bg-[#222222]/15 mx-auto mb-4" aria-hidden="true" />

        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-medium tracking-[0.08em] text-[#8E6C3B]">
              {badge.label}
            </p>
            <h3 className="mt-1 font-serif text-[22px] font-semibold text-[#222222] leading-snug">
              {badge.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-w-[40px] min-h-[40px] -mr-2 -mt-1 flex items-center justify-center rounded-full text-[#222222]/65 hover:bg-[#222222]/6"
            aria-label="Close details"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="mt-3 text-[13.5px] leading-relaxed text-[#222222]/75">
          {badge.summary}
        </p>

        <ul className="mt-4 space-y-2.5 border-t border-[#222222]/8 pt-4">
          {badge.highlights.map((point) => (
            <li key={point} className="flex items-start gap-2.5 text-[13px] text-[#222222]/85">
              <span className="mt-0.5 w-4 h-4 rounded-full bg-[#6B1D2F]/10 text-[#6B1D2F] flex items-center justify-center shrink-0">
                <Check className="w-2.5 h-2.5 stroke-[2.5]" />
              </span>
              <span>{point}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex gap-2.5">
          {badge.id === 'whatsapp' ? (
            <a
              href={whatsappDirectHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 h-12 rounded-xl bg-[#6B1D2F] text-[#FAF8F5] text-[13.5px] font-medium flex items-center justify-center gap-2 hover:bg-[#521423] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Chat with DHARIGA Stylist
            </a>
          ) : (
            <button
              type="button"
              onClick={onClose}
              className="flex-1 h-12 rounded-xl bg-[#6B1D2F] text-[#FAF8F5] text-[13.5px] font-medium hover:bg-[#521423] transition-colors"
            >
              Continue Shopping
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
