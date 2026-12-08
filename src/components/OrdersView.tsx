import { MessageCircle, Package } from 'lucide-react';
import { DHARIGA_WHATSAPP_NUMBER, formatINR } from '../data/products';
import { OrderRecord } from '../types';
import { ProductImage } from './BrandLogo';

interface OrdersViewProps {
  orders: OrderRecord[];
  onBrowseShop: () => void;
}

export function OrdersView({ orders, onBrowseShop }: OrdersViewProps) {
  const conciergeUrl = `https://wa.me/${DHARIGA_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Hello DHARIGA Studio, I have a question regarding my order or custom fit tailoring.'
  )}`;

  return (
    <section className="px-4 py-4 pb-8">
      <h2 className="font-serif text-[22px] font-semibold text-[#222222]">
        My Orders
      </h2>
      <p className="mt-0.5 text-[12.5px] text-[#222222]/60">
        Track your DHARIGA stitched kurtis and custom-fit orders
      </p>

      {orders.length === 0 ? (
        <div className="mt-8 py-10 px-5 rounded-2xl bg-[#F2ECE3]/65 text-center">
          <div className="w-12 h-12 rounded-2xl bg-[#FAF8F5] text-[#6B1D2F] flex items-center justify-center mx-auto">
            <Package className="w-5 h-5 stroke-[1.7]" />
          </div>
          <h3 className="mt-3.5 font-serif text-[18px] font-semibold text-[#222222]">
            No orders placed yet
          </h3>
          <p className="mt-1 text-[12.5px] text-[#222222]/65 max-w-[250px] mx-auto">
            Orders completed via Checkout will appear here with itemized receipts and tailoring status.
          </p>
          <button
            type="button"
            onClick={onBrowseShop}
            className="mt-4 px-5 h-10 rounded-xl bg-[#6B1D2F] text-[#FAF8F5] text-[13px] font-medium hover:bg-[#521423] transition-colors"
          >
            Browse New Arrivals
          </button>
        </div>
      ) : (
        <div className="mt-4 space-y-4">
          {orders.map((order) => {
            const trackUrl = `https://wa.me/${DHARIGA_WHATSAPP_NUMBER}?text=${encodeURIComponent(
              `Hello DHARIGA Studio, could you share an update on my order ${order.orderNumber}?`
            )}`;
            return (
              <article
                key={order.orderNumber}
                className="rounded-2xl bg-[#FAF8F5] border border-[#222222]/10 p-4"
              >
                <div className="flex items-start justify-between gap-2 pb-3 border-b border-[#222222]/8">
                  <div>
                    <p className="text-[12px] font-semibold text-[#222222] tabular-nums">
                      {order.orderNumber}
                    </p>
                    <p className="text-[11px] text-[#222222]/55 mt-0.5">{order.placedAt}</p>
                  </div>
                  <span className="text-[11px] font-medium text-[#6B1D2F] text-right">
                    {order.status}
                  </span>
                </div>

                <div className="py-3 space-y-2.5">
                  {order.items.map((item, idx) => (
                    <div key={`${item.itemCode}-${idx}`} className="flex items-center gap-3">
                      <div className="w-11 aspect-[3/4] rounded-lg overflow-hidden bg-[#F2ECE3] shrink-0">
                        <ProductImage
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[13px] font-medium text-[#222222] truncate">
                          {item.name}
                        </p>
                        <p className="text-[11px] text-[#222222]/55">
                          {item.itemCode} · Size {item.size} · Qty {item.quantity}
                        </p>
                      </div>
                      <span className="text-[13px] font-semibold tabular-nums text-[#222222]">
                        {formatINR(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-3 border-t border-[#222222]/8 flex items-center justify-between gap-2">
                  <div>
                    <span className="text-[11px] text-[#222222]/55 block">
                      {order.customer.paymentMethod === 'COD'
                        ? 'Cash on Delivery'
                        : 'UPI on Confirmation'}
                    </span>
                    <span className="text-[14.5px] font-semibold tabular-nums text-[#222222]">
                      {formatINR(order.total)}
                    </span>
                  </div>
                  <a
                    href={trackUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-9 px-3.5 rounded-lg border border-[#C59B5F] text-[#6B1D2F] text-[12px] font-medium inline-flex items-center gap-1.5 hover:bg-[#F2ECE3] transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Order Help</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Studio Concierge */}
      <div className="mt-7 pt-5 border-t border-[#222222]/8">
        <p className="text-[11px] font-medium tracking-[0.08em] text-[#8E6C3B]">
          DHARIGA STUDIO CONCIERGE
        </p>
        <h3 className="mt-1 font-serif text-[18px] font-semibold text-[#222222]">
          Need help with sizing or custom stitching?
        </h3>
        <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#222222]/68">
          Our boutique stylists assist with custom measurements, fabric drape videos, and Pan-India express dispatches daily from 10 AM to 8 PM IST.
        </p>
        <a
          href={conciergeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3.5 inline-flex items-center gap-2 h-11 px-4 rounded-xl border border-[#C59B5F] text-[#6B1D2F] text-[13px] font-medium hover:bg-[#F2ECE3] transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Message DHARIGA on WhatsApp</span>
        </a>
      </div>
    </section>
  );
}
