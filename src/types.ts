export type CategoryFilter =
  | 'All'
  | 'Stitched Kurtis'
  | 'Designer Wear'
  | 'Festive'
  | 'Everyday Cotton';

export type StandardSize = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL';
export type SizeOption = StandardSize | 'Custom Fit';

export interface CustomMeasurements {
  bust: string;
  waist: string;
  length: string;
  note: string;
}

export interface Product {
  id: string;
  itemCode: string;
  name: string;
  subtitle: string;
  category: Exclude<CategoryFilter, 'All'>;
  tags: Exclude<CategoryFilter, 'All'>[];
  price: number;
  originalPrice?: number;
  image: string;
  imagePosition?: string;
  fabric: string;
  craft: string;
  fit: string;
  care: string;
  dispatch: string;
  description: string;
  availableSizes: SizeOption[];
  highlight?: string;
}

export interface BagItem {
  key: string;
  productId: string;
  size: SizeOption;
  quantity: number;
  customMeasurements?: CustomMeasurements;
}

export interface CustomerDetails {
  fullName: string;
  phone: string;
  address: string;
  city: string;
  pincode: string;
  paymentMethod: 'COD' | 'UPI';
}

export interface OrderRecord {
  orderNumber: string;
  placedAt: string;
  status: 'Confirmed — Preparing Tailoring' | 'Confirmed — Ready to Dispatch';
  items: Array<{
    productId: string;
    itemCode: string;
    name: string;
    image: string;
    size: SizeOption;
    quantity: number;
    unitPrice: number;
    customMeasurements?: CustomMeasurements;
  }>;
  subtotal: number;
  shipping: number;
  total: number;
  customer: CustomerDetails;
}

export type AppTab = 'shop' | 'saved' | 'bag' | 'orders';

export type TrustBadgeId = 'fabrics' | 'custom-fit' | 'delivery' | 'whatsapp';

export interface TrustBadge {
  id: TrustBadgeId;
  label: string;
  title: string;
  summary: string;
  highlights: string[];
}
