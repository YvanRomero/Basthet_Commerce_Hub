export type TemplateId =
  | 'best-price-deal'
  | 'amazon-product-spotlight'
  | 'books-reading-deals'
  | 'technology-gadgets'
  | 'home-everyday-essentials'
  | 'seasonal-offers'
  | 'limited-time-deals'
  | 'smart-product-bundles'
  | 'product-price-comparison'
  | 'best-value-collections';

export interface ComparisonEntry {
  merchant: string;
  price: number | null;
  shipping: number | null;
  tax: number | null;
  total: number | null;
  checkedAt: string | null;
  available: boolean;
  verified: boolean;
}

export interface ProductEntry {
  slug: string;
  skuOrIsbn: string;
  title: string;
  brand: string;
  category: string;
  templateId: TemplateId;
  merchant: string;
  verifiedPrice: number | null;
  currency: string;
  availability: string;
  checkedAt: string | null;
  affiliateUrl: string | null;
  imageUrl: string | null;
  imageAlt: string;
  description: string;
  highlights: string[];
  comparisons: ComparisonEntry[];
  isVerified: boolean;
  isSampleDemo?: boolean;
  campaignTag?: string;
}

export interface TemplateDefinition {
  id: TemplateId;
  number: string;
  name: string;
  categoryFocus: string;
  summary: string;
  accentHex: string;
}
