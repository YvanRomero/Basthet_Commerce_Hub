import type { TemplateDefinition, TemplateId } from './catalogTypes';

export const TEMPLATE_REGISTRY: Record<TemplateId, TemplateDefinition> = {
  'best-price-deal': {
    id: 'best-price-deal',
    number: '01',
    name: 'Best Price Deal',
    categoryFocus: 'Value-first single offer',
    summary: 'Highlights verified total buyer cost, merchant transparency, and clear savings breakdown.',
    accentHex: '#00f59b',
  },
  'amazon-product-spotlight': {
    id: 'amazon-product-spotlight',
    number: '02',
    name: 'Amazon Product Spotlight',
    categoryFocus: 'Amazon Associates listings',
    summary: 'Focused merchant card with Prime/shipping notes, SKU/ASIN clarity, and associate disclosure.',
    accentHex: '#ff9900',
  },
  'books-reading-deals': {
    id: 'books-reading-deals',
    number: '03',
    name: 'Books & Reading Deals',
    categoryFocus: 'Print, ebooks & educational books',
    summary: 'Editorial layout displaying ISBN, format options, and reader value without fabricated reviews.',
    accentHex: '#ec4899',
  },
  'technology-gadgets': {
    id: 'technology-gadgets',
    number: '04',
    name: 'Technology & Gadgets',
    categoryFocus: 'Electronics & accessories',
    summary: 'Spec-driven layout with key hardware highlights and multi-store price verification.',
    accentHex: '#00d4ff',
  },
  'home-everyday-essentials': {
    id: 'home-everyday-essentials',
    number: '05',
    name: 'Home & Everyday Essentials',
    categoryFocus: 'Practical home goods',
    summary: 'Clean practical layout emphasizing durability, everyday utility, and delivered cost.',
    accentHex: '#22c55e',
  },
  'seasonal-offers': {
    id: 'seasonal-offers',
    number: '06',
    name: 'Seasonal Offers',
    categoryFocus: 'Holiday & calendar campaigns',
    summary: 'Campaign-framed offer card tied to verified seasonal availability windows.',
    accentHex: '#f97316',
  },
  'limited-time-deals': {
    id: 'limited-time-deals',
    number: '07',
    name: 'Limited-Time Deals',
    categoryFocus: 'Time-checked promotions',
    summary: 'Displays exact verification timestamp without misleading countdowns or fake scarcity.',
    accentHex: '#eab308',
  },
  'smart-product-bundles': {
    id: 'smart-product-bundles',
    number: '08',
    name: 'Smart Product Bundles',
    categoryFocus: 'Curated multi-item sets',
    summary: 'Itemized bundle breakdown distinguishing affiliate lists from single-checkout bundles.',
    accentHex: '#c026d3',
  },
  'product-price-comparison': {
    id: 'product-price-comparison',
    number: '09',
    name: 'Product Price Comparison',
    categoryFocus: 'Multi-merchant matrix',
    summary: 'Side-by-side merchant comparison table showing item price, shipping, tax, and total.',
    accentHex: '#38bdf8',
  },
  'best-value-collections': {
    id: 'best-value-collections',
    number: '10',
    name: 'Best Value Collections',
    categoryFocus: 'Curated thematic picks',
    summary: 'Structured collection spotlight with transparent selection criteria and merchant links.',
    accentHex: '#a855f7',
  },
};

export const TEMPLATE_LIST: TemplateDefinition[] = Object.values(TEMPLATE_REGISTRY);

export function getTemplateDefinition(id: string): TemplateDefinition {
  return TEMPLATE_REGISTRY[id as TemplateId] ?? TEMPLATE_REGISTRY['best-price-deal'];
}
