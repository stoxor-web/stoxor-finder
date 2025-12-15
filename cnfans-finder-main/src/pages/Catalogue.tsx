import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, Grid3X3, LayoutList } from 'lucide-react';
import { Layout } from '@/components/Layout';
import { ProductCard } from '@/components/ProductCard';
import { SearchBar } from '@/components/SearchBar';
import { ProductFilters, FilterState } from '@/components/ProductFilters';
import { CurrencyToggle } from '@/components/CurrencyToggle';
import { WishlistModal } from '@/components/WishlistModal';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { products, getProductById } from '@/data/products';
import { cn } from '@/lib/utils';

const Catalogue = () => {
  const [searchParams] = useSearchParams();
  const initialSearch = searchParams.get('search') || '';
  const initialBrand = searchParams.get('brand') || '';

  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [isGridView, setIsGridView] = useState(true);
  const [wishlistModal, setWishlistModal] = useState<{ isOpen: boolean; productId: string | null }>({
    isOpen: false,
    productId: null,
  });

  const maxPrice = Math.max(...products.map(p => p.priceCNY));

  const [filters, setFilters] = useState<FilterState>({
    brand: initialBrand,
    priceRange: [0, maxPrice],
    sortBy: 'recent',
  });

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        p =>
          p.title.toLowerCase().includes(query) ||
          p.brand.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query)
      );
    }

    // Brand filter
    if (filters.brand) {
      result = result.filter(p => p.brand === filters.brand);
    }

    // Price filter
    result = result.filter(
      p => p.priceCNY >= filters.priceRange[0] && p.priceCNY <= filters.priceRange[1]
    );

    // Sort
    switch (filters.sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.priceCNY - b.priceCNY);
        break;
      case 'price-desc':
        result.sort((a, b) => b.priceCNY - a.priceCNY);
        break;
      case 'recent':
      default:
        // Keep original order (assuming it's by date)
        break;
    }

    return result;
  }, [searchQuery, filters]);

  const selectedProduct = wishlistModal.productId ? getProductById(wishlistModal.productId) : undefined;

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Catalogue</h1>
          <p className="text-muted-foreground">
            {filteredProducts.length} article{filteredProducts.length > 1 ? 's' : ''} disponible{filteredProducts.length > 1 ? 's' : ''}
          </p>
        </div>

        {/* Search & Controls */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Rechercher par titre, marque..."
            className="flex-1"
          />
          
          <div className="flex items-center gap-2">
            <CurrencyToggle />
            
            {/* View Toggle */}
            <div className="hidden md:flex items-center gap-1 bg-secondary/50 rounded-lg p-1">
              <button
                onClick={() => setIsGridView(true)}
                className={cn(
                  "p-2 rounded-md transition-colors",
                  isGridView ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                )}
              >
                <Grid3X3 className="h-4 w-4" />
              </button>
              <button
                onClick={() => setIsGridView(false)}
                className={cn(
                  "p-2 rounded-md transition-colors",
                  !isGridView ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                )}
              >
                <LayoutList className="h-4 w-4" />
              </button>
            </div>

            {/* Mobile Filter Button */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="md:hidden">
                  <Filter className="h-4 w-4" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-card border-border w-80">
                <SheetHeader>
                  <SheetTitle className="text-foreground">Filtres</SheetTitle>
                </SheetHeader>
                <div className="mt-6">
                  <ProductFilters
                    filters={filters}
                    onChange={setFilters}
                    maxPrice={maxPrice}
                  />
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Desktop Sidebar Filters */}
          <aside className="hidden md:block w-64 flex-shrink-0">
            <div className="sticky top-24 bg-card/50 rounded-xl border border-border/50 p-6">
              <h3 className="font-semibold text-foreground mb-4">Filtres</h3>
              <ProductFilters
                filters={filters}
                onChange={setFilters}
                maxPrice={maxPrice}
              />
            </div>
          </aside>

          {/* Products Grid */}
          <div className="flex-1">
            {filteredProducts.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-muted-foreground text-lg mb-4">Aucun produit trouvé</p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearchQuery('');
                    setFilters({ brand: '', priceRange: [0, maxPrice], sortBy: 'recent' });
                  }}
                >
                  Réinitialiser les filtres
                </Button>
              </div>
            ) : (
              <div
                className={cn(
                  "grid gap-4 md:gap-6",
                  isGridView
                    ? "grid-cols-2 lg:grid-cols-3"
                    : "grid-cols-1"
                )}
              >
                {filteredProducts.map((product, index) => (
                  <div
                    key={product.id}
                    className="animate-fade-up"
                    style={{ animationDelay: `${index * 0.03}s` }}
                  >
                    <ProductCard
                      product={product}
                      onWishlistClick={(id) => setWishlistModal({ isOpen: true, productId: id })}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Wishlist Modal */}
      <WishlistModal
        isOpen={wishlistModal.isOpen}
        onClose={() => setWishlistModal({ isOpen: false, productId: null })}
        productId={wishlistModal.productId}
        productTitle={selectedProduct?.title}
      />
    </Layout>
  );
};

export default Catalogue;
