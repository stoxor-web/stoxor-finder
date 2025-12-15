// Favorites and Wishlists management
// Uses localStorage - can be synced to Firebase later

export interface Wishlist {
  id: string;
  name: string;
  productIds: string[];
  createdAt: string;
}

const FAVORITES_KEY = 'stoxor_favorites';
const WISHLISTS_KEY = 'stoxor_wishlists';

/**
 * Get user's favorites
 */
export function getFavorites(): string[] {
  try {
    return JSON.parse(localStorage.getItem(FAVORITES_KEY) || '[]');
  } catch {
    return [];
  }
}

/**
 * Save favorites
 */
function saveFavorites(favorites: string[]): void {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
}

/**
 * Add product to favorites
 */
export function addToFavorites(productId: string): string[] {
  const favorites = getFavorites();
  if (!favorites.includes(productId)) {
    favorites.push(productId);
    saveFavorites(favorites);
  }
  return favorites;
}

/**
 * Remove product from favorites
 */
export function removeFromFavorites(productId: string): string[] {
  const favorites = getFavorites().filter(id => id !== productId);
  saveFavorites(favorites);
  return favorites;
}

/**
 * Toggle favorite status
 */
export function toggleFavorite(productId: string): { favorites: string[]; isFavorite: boolean } {
  const favorites = getFavorites();
  const isFavorite = favorites.includes(productId);
  
  if (isFavorite) {
    return { favorites: removeFromFavorites(productId), isFavorite: false };
  } else {
    return { favorites: addToFavorites(productId), isFavorite: true };
  }
}

/**
 * Check if product is favorite
 */
export function isFavorite(productId: string): boolean {
  return getFavorites().includes(productId);
}

// Wishlists

/**
 * Get all wishlists
 */
export function getWishlists(): Wishlist[] {
  try {
    return JSON.parse(localStorage.getItem(WISHLISTS_KEY) || '[]');
  } catch {
    return [];
  }
}

/**
 * Save wishlists
 */
function saveWishlists(wishlists: Wishlist[]): void {
  localStorage.setItem(WISHLISTS_KEY, JSON.stringify(wishlists));
}

/**
 * Create new wishlist
 */
export function createWishlist(name: string): Wishlist {
  const wishlists = getWishlists();
  const newWishlist: Wishlist = {
    id: `wishlist_${Date.now()}`,
    name,
    productIds: [],
    createdAt: new Date().toISOString(),
  };
  wishlists.push(newWishlist);
  saveWishlists(wishlists);
  return newWishlist;
}

/**
 * Rename wishlist
 */
export function renameWishlist(wishlistId: string, newName: string): Wishlist | null {
  const wishlists = getWishlists();
  const wishlist = wishlists.find(w => w.id === wishlistId);
  if (wishlist) {
    wishlist.name = newName;
    saveWishlists(wishlists);
    return wishlist;
  }
  return null;
}

/**
 * Delete wishlist
 */
export function deleteWishlist(wishlistId: string): void {
  const wishlists = getWishlists().filter(w => w.id !== wishlistId);
  saveWishlists(wishlists);
}

/**
 * Add product to wishlist
 */
export function addToWishlist(wishlistId: string, productId: string): Wishlist | null {
  const wishlists = getWishlists();
  const wishlist = wishlists.find(w => w.id === wishlistId);
  if (wishlist && !wishlist.productIds.includes(productId)) {
    wishlist.productIds.push(productId);
    saveWishlists(wishlists);
    return wishlist;
  }
  return wishlist;
}

/**
 * Remove product from wishlist
 */
export function removeFromWishlist(wishlistId: string, productId: string): Wishlist | null {
  const wishlists = getWishlists();
  const wishlist = wishlists.find(w => w.id === wishlistId);
  if (wishlist) {
    wishlist.productIds = wishlist.productIds.filter(id => id !== productId);
    saveWishlists(wishlists);
    return wishlist;
  }
  return null;
}

/**
 * Get wishlist by ID
 */
export function getWishlistById(wishlistId: string): Wishlist | undefined {
  return getWishlists().find(w => w.id === wishlistId);
}
