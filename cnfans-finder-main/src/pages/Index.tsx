import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, TrendingUp } from 'lucide-react';
import { Layout } from '@/components/Layout';
import { ProductCard } from '@/components/ProductCard';
import { SearchBar } from '@/components/SearchBar';
import { CurrencyToggle } from '@/components/CurrencyToggle';
import { WishlistModal } from '@/components/WishlistModal';
import { Button } from '@/components/ui/button';
import { products, getNewProducts, getBrands, getProductById } from '@/data/products';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Index = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [wishlistModal, setWishlistModal] = useState<{ isOpen: boolean; productId: string | null }>({
    isOpen: false,
    productId: null,
  });

  const newProducts = getNewProducts().slice(0, 8);
  const brands = getBrands();

  const handleSearch = (value: string) => {
    setSearchQuery(value);
    if (value.trim()) {
      navigate(`/catalogue?search=${encodeURIComponent(value)}`);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/catalogue?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  const selectedProduct = wishlistModal.productId ? getProductById(wishlistModal.productId) : undefined;

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-dark" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_hsl(var(--gold)/0.1)_0%,_transparent_70%)]" />
        
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8 animate-fade-up">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="text-sm text-primary font-medium">Collection Premium</span>
            </div>

            {/* Title */}
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 animate-fade-up" style={{ animationDelay: '0.1s' }}>
              <span className="text-foreground">Découvrez le</span>
              <br />
              <span className="text-gradient-gold">Style Sans Limites</span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-xl mx-auto animate-fade-up" style={{ animationDelay: '0.2s' }}>
              Une sélection exclusive de produits mode et accessoires à prix accessibles
            </p>

            {/* Search Bar */}
            <form onSubmit={handleSearchSubmit} className="mb-8 animate-fade-up" style={{ animationDelay: '0.3s' }}>
              <SearchBar
                value={searchQuery}
                onChange={setSearchQuery}
                placeholder="Rechercher un article, une marque..."
                size="large"
                className="max-w-xl mx-auto"
              />
            </form>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up" style={{ animationDelay: '0.4s' }}>
              <Link to="/catalogue">
                <Button size="lg" className="bg-gradient-gold text-primary-foreground hover:opacity-90 gap-2 px-8 h-12 text-base font-semibold shadow-gold">
                  Explorer le catalogue
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <CurrencyToggle />
            </div>
          </div>
        </div>
      </section>

      {/* Brands Section */}
      <section className="py-16 border-t border-border/30">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center gap-8 md:gap-16 flex-wrap opacity-60">
            {brands.slice(0, 8).map((brand) => (
              <Link
                key={brand}
                to={`/catalogue?brand=${encodeURIComponent(brand)}`}
                className="text-sm md:text-base font-medium text-muted-foreground hover:text-primary transition-colors uppercase tracking-widest"
              >
                {brand}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* New Arrivals Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-10">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="h-5 w-5 text-primary" />
                <span className="text-sm text-primary font-medium uppercase tracking-wider">Nouveautés</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                Derniers Arrivages
              </h2>
            </div>
            <Link to="/catalogue">
              <Button variant="ghost" className="gap-2 text-muted-foreground hover:text-foreground">
                Tout voir
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {newProducts.map((product, index) => (
              <div
                key={product.id}
                className="animate-fade-up"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <ProductCard
                  product={product}
                  onWishlistClick={(id) => setWishlistModal({ isOpen: true, productId: id })}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Section */}
      <section className="py-20 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-10">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                <span className="text-sm text-primary font-medium uppercase tracking-wider">Tendances</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                Articles Populaires
              </h2>
            </div>
            <Link to="/catalogue">
              <Button variant="ghost" className="gap-2 text-muted-foreground hover:text-foreground">
                Tout voir
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {products.slice(8, 16).map((product, index) => (
              <div
                key={product.id}
                className="animate-fade-up"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <ProductCard
                  product={product}
                  onWishlistClick={(id) => setWishlistModal({ isOpen: true, productId: id })}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-card via-card to-primary/10 border border-border/50 p-8 md:p-16 text-center">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_hsl(var(--gold)/0.15)_0%,_transparent_60%)]" />
            
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Prêt à Découvrir Plus ?
              </h2>
              <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
                Explorez notre catalogue complet et trouvez les articles qui correspondent à votre style
              </p>
              <Link to="/catalogue">
                <Button size="lg" className="bg-gradient-gold text-primary-foreground hover:opacity-90 gap-2 px-8">
                  Voir le Catalogue
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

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

export default Index;
