import { BagItem, CategoryFilter, CustomerDetails, Product, TrustBadge } from '../types';

export const DHARIGA_WHATSAPP_NUMBER = '917010105941';
export const FREE_DELIVERY_THRESHOLD = 1999;
export const STANDARD_DELIVERY_FEE = 99;

export const HERO_IMAGE = '/src/assets/images/hero_dhariga_editorial_1796706088914.jpg';

export const CATEGORY_TABS: CategoryFilter[] = [
  'All',
  'Stitched Kurtis',
  'Designer Wear',
  'Festive',
  'Everyday Cotton',
];

export const TRUST_BADGES: TrustBadge[] = [
  {
    id: 'fabrics',
    label: 'Premium Fabrics',
    title: 'Handpicked Indian Weaves',
    summary:
      'Every DHARIGA silhouette is cut from breathable natural-fiber textiles sourced directly from loom clusters in Chanderi, Lucknow, Bhuj, and Bhagalpur.',
    highlights: [
      'Pre-washed natural cottons and silk blends to minimize shrinkage',
      'Soft mulmul cotton lining included on sheer and festive silks',
      'Colorfast artisanal dyes tested for Indian summers',
    ],
  },
  {
    id: 'custom-fit',
    label: 'Custom Fit',
    title: 'Tailored to Your Measurements',
    summary:
      'Select Custom Fit on any stitched kurti or designer set to enter your bust, waist, and preferred hemline length at zero extra tailoring charge.',
    highlights: [
      'Master boutique tailors finish every piece with 2-inch inner margin',
      'Custom sleeve length & neckline depth notes supported',
      'Dispatched within 4–5 business days after measurement verification',
    ],
  },
  {
    id: 'delivery',
    label: 'Pan-India Delivery',
    title: 'Tracked Express Shipping',
    summary:
      'Complimentary insured delivery across 19,000+ Indian pincodes on orders of ₹1,999 and above, with Cash on Delivery available nationwide.',
    highlights: [
      'Free Pan-India delivery on orders ₹1,999+ (₹99 below threshold)',
      'Ready-to-ship stitched kurtis dispatch within 48 hours',
      'Easy 7-day size exchange for standard sizes',
    ],
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp Order',
    title: 'Personal Boutique Stylist',
    summary:
      'Prefer ordering over chat? Send your curated bag or any single item code directly to our Dhariga studio stylist on WhatsApp for fabric videos and fit advice.',
    highlights: [
      'Instant pre-filled order message with item codes and sizes',
      'Request live fabric drape videos before confirming',
      'Studio stylist assistance daily, 10 AM – 8 PM IST',
    ],
  },
];

export const SIZE_GUIDE_ROWS = [
  { size: 'S', bust: '36"', waist: '30"', hip: '38"', length: '44"' },
  { size: 'M', bust: '38"', waist: '32"', hip: '40"', length: '45"' },
  { size: 'L', bust: '40"', waist: '34"', hip: '42"', length: '45"' },
  { size: 'XL', bust: '42"', waist: '36"', hip: '44"', length: '46"' },
  { size: 'XXL', bust: '44"', waist: '38"', hip: '46"', length: '46"' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'dg-stk-001',
    itemCode: 'DG-STK-001',
    name: 'Crimson Raw Cotton Silk Straight Kurti',
    subtitle: 'Pure raw cotton silk with scalloped neckline & woven buttis',
    category: 'Stitched Kurtis',
    tags: ['Stitched Kurtis'],
    price: 799,
    originalPrice: 1299,
    image: 'src/assets/images/dg-stk-001.jpg',
    imagePosition: 'object-top',
    fabric: 'Pure Raw Cotton Silk (Lightweight & Breathable)',
    craft: 'All-over subtle woven gold & ivory motifs with scalloped neckline',
    fit: 'Tailored straight silhouette, elbow-length sleeves, calf-length with side slits',
    care: 'Gentle hand wash separately in cold water; dry in shade',
    dispatch: 'Dispatches in 4–7 business days',
    description:
      'Crafted in breathable pure raw cotton silk, this deep crimson straight kurti features a graceful scalloped neckline and subtle all-over woven gold and ivory buttis. Tailored with elbow-length sleeves and a crisp straight fit for effortless everyday elegance and festive poise.',
    availableSizes: ['S', 'M', 'L', 'XL', 'XXL', 'Custom Fit'],
    highlight: 'Bestseller',
  },
  {
    id: 'dg-stk-001',
    itemCode: 'DG-STK-002',
    name: 'Aurelia Signature Straight Kurtis',
    subtitle: 'Pure raw cotton silk with scalloped neckline & woven buttiS',
    category: 'Everyday Cotton',
    tags: ['Everyday Cotton', 'Stitched Kurtis'],
    price: 799,
    originalPrice: 1299,
    image: 'src/assets/images/Black Dotted Kurti Catalog Portrait.png',
    imagePosition: 'object-top',
    fabric: 'Pure Raw Cotton Silk (Lightweight & Breathable)',
    craft: 'All-over subtle woven gold & ivory motifs with scalloped neckline',
    fit: 'Tailored straight silhouette, elbow-length sleeves, calf-length with side slits',
    care: 'Gentle hand wash separately in cold water; dry in shade',
    dispatch: 'Dispatches in 4–7 business days',
    description:
      'Crafted in breathable pure raw cotton silk, this deep crimson straight kurti features a graceful scalloped neckline and subtle all-over woven gold and ivory buttis. Tailored with elbow-length sleeves and a crisp straight fit for effortless everyday elegance and festive poise.',
    availableSizes: ['S', 'M', 'L', 'XL', 'XXL', 'Custom Fit'],
    highlight: 'Everyday Essential',
  },
  {
    id: 'kavya-emerald-anarkali',
    itemCode: 'DG-STK-003',
    name: 'Kavya Emerald Banarasi Anarkali',
    subtitle: 'Flared designer silk kurta with brocade yoke & organza dupatta',
    category: 'Designer Wear',
    tags: ['Designer Wear', 'Festive'],
    price: 999,
    originalPrice: 1399,
    image: 'src/assets/images/Lavender Kurti Garden Showcase.png',
    imagePosition: 'object-top',
    fabric: 'Raw Silk-Blend with Sheer Silk Organza Dupatta',
    craft: 'All-over subtle woven gold & ivory motifs with scalloped neckline',
    fit: 'Tailored straight silhouette, elbow-length sleeves, calf-length with side slits',
    care: 'Gentle hand wash separately in cold water; dry in shade',
    dispatch: 'Dispatches in 4–7 business days',
    description:
      'Crafted in breathable pure raw cotton silk, this deep crimson straight kurti features a graceful scalloped neckline and subtle all-over woven gold and ivory buttis. Tailored with elbow-length sleeves and a crisp straight fit for effortless everyday elegance and festive poise.',
    availableSizes: ['S', 'M', 'L', 'XL', 'XXL', 'Custom Fit'],
    highlight: 'Designer Edit',
  },
  {
    id: 'noor-ochre-gotapatti',
    itemCode: 'DG-FST-004',
    name: 'Noor Ochre Gota Patti Kurta Set',
    subtitle: 'Festive tussar silk A-line kurti with Rajasthani handwork',
    category: 'Festive',
    tags: ['Festive', 'Designer Wear'],
    price: 3690,
    image: '/src/assets/images/festive_ochre_gotapatti_1796706089807.jpg',
    imagePosition: 'object-top',
    fabric: 'Handloom Tussar Silk-Blend with Matching Tissue Dupatta',
    craft: 'Fine handcrafted silver-gold Rajasthani gota patti & marori work',
    fit: 'Graceful A-line kurta with relaxed straight trousers',
    care: 'Dry clean only',
    dispatch: 'Dispatches in 3–4 business days',
    description:
      'Bathed in warm festive saffron-ochre, the Noor kurta illuminates daytime celebrations and intimate gatherings. Artisans hand-appliqué fine gota patti florals along the yoke and sleeves for understated radiance.',
    availableSizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Custom Fit'],
    highlight: 'Festive Favorite',
  },
  {
    id: 'tara-indigo-ajrakh',
    itemCode: 'DG-STK-005',
    name: 'Tara Indigo Ajrakh Stitched Kurti',
    subtitle: 'Hand-block printed Kutch Ajrakh with antique brass buttons',
    category: 'Stitched Kurtis',
    tags: ['Stitched Kurtis', 'Everyday Cotton'],
    price: 1890,
    image: '/src/assets/images/kurti_indigo_ajrakh_1796706093218.jpg',
    imagePosition: 'object-top',
    fabric: 'Artisanal Cotton-Silk Slub (Natural Indigo Dye)',
    craft: 'Traditional hand-carved wooden block Ajrakh print & maroon piping',
    fit: 'Structured straight cut with front button placket & side pockets',
    care: 'Mild cold hand wash; natural indigo softens gracefully over time',
    dispatch: 'Ready to dispatch within 48 hours',
    description:
      'Crafted in natural-dyed Kutch Ajrakh cotton-silk, the Tara kurti brings heritage geometric block prints into a sharp modern cut. Finished with deep maroon piping, functional side pockets, and antique brass buttons.',
    availableSizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Custom Fit'],
    highlight: 'Artisan Craft',
  },
  {
    id: 'zoya-maroon-signature',
    itemCode: 'DG-DSW-006',
    name: 'Zoya Signature Maroon Zari Kurta',
    subtitle: 'DHARIGA signature raw silk kurta with antique gold embroidery',
    category: 'Designer Wear',
    tags: ['Designer Wear', 'Festive'],
    price: 4890,
    originalPrice: 5490,
    image: HERO_IMAGE,
    imagePosition: 'object-top',
    fabric: 'Pure Mulberry Raw Silk with Cotton Satin Lining',
    craft: 'Intricate zardozi & antique dabka vertical panel embroidery',
    fit: 'Elongated straight designer cut with tailored straight pants',
    care: 'Dry clean only; store wrapped in breathable muslin cloth',
    dispatch: 'Dispatches in 4–5 business days',
    description:
      'Our house signature in DHARIGA deep burgundy maroon. Vertical antique-gold embroidered borders elongate the silhouette, celebrating quiet luxury and modern Indian freedom for weddings, receptions, and festive evenings.',
    availableSizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Custom Fit'],
    highlight: 'House Signature',
  },
];

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((item) => item.id === id);
}

export function buildSingleProductWhatsAppUrl(
  product: Product,
  size: string,
  customNote?: string
): string {
  const lines = [
    'Hello DHARIGA Studio,',
    'I would like to order / inquire about this piece:',
    '',
    `• ${product.name}`,
    `• Item Code: ${product.itemCode}`,
    `• Size: ${size}`,
    `• Price: ${formatINR(product.price)}`,
  ];

  if (customNote) {
    lines.push(`• Custom Fit Details: ${customNote}`);
  }

  lines.push('', 'Please confirm availability and delivery timeline.');

  return `https://wa.me/${DHARIGA_WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildBagWhatsAppMessage(
  bagItems: BagItem[],
  subtotal: number,
  shipping: number,
  customer?: Partial<CustomerDetails>
): string {
  const lines: string[] = [
    'Hello DHARIGA Studio,',
    'I would like to place a WhatsApp Order:',
    '',
  ];

  bagItems.forEach((item, index) => {
    const product = getProductById(item.productId);
    if (!product) return;
    lines.push(
      `${index + 1}. ${product.name} (${product.itemCode})`,
      `   Size: ${item.size} | Qty: ${item.quantity} | ${formatINR(product.price * item.quantity)}`
    );
    if (item.size === 'Custom Fit' && item.customMeasurements) {
      const m = item.customMeasurements;
      const parts = [
        m.bust ? `Bust ${m.bust}"` : '',
        m.waist ? `Waist ${m.waist}"` : '',
        m.length ? `Length ${m.length}"` : '',
        m.note ? `Note: ${m.note}` : '',
      ].filter(Boolean);
      if (parts.length > 0) {
        lines.push(`   Custom Fit: ${parts.join(', ')}`);
      }
    }
  });

  lines.push(
    '',
    `Subtotal: ${formatINR(subtotal)}`,
    `Shipping: ${shipping === 0 ? 'FREE (Pan-India)' : formatINR(shipping)}`,
    `Total Payable: ${formatINR(subtotal + shipping)}`
  );

  if (customer?.fullName || customer?.city || customer?.phone) {
    lines.push('');
    if (customer.fullName) lines.push(`Name: ${customer.fullName}`);
    if (customer.phone) lines.push(`Phone: ${customer.phone}`);
    if (customer.city) lines.push(`City: ${customer.city}`);
  }

  return lines.join('\n');
}

export function buildBagWhatsAppUrl(message: string): string {
  return `https://wa.me/${DHARIGA_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
