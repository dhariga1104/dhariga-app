import {
  ArrowLeft,
  Check,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
} from 'lucide-react';
import { FormEvent, useMemo, useState } from 'react';
import {
  buildBagWhatsAppMessage,
  buildBagWhatsAppUrl,
  formatINR,
  FREE_DELIVERY_THRESHOLD,
  getProductById,
  STANDARD_DELIVERY_FEE,
} from '../data/products';
import { BagItem, CustomerDetails, OrderRecord } from '../types';
import { ProductImage } from './BrandLogo';

interface BagViewProps {
  items: BagItem[];
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onBrowseShop: () => void;
  onCompleteOrder: (customer: CustomerDetails) => OrderRecord;
  onViewOrders: () => void;
}

type BagStep = 'bag' | 'whatsapp' | 'checkout' | 'confirmed';

export function BagView({
  items,
  onUpdateQuantity,
  onRemoveItem,
  onBrowseShop,
  onCompleteOrder,
  onViewOrders,
}: BagViewProps) {
  const [step, setStep] = useState<BagStep>('bag');
  const [copiedMessage, setCopiedMessage] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);
  const [formError, setFormError] = useState('');
  const [customer, setCustomer] = useState<CustomerDetails>({
    fullName: '',
    phone: '',
    address: '',
    city: '',
    pincode: '',
    paymentMethod: 'COD',
  });

  const enrichedItems = useMemo(() => {
    return items
      .map((item) => {
        const product = getProductById(item.productId);
        return product ? { item, product } : null;
      })
      .filter((entry): entry is NonNullable<typeof entry> => entry !== null);
  }, [items]);

  const subtotal = useMemo(
    () =>
      enrichedItems.reduce(
        (sum, { item, product }) => sum + product.price * item.quantity,
        0
      ),
    [enrichedItems]
  );

  const shipping =
    subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD
      ? 0
      : STANDARD_DELIVERY_FEE;
  const total = subtotal + shipping;
  const remainingForFreeShipping = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const shippingProgress = Math.min(100, Math.round((subtotal / FREE_DELIVERY_THRESHOLD) * 100));

  const whatsappMessage = useMemo(
    () => buildBagWhatsAppMessage(items, subtotal, shipping, customer),
    [items, subtotal, shipping, customer]
  );

  const handleCopyWhatsApp = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(whatsappMessage).catch(() => {});
    }
    setCopiedMessage(true);
    setTimeout(() => setCopiedMessage(false), 2000);
  };

  const handlePlaceOrder = (e: FormEvent) => {
    e.preventDefault();
    const cleanedPhone = customer.phone.replace(/\D/g, '');
    const cleanedPin = customer.pincode.replace(/\D/g, '');

    if (!customer.fullName.trim()) {
      setFormError('Please enter your full name.');
      return;
    }
    if (cleanedPhone.length < 10) {
      setFormError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }
    if (!customer.address.trim() || !customer.city.trim()) {
      setFormError('Please enter your complete delivery address and city.');
      return;
    }
    if (cleanedPin.length !== 6) {
      setFormError('Please enter a valid 6-digit pincode.');
      return;
    }

    setFormError('');
    const record = onCompleteOrder({
      ...customer,
      phone: cleanedPhone.slice(-10),
      pincode: cleanedPin,
    });
    setConfirmedOrder(record);
    setStep('confirmed');
  };

  if (step === 'confirmed' && confirmedOrder) {
    return (
      <section className="px-4 py-6">
        <div className="rounded-2xl bg-[#F2ECE3]/75 border border-[#C59B5F]/40 p-5 text-center">
          <div className="w-12 h-12 rounded-full bg-[#6B1D2F] text-[#FAF8F5] flex items-center justify-center mx-auto">
            <Check className="w-6 h-6 stroke-[2.2]" />
          </div>
          <p className="mt-3 text-[11px] font-medium tracking-[0.1em] text-[#8E6C3B]">
            ORDER CONFIRMED
          </p>
          <h2 className="mt-1 font-serif text-[24px] font-semibold text-[#222222]">
            Thank you, {confirmedOrder.customer.fullName.split(' ')[0]}
          </h2>
          <p className="mt-1.5 text-[13px] text-[#222222]/70">
            Order <span className="font-semibold text-[#222222]">{confirmedOrder.orderNumber}</span> ·{' '}
            {confirmedOrder.status}
          </p>
        </div>

        <div className="mt-5 border-t border-[#222222]/10 pt-4">
          <h3 className="font-serif text-[16px] font-semibold text-[#222222] mb-3">
            Order Summary
          </h3>
          <div className="space-y-3">
            {confirmedOrder.items.map((item, idx) => (
              <div
                key={`${item.itemCode}-${item.size}-${idx}`}
                className="flex items-center justify-between gap-3 text-[13px]"
              >
                <div className="min-w-0">
                  <p className="font-medium text-[#222222] truncate">{item.name}</p>
                  <p className="text-[11.5px] text-[#222222]/55">
                    {item.itemCode} · Size {item.size} · Qty {item.quantity}
                  </p>
                </div>
                <span className="font-semibold tabular-nums text-[#222222] shrink-0">
                  {formatINR(item.unitPrice * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-4 pt-3 border-t border-[#222222]/8 space-y-1.5 text-[13px]">
            <div className="flex justify-between text-[#222222]/70">
              <span>Payment Mode</span>
              <span className="font-medium text-[#222222]">
                {confirmedOrder.customer.paymentMethod === 'COD'
                  ? 'Cash on Delivery'
                  : 'UPI on Confirmation'}
              </span>
            </div>
            <div className="flex justify-between text-[#222222]/70">
              <span>Delivery To</span>
              <span className="font-medium text-[#222222] text-right">
                {confirmedOrder.customer.city} — {confirmedOrder.customer.pincode}
              </span>
            </div>
            <div className="flex justify-between pt-2 text-[15px] font-semibold text-[#222222]">
              <span>Total Payable</span>
              <span className="tabular-nums text-[#6B1D2F]">
                {formatINR(confirmedOrder.total)}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-6 space-y-2.5">
          <button
            type="button"
            onClick={() => {
              setStep('bag');
              onViewOrders();
            }}
            className="w-full h-12 rounded-xl bg-[#6B1D2F] text-[#FAF8F5] text-[13.5px] font-medium hover:bg-[#521423] transition-colors"
          >
            View in My Orders
          </button>
          <button
            type="button"
            onClick={() => {
              setStep('bag');
              onBrowseShop();
            }}
            className="w-full h-11 rounded-xl border border-[#222222]/15 text-[#222222] text-[13px] font-medium hover:bg-[#F2ECE3] transition-colors"
          >
            Continue Shopping
          </button>
        </div>
      </section>
    );
  }

  if (enrichedItems.length === 0) {
    return (
      <section className="px-4 py-16 text-center">
        <div className="w-14 h-14 rounded-2xl bg-[#F2ECE3] text-[#6B1D2F] flex items-center justify-center mx-auto">
          <ShoppingBag className="w-6 h-6 stroke-[1.6]" />
        </div>
        <h2 className="mt-4 font-serif text-[22px] font-semibold text-[#222222]">
          Your shopping bag is empty
        </h2>
        <p className="mt-1.5 text-[13px] text-[#222222]/60 max-w-[260px] mx-auto leading-relaxed">
          Explore handcrafted stitched kurtis, everyday mulmul cottons, and festive designer silhouettes.
        </p>
        <button
          type="button"
          onClick={onBrowseShop}
          className="mt-6 px-6 h-11 rounded-xl bg-[#6B1D2F] text-[#FAF8F5] text-[13.5px] font-medium hover:bg-[#521423] transition-colors"
        >
          Explore Collection
        </button>
      </section>
    );
  }

  if (step === 'whatsapp') {
    return (
      <section className="px-4 py-4 pb-8">
        <button
          type="button"
          onClick={() => setStep('bag')}
          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#6B1D2F] py-1 mb-3"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Bag</span>
        </button>

        <h2 className="font-serif text-[22px] font-semibold text-[#222222]">
          WhatsApp Order Summary
        </h2>
        <p className="mt-1 text-[13px] text-[#222222]/65">
          Send your curated pieces directly to our DHARIGA stylist for quick confirmation and custom fit support.
        </p>

        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <label className="block">
            <span className="text-[11px] font-medium text-[#222222]/65">Your Name (optional)</span>
            <input
              type="text"
              placeholder="Ananya Sharma"
              value={customer.fullName}
              onChange={(e) => setCustomer((prev) => ({ ...prev, fullName: e.target.value }))}
              className="mt-1 w-full h-10 px-3 rounded-lg bg-[#FAF8F5] border border-[#222222]/15 text-[13px] focus:outline-none focus:border-[#6B1D2F]"
            />
          </label>
          <label className="block">
            <span className="text-[11px] font-medium text-[#222222]/65">City (optional)</span>
            <input
              type="text"
              placeholder="Bengaluru"
              value={customer.city}
              onChange={(e) => setCustomer((prev) => ({ ...prev, city: e.target.value }))}
              className="mt-1 w-full h-10 px-3 rounded-lg bg-[#FAF8F5] border border-[#222222]/15 text-[13px] focus:outline-none focus:border-[#6B1D2F]"
            />
          </label>
        </div>

        <div className="mt-4 rounded-xl bg-[#F2ECE3] border border-[#C59B5F]/35 p-3.5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-medium text-[#8E6C3B]">
              Pre-filled Message Preview
            </span>
            <button
              type="button"
              onClick={handleCopyWhatsApp}
              className="inline-flex items-center gap-1 text-[11.5px] font-medium text-[#6B1D2F]"
            >
              {copiedMessage ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
          <pre className="whitespace-pre-wrap font-sans text-[12px] leading-relaxed text-[#222222]/85">
            {whatsappMessage}
          </pre>
        </div>

        <div className="mt-5 space-y-2.5">
          <a
            href={buildBagWhatsAppUrl(whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full h-12 rounded-xl bg-[#6B1D2F] text-[#FAF8F5] text-[13.5px] font-medium flex items-center justify-center gap-2 hover:bg-[#521423] transition-colors shadow-sm"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Open WhatsApp &amp; Send Order</span>
          </a>
          <button
            type="button"
            onClick={() => setStep('checkout')}
            className="w-full h-11 rounded-xl border border-[#222222]/15 text-[#222222] text-[13px] font-medium hover:bg-[#F2ECE3] transition-colors"
          >
            Or Complete Direct COD / UPI Checkout
          </button>
        </div>
      </section>
    );
  }

  if (step === 'checkout') {
    return (
      <section className="px-4 py-4 pb-8">
        <button
          type="button"
          onClick={() => setStep('bag')}
          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#6B1D2F] py-1 mb-3"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Bag</span>
        </button>

        <h2 className="font-serif text-[22px] font-semibold text-[#222222]">
          Delivery Details
        </h2>
        <p className="mt-1 text-[12.5px] text-[#222222]/60">
          Pan-India insured shipping · Total Payable{' '}
          <span className="font-semibold text-[#6B1D2F] tabular-nums">{formatINR(total)}</span>
        </p>

        <form onSubmit={handlePlaceOrder} className="mt-4 space-y-3.5">
          <label className="block">
            <span className="text-[12px] font-medium text-[#222222]/80">Full Name</span>
            <input
              type="text"
              required
              placeholder="e.g. Meenakshi Iyer"
              value={customer.fullName}
              onChange={(e) => setCustomer((prev) => ({ ...prev, fullName: e.target.value }))}
              className="mt-1 w-full h-11 px-3 rounded-xl bg-[#FAF8F5] border border-[#222222]/18 text-[13.5px] focus:outline-none focus:border-[#6B1D2F]"
            />
          </label>

          <label className="block">
            <span className="text-[12px] font-medium text-[#222222]/80">Mobile Number</span>
            <input
              type="tel"
              required
              placeholder="10-digit WhatsApp / mobile number"
              value={customer.phone}
              onChange={(e) => setCustomer((prev) => ({ ...prev, phone: e.target.value }))}
              className="mt-1 w-full h-11 px-3 rounded-xl bg-[#FAF8F5] border border-[#222222]/18 text-[13.5px] focus:outline-none focus:border-[#6B1D2F]"
            />
          </label>

          <label className="block">
            <span className="text-[12px] font-medium text-[#222222]/80">Street Address</span>
            <textarea
              required
              rows={2}
              placeholder="House / Flat no., Street, Landmark"
              value={customer.address}
              onChange={(e) => setCustomer((prev) => ({ ...prev, address: e.target.value }))}
              className="mt-1 w-full p-3 rounded-xl bg-[#FAF8F5] border border-[#222222]/18 text-[13.5px] focus:outline-none focus:border-[#6B1D2F] resize-none"
            />
          </label>

          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="text-[12px] font-medium text-[#222222]/80">City</span>
              <input
                type="text"
                required
                placeholder="e.g. Jaipur"
                value={customer.city}
                onChange={(e) => setCustomer((prev) => ({ ...prev, city: e.target.value }))}
                className="mt-1 w-full h-11 px-3 rounded-xl bg-[#FAF8F5] border border-[#222222]/18 text-[13.5px] focus:outline-none focus:border-[#6B1D2F]"
              />
            </label>
            <label className="block">
              <span className="text-[12px] font-medium text-[#222222]/80">Pincode</span>
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                required
                placeholder="6-digit PIN"
                value={customer.pincode}
                onChange={(e) => setCustomer((prev) => ({ ...prev, pincode: e.target.value }))}
                className="mt-1 w-full h-11 px-3 rounded-xl bg-[#FAF8F5] border border-[#222222]/18 text-[13.5px] tabular-nums focus:outline-none focus:border-[#6B1D2F]"
              />
            </label>
          </div>

          <div className="pt-1">
            <span className="text-[12px] font-medium text-[#222222]/80 block mb-2">
              Payment Preference
            </span>
            <div className="grid grid-cols-2 gap-2.5">
              {(['COD', 'UPI'] as const).map((method) => {
                const active = customer.paymentMethod === method;
                return (
                  <button
                    key={method}
                    type="button"
                    onClick={() => setCustomer((prev) => ({ ...prev, paymentMethod: method }))}
                    className={`h-11 rounded-xl border text-[13px] font-medium transition-colors ${
                      active
                        ? 'bg-[#6B1D2F] text-[#FAF8F5] border-[#6B1D2F]'
                        : 'bg-[#FAF8F5] text-[#222222] border-[#222222]/15'
                    }`}
                  >
                    {method === 'COD' ? 'Cash on Delivery' : 'UPI on Confirmation'}
                  </button>
                );
              })}
            </div>
          </div>

          {formError && (
            <p className="text-[12.5px] font-medium text-[#6B1D2F] bg-[#6B1D2F]/8 rounded-lg px-3 py-2">
              {formError}
            </p>
          )}

          <button
            type="submit"
            className="mt-2 w-full h-12 rounded-xl bg-[#6B1D2F] text-[#FAF8F5] text-[13.5px] font-medium hover:bg-[#521423] active:scale-[0.98] transition-all shadow-sm"
          >
            Confirm Order · {formatINR(total)}
          </button>
        </form>
      </section>
    );
  }

  return (
    <section className="px-4 py-4 pb-8">
      <div className="flex items-baseline justify-between mb-3">
        <h2 className="font-serif text-[22px] font-semibold text-[#222222]">
          Shopping Bag
        </h2>
        <span className="text-[12px] text-[#222222]/60 tabular-nums">
          {items.reduce((sum, i) => sum + i.quantity, 0)} items
        </span>
      </div>

      {/* Free Delivery Progress */}
      <div className="rounded-xl bg-[#F2ECE3] px-3.5 py-2.5 mb-4">
        <div className="flex items-center gap-2 text-[12px] text-[#222222]/85">
          <Truck className="w-4 h-4 text-[#6B1D2F] shrink-0" />
          {remainingForFreeShipping === 0 ? (
            <span>
              You unlocked <strong className="font-semibold text-[#6B1D2F]">Free Pan-India Delivery</strong>
            </span>
          ) : (
            <span>
              Add <strong className="font-semibold tabular-nums">{formatINR(remainingForFreeShipping)}</strong> more for Free Pan-India Delivery
            </span>
          )}
        </div>
        <div className="mt-2 h-1 w-full rounded-full bg-[#222222]/10 overflow-hidden">
          <div
            className="h-full rounded-full bg-[#C59B5F] transition-all duration-300"
            style={{ width: `${shippingProgress}%` }}
          />
        </div>
      </div>

      {/* Itemized List */}
      <div className="divide-y divide-[#222222]/8">
        {enrichedItems.map(({ item, product }) => (
          <div key={item.key} className="py-3.5 flex gap-3.5">
            <div className="w-[74px] aspect-[3/4] rounded-xl overflow-hidden bg-[#F2ECE3] shrink-0">
              <ProductImage
                src={product.image}
                alt={product.name}
                className={`w-full h-full object-cover ${product.imagePosition || 'object-top'}`}
              />
            </div>

            <div className="flex-1 min-w-0 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-[10.5px] font-medium tracking-[0.06em] text-[#8E6C3B]">
                      {product.itemCode}
                    </p>
                    <h3 className="font-sans text-[13.5px] font-medium text-[#222222] leading-snug line-clamp-2">
                      {product.name}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemoveItem(item.key)}
                    className="p-1.5 -mr-1.5 text-[#222222]/45 hover:text-[#6B1D2F] transition-colors"
                    aria-label={`Remove ${product.name}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <p className="mt-1 text-[12px] text-[#222222]/65">
                  Size: <span className="font-medium text-[#222222]">{item.size}</span>
                </p>

                {item.size === 'Custom Fit' && item.customMeasurements && (
                  <p className="mt-0.5 text-[11px] text-[#6B1D2F] leading-snug">
                    {[
                      item.customMeasurements.bust ? `Bust ${item.customMeasurements.bust}"` : '',
                      item.customMeasurements.waist ? `Waist ${item.customMeasurements.waist}"` : '',
                      item.customMeasurements.length ? `Len ${item.customMeasurements.length}"` : '',
                      item.customMeasurements.note ? item.customMeasurements.note : '',
                    ]
                      .filter(Boolean)
                      .join(' · ')}
                  </p>
                )}
              </div>

              <div className="mt-2.5 flex items-center justify-between">
                <div className="inline-flex items-center border border-[#222222]/15 rounded-lg bg-[#FAF8F5]">
                  <button
                    type="button"
                    onClick={() => onUpdateQuantity(item.key, -1)}
                    className="w-8 h-8 flex items-center justify-center text-[#222222] hover:bg-[#F2ECE3] rounded-l-lg"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-7 text-center text-[12.5px] font-semibold tabular-nums">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => onUpdateQuantity(item.key, 1)}
                    className="w-8 h-8 flex items-center justify-center text-[#222222] hover:bg-[#F2ECE3] rounded-r-lg"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <span className="text-[14.5px] font-semibold tabular-nums text-[#222222]">
                  {formatINR(product.price * item.quantity)}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Totals */}
      <div className="mt-4 pt-4 border-t border-[#222222]/10 space-y-2 text-[13.5px]">
        <div className="flex justify-between text-[#222222]/70">
          <span>Subtotal</span>
          <span className="tabular-nums font-medium text-[#222222]">{formatINR(subtotal)}</span>
        </div>
        <div className="flex justify-between text-[#222222]/70">
          <span>Pan-India Delivery</span>
          <span className="tabular-nums font-medium text-[#6B1D2F]">
            {shipping === 0 ? 'Free' : formatINR(shipping)}
          </span>
        </div>
        <div className="flex justify-between pt-2.5 border-t border-[#222222]/8 text-[15.5px] font-semibold text-[#222222]">
          <span>Total</span>
          <span className="tabular-nums">{formatINR(total)}</span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-5 space-y-2.5">
        <button
          type="button"
          onClick={() => setStep('checkout')}
          className="w-full h-12 rounded-xl bg-[#6B1D2F] text-[#FAF8F5] text-[13.5px] font-medium hover:bg-[#521423] active:scale-[0.98] transition-all shadow-sm"
        >
          Proceed to Checkout · {formatINR(total)}
        </button>

        <button
          type="button"
          onClick={() => setStep('whatsapp')}
          className="w-full h-12 rounded-xl border border-[#C59B5F] bg-[#FAF8F5] text-[#6B1D2F] text-[13.5px] font-medium flex items-center justify-center gap-2 hover:bg-[#F2ECE3] active:scale-[0.98] transition-all"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Order via WhatsApp</span>
        </button>
      </div>
    </section>
  );
}
