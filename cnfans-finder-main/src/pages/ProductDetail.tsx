import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Heart, ExternalLink, Plus, Share2 } from 'lucide-react';
import { Layout } from '@/components/Layout';
import { CurrencyToggle } from '@/components/CurrencyToggle';
import { WishlistModal } from '@/components/WishlistModal';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { getProductById, products } from '@/data/products';
import { useCurrency } from '@/contexts/CurrencyContext';
import { useAuth } from '@/contexts/AuthContext';
import { getPriceDisplay, formatPrice } from '@/lib/currency';
import { openAffiliateLink } from '@/lib/affiliate';
import { toggleFavorite, isFavorite as checkIsFavorite } from '@/lib/favorites';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { ProductCard } from '@/components/ProductCard';

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { currency } = useCurrency();
  const { isAuthenticated } = useAuth();
  const { toast } = useToast();

  const product = id ? getProductById(id) : undefined;
  const [isFavorite, setIsFavorite] = useState(() => product ? checkIsFavorite(product.id) : false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [wishlistModalOpen, setWishlistModalOpen] = useState(false);

  if (!product) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Produit non trouvé</h1>
          <p className="text-muted-foreground mb-8">Ce produit n'existe pas ou a été supprimé.</p>
          <Link to="/catalogue">
            <Button>Retour au catalogue</Button>
          </Link>
        </div>
      </Layout>
    );
  }

  const handleFavoriteClick = () => {
    if (!isAuthenticated) {
      toast({
        title: "Connexion requise",
        description: "Connectez-vous pour ajouter des favoris",
      });
      return;
    }

    const { isFavorite: newState } = toggleFavorite(product.id);
    setIsFavorite(newState);
    
    toast({
      title: newState ? "Ajouté aux favoris" : "Retiré des favoris",
      description: product.title,
    });
  };

  const handleBuyClick = () => {
    openAffiliateLink(product);
  };

  const handleShare = async () => {
    const url = window.location.href;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: product.title,
          text: `Découvre ${product.title} sur STOXOR`,
          url,
        });
      } catch {
        // User cancelled
      }
    } else {
      await navigator.clipboard.writeText(url);
      toast({
        title: "Lien copié",
        description: "Le lien a été copié dans le presse-papier",
      });
    }
  };

  // Similar products (same brand or category)
  const similarProducts = products
    .filter(p => p.id !== product.id && (p.brand === product.brand || p.category === product.category))
    .slice(0, 4);

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          Retour
        </button>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
          {/* Image */}
          <div className="relative aspect-square bg-card rounded-2xl overflow-hidden border border-border/50">
            {!imageLoaded && (
              <div className="absolute inset-0 skeleton-shimmer" />
            )}
            <img
              src={product.image}
              alt={product.title}
              className={cn(
                "w-full h-full object-cover transition-opacity duration-300",
                imageLoaded ? "opacity-100" : "opacity-0"
              )}
              onLoad={() => setImageLoaded(true)}
            />
            
            {product.isNew && (
              <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">
                Nouveau
              </Badge>
            )}
          </div>

          {/* Details */}
          <div className="flex flex-col">
            {/* Brand */}
            <Link 
              to={`/catalogue?brand=${encodeURIComponent(product.brand)}`}
              className="text-sm text-primary font-medium uppercase tracking-wider hover:underline mb-2"
            >
              {product.brand}
            </Link>

            {/* Title */}
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              {product.title}
            </h1>

            {/* Category */}
            <p className="text-muted-foreground mb-6">{product.category}</p>

            {/* Price */}
            <div className="mb-6">
              <div className="flex items-baseline gap-3 mb-2">
                <span className="text-3xl font-bold text-foreground">
                  {getPriceDisplay(product.priceCNY, currency)}
                </span>
                <span className="text-muted-foreground">
                  ≈ {formatPrice(product.priceCNY, 'CNY')}
                </span>
              </div>
              <CurrencyToggle />
            </div>

            {/* Actions */}
            <div className="space-y-3 mb-8">
              <Button
                size="lg"
                onClick={handleBuyClick}
                className="w-full bg-gradient-gold text-primary-foreground hover:opacity-90 gap-2 h-14 text-lg font-semibold shadow-gold"
              >
                Aller sur CNFans
                <ExternalLink className="h-5 w-5" />
              </Button>

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  size="lg"
                  onClick={handleFavoriteClick}
                  className={cn(
                    "flex-1 gap-2",
                    isFavorite && "border-primary text-primary"
                  )}
                >
                  <Heart className={cn("h-5 w-5", isFavorite && "fill-current")} />
                  {isFavorite ? "Dans les favoris" : "Ajouter aux favoris"}
                </Button>

                {isAuthenticated && (
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => setWishlistModalOpen(true)}
                    className="gap-2"
                  >
                    <Plus className="h-5 w-5" />
                    Liste
                  </Button>
                )}

                <Button
                  variant="outline"
                  size="icon"
                  onClick={handleShare}
                  className="h-12 w-12"
                >
                  <Share2 className="h-5 w-5" />
                </Button>
              </div>
            </div>

            {/* Info */}
            <div className="bg-card/50 rounded-xl border border-border/50 p-6">
              <h3 className="font-semibold text-foreground mb-3">Informations</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex justify-between">
                  <span>Marque</span>
                  <span className="text-foreground">{product.brand}</span>
                </li>
                <li className="flex justify-between">
                  <span>Catégorie</span>
                  <span className="text-foreground">{product.category}</span>
                </li>
                <li className="flex justify-between">
                  <span>Référence</span>
                  <span className="text-foreground font-mono text-xs">{product.id}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Similar Products */}
        {similarProducts.length > 0 && (
          <section className="mt-20">
            <h2 className="text-2xl font-bold text-foreground mb-8">Produits similaires</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {similarProducts.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  onWishlistClick={() => setWishlistModalOpen(true)}
                />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Wishlist Modal */}
      <WishlistModal
        isOpen={wishlistModalOpen}
        onClose={() => setWishlistModalOpen(false)}
        productId={product.id}
        productTitle={product.title}
      />
    </Layout>
  );
};

export default ProductDetail;
