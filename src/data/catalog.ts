export interface ProductItem {
  id: string;
  title: string;
  priceBdt: number;
  dailySales: number;
  growthRate: number;
  image?: string;
  variant?: 'kingleen-cable';
  partner: string;
}

export interface VipTierItem {
  id: string;
  level: string;
  brand: 'priyoshop' | 'daraz' | 'ajkerdeal' | 'rokomari' | 'chaldal' | 'pickaboo';
  brandTitle: string;
  balanceLimit: number;
  commissionRate: string;
  dailyOrdersLimit: number;
}

export interface PartnerItem {
  id: string;
  brand: 'daraz' | 'ebay' | 'tiktok' | 'aliexpress' | 'noon' | 'shein';
  name: string;
}

export interface HeroSlideItem {
  id: string;
  image: string;
  alt: string;
  showEbaySign?: boolean;
  caption?: string;
}

export const HERO_SLIDES: HeroSlideItem[] = [
  {
    id: 'slide-ebay',
    image: './src/assets/images/hero_ebay_campus_1796921098671.jpg',
    alt: 'eBay Global Marketplace Campus',
    showEbaySign: true,
  },
  {
    id: 'slide-hub',
    image: './src/assets/images/hero_commerce_hub_1796921097514.jpg',
    alt: 'Smart E-Commerce Fulfillment Hub',
    caption: 'Smart Global Fulfillment',
  },
  {
    id: 'slide-mall',
    image: './src/assets/images/hero_global_marketplace_1796921096945.jpg',
    alt: 'Partner Luxury Retail Showcase',
    caption: 'Verified Brand Partners',
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'snitch-jewelry',
    title: 'earrings and bracelet snitch - harry potter',
    priceBdt: 230.49,
    dailySales: 8,
    growthRate: 19,
    image: './src/assets/images/product_snitch_jewelry_1796921097429.jpg',
    partner: 'PriyoShop',
  },
  {
    id: 'friends-wallet-2',
    title: 'Friends wallet - 2',
    priceBdt: 228.04,
    dailySales: 8,
    growthRate: 47,
    image: './src/assets/images/product_friends_wallet_two_1796921096766.jpg',
    partner: 'Daraz',
  },
  {
    id: 'friends-wallet',
    title: 'Friends wallet - 1',
    priceBdt: 228.04,
    dailySales: 6,
    growthRate: 55,
    image: './src/assets/images/product_friends_wallet_1796920723677.jpg',
    partner: 'PriyoShop',
  },
  {
    id: 'harry-potter-wallet',
    title: 'Harry potter women wallet',
    priceBdt: 228.04,
    dailySales: 6,
    growthRate: 89,
    image: './src/assets/images/product_womens_wallet_1796920720865.jpg',
    partner: 'Daraz',
  },
  {
    id: 'havit-usbc-cable',
    title: 'Havit USB To TYPEC PU Braided Cable USB TYPEC',
    priceBdt: 229.26,
    dailySales: 5,
    growthRate: 72,
    image: './src/assets/images/product_braided_usbc_cable_1796920722531.jpg',
    partner: 'Pickaboo',
  },
  {
    id: 'fast-android-cable',
    title: 'Fast Charging Android USB Data Cable',
    priceBdt: 224.35,
    dailySales: 5,
    growthRate: 62,
    image: './src/assets/images/product_fast_usb_cable_1796920721438.jpg',
    partner: 'ajkerdeal.com',
  },
  {
    id: 'cute-cat-ring',
    title: 'cute cat ring',
    priceBdt: 80.12,
    dailySales: 5,
    growthRate: 41,
    image: './src/assets/images/product_cat_ring_1796920724063.jpg',
    partner: 'PriyoShop',
  },
  {
    id: 'kingleen-usbc-cable',
    title: 'Kingleen USBC Charging Cable',
    priceBdt: 344.01,
    dailySales: 4,
    growthRate: 19,
    variant: 'kingleen-cable',
    partner: 'Pickaboo',
  },
  {
    id: 'mobile-phone-holder',
    title: 'Mobile Phone Holder',
    priceBdt: 90.92,
    dailySales: 4,
    growthRate: 35,
    image: './src/assets/images/product_phone_holder_1796920723570.jpg',
    partner: 'Daraz',
  },
];

export const VIP_TIERS: VipTierItem[] = [
  {
    id: 'vip1',
    level: 'VIP1',
    brand: 'priyoshop',
    brandTitle: 'PriyoShop Retail',
    balanceLimit: 350,
    commissionRate: '5%',
    dailyOrdersLimit: 20,
  },
  {
    id: 'vip2',
    level: 'VIP2',
    brand: 'daraz',
    brandTitle: 'Daraz',
    balanceLimit: 500,
    commissionRate: '3.2%',
    dailyOrdersLimit: 25,
  },
  {
    id: 'vip3',
    level: 'VIP3',
    brand: 'ajkerdeal',
    brandTitle: 'ajkerdeal.com',
    balanceLimit: 1000,
    commissionRate: '3.6%',
    dailyOrdersLimit: 30,
  },
  {
    id: 'vip4',
    level: 'VIP4',
    brand: 'rokomari',
    brandTitle: 'রকমারি.com',
    balanceLimit: 3000,
    commissionRate: '4.1%',
    dailyOrdersLimit: 35,
  },
  {
    id: 'vip5',
    level: 'VIP5',
    brand: 'chaldal',
    brandTitle: 'Chaldal',
    balanceLimit: 5000,
    commissionRate: '4.6%',
    dailyOrdersLimit: 40,
  },
  {
    id: 'vip6',
    level: 'VIP6',
    brand: 'pickaboo',
    brandTitle: 'Pickaboo',
    balanceLimit: 10000,
    commissionRate: '5%',
    dailyOrdersLimit: 50,
  },
];

export const PARTNERS: PartnerItem[] = [
  { id: 'p-daraz', brand: 'daraz', name: 'Daraz' },
  { id: 'p-ebay', brand: 'ebay', name: 'eBay' },
  { id: 'p-tiktok', brand: 'tiktok', name: 'TikTok Shop' },
  { id: 'p-ali', brand: 'aliexpress', name: 'AliExpress' },
  { id: 'p-noon', brand: 'noon', name: 'Noon' },
  { id: 'p-shein', brand: 'shein', name: 'SHEIN' },
];
