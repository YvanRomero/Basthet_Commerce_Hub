import type { ProductEntry, TemplateId } from './catalogTypes';
import { TEMPLATE_REGISTRY } from './templateRegistry';

/**
 * Clearly labeled sample demonstration data for previewing the 10 templates.
 * Never presented as a live offer, real price, or active affiliate link.
 */
export function buildSampleProductForTemplate(templateId: TemplateId): ProductEntry {
  const tpl = TEMPLATE_REGISTRY[templateId];
  return {
    slug: `sample-${templateId}`,
    skuOrIsbn: `SAMPLE-${tpl.number}`,
    title: `Sample Preview — ${tpl.name}`,
    brand: 'Sample Brand (Demo Only)',
    category: tpl.categoryFocus,
    templateId,
    merchant: 'Sample Merchant (Not Live)',
    verifiedPrice: null,
    currency: 'USD',
    availability: 'Sample preview only — no live merchant check performed',
    checkedAt: null,
    affiliateUrl: null,
    imageUrl: null,
    imageAlt: `Sample preview placeholder for ${tpl.name}`,
    description:
      'This is a clearly labeled template preview using sample structure. No real product, price, discount, availability, or affiliate link is claimed here.',
    highlights: [
      `Template ${tpl.number}: ${tpl.name}`,
      tpl.summary,
      'Verified vs unavailable data fields are explicitly separated.',
    ],
    comparisons: [
      {
        merchant: 'Sample Merchant A (Unverified Preview)',
        price: null,
        shipping: null,
        tax: null,
        total: null,
        checkedAt: null,
        available: false,
        verified: false,
      },
    ],
    isVerified: false,
    isSampleDemo: true,
    campaignTag: `Template Preview ${tpl.number}`,
  };
}
