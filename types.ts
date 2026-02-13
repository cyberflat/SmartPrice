
export interface PriceInfo {
  store: string;
  finalPrice: string;
  shippingFee: string;
  inStock: boolean;
  reliability: string;
  link: string;
}

export interface DiscountInfo {
  benefit: string;
  howToApply: string;
  discountAmount: string;
  expiry: string;
  finalEffectivePrice: string;
}

export interface AlternativeProduct {
  name: string;
  averagePrice: string;
  pros: string[];
  cons: string[];
  recommendedFor: string;
  vsOriginal: string;
}

export interface SalePrediction {
  recommendation: 'BUY_NOW' | 'WAIT';
  explanation: string;
  expectedSaleTiming?: string;
  expectedDiscountRange?: string;
}

export interface RefurbishedInfo {
  store: string;
  condition: string;
  price: string;
  savings: string;
  warranty: string;
  details: string;
}

export interface TrackerStep {
  step: string;
  description: string;
}

export interface OfflineStore {
  name: string;
  address: string;
  distance: string;
  status: string;
  mapUrl: string;
}

export interface AnalysisResult {
  productName: string;
  prices: PriceInfo[];
  discounts: DiscountInfo[];
  alternatives: AlternativeProduct[];
  prediction: SalePrediction;
  refurbished: RefurbishedInfo[];
  trackerSteps: TrackerStep[];
  offlineStores: OfflineStore[];
  groundingSources: Array<{title: string, uri: string}>;
}
