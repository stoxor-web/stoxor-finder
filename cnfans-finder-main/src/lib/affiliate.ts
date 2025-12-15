// Affiliate link utilities

export const AFFILIATE_CODE = "212491";

export interface AffiliateProduct {
  id: string;
  originalUrl: string;
}

/**
 * Build CNFans affiliate link from product data
 * The product already contains the original URL with affiliate code
 */
export function buildCnfansLink(product: AffiliateProduct): string {
  // If product already has the affiliate URL, use it
  if (product.originalUrl) {
    return product.originalUrl;
  }
  
  // Fallback: construct the URL (though products should have originalUrl)
  return `https://cnfans.com/product?id=${product.id}&ref=${AFFILIATE_CODE}`;
}

/**
 * Track click on affiliate link (local storage for now)
 * Can be extended to Firebase Analytics later
 */
export function trackAffiliateClick(productId: string): void {
  try {
    const clicks = JSON.parse(localStorage.getItem('affiliate_clicks') || '{}');
    clicks[productId] = (clicks[productId] || 0) + 1;
    clicks['_total'] = (clicks['_total'] || 0) + 1;
    clicks['_lastClick'] = new Date().toISOString();
    localStorage.setItem('affiliate_clicks', JSON.stringify(clicks));
  } catch (error) {
    console.warn('Failed to track affiliate click:', error);
  }
}

/**
 * Get click statistics
 */
export function getClickStats(): { total: number; byProduct: Record<string, number> } {
  try {
    const clicks = JSON.parse(localStorage.getItem('affiliate_clicks') || '{}');
    const total = clicks['_total'] || 0;
    delete clicks['_total'];
    delete clicks['_lastClick'];
    return { total, byProduct: clicks };
  } catch {
    return { total: 0, byProduct: {} };
  }
}

/**
 * Open affiliate link in new tab and track click
 */
export function openAffiliateLink(product: AffiliateProduct): void {
  trackAffiliateClick(product.id);
  const url = buildCnfansLink(product);
  window.open(url, '_blank', 'noopener,noreferrer');
}
