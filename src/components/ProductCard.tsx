import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ExternalLink, Plus } from 'lucide-react';
import { Product } from '@/data/products';
import { useCurrency } from '@/contexts/CurrencyContext';
import { useAuth } from '@/contexts/AuthContext';
import { getPriceDisplay, formatPrice } from '@/lib/currency';
import { openAffiliateLink } from '@/lib/affiliate';
import { toggleFavorite, isFavorite as checkIsFavorite } from '@/lib/favorites';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

interface ProductCardProps {
  product: Product;
  onWishlistClick?: (productId: string) => void;
}

export function ProductCard({ product, onWishlistClick }: ProductCardProps) {
  const { currency } = useCurrency();
  const { isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [isFavorite, setIsFavorite] = useState(() => checkIsFavorite(product.id));
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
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

  const handleBuyClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    openAffiliateLink(product);
  };

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!isAuthenticated) {
      toast({
        title: "Connexion requise",
        description: "Connectez-vous pour créer des listes",
      });
      return;
    }
    
    onWishlistClick?.(product.id);
  };

  return (
    <div className="group relative bg-card rounded-xl overflow-hidden border border-border/50 hover-lift hover:border-primary/30 transition-all duration-300">
      {/* Image Container */}
      <Link to={`/produit/${product.id}`} className="block relative aspect-square overflow-hidden bg-muted">
        {!imageLoaded && !imageError && (
          <div className="absolute inset-0 skeleton-shimmer" />
        )}
        
        {imageError ? (
          <div className="absolute inset-0 flex items-center justify-center bg-muted">
            <span className="text-muted-foreground text-sm">Image non disponible</span>
          </div>
        ) : (
          <img
            src={product.image}
            alt={product.title}
            className={cn(
              "w-full h-full object-cover transition-transform duration-500 group-hover:scale-105",
              imageLoaded ? "opacity-100" : "opacity-0"
            )}
            loading="lazy"
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageError(true)}
          />
        )}

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.isNew && (
            <Badge className="bg-primary text-primary-foreground font-medium">
              Nouveau
            </Badge>
          )}
        </div>

        {/* Quick Actions Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Buy Button (CNFans) */}
        <button
          onClick={handleBuyClick}
          className="absolute bottom-3 right-3 bg-primary text-primary-foreground p-2.5 rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110 shadow-lg"
          title="Voir sur CNFans"
        >
          <ExternalLink className="h-5 w-5" />
        </button>
      </Link>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <div className="flex-1 min-w-0">
            <p className="text-xs text-primary font-medium uppercase tracking-wider mb-1">
              {product.brand}
            </p>
            <Link to={`/produit/${product.id}`}>
              <h3 className="font-medium text-foreground truncate hover:text-primary transition-colors">
                {product.title}
              </h3>
            </Link>
          </div>
          
          {/* Favorite Button */}
          <button
            onClick={handleFavoriteClick}
            className={cn(
              "p-2 rounded-full transition-all duration-200",
              isFavorite
                ? "bg-primary/20 text-primary"
                : "text-muted-foreground hover:text-primary hover:bg-primary/10"
            )}
          >
            <Heart className={cn("h-4 w-4", isFavorite && "fill-current")} />
          </button>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-2">
          <span className="text-lg font-semibold text-foreground">
            {getPriceDisplay(product.priceCNY, currency)}
          </span>
          <span className="text-xs text-muted-foreground">
            ({formatPrice(product.priceCNY, 'CNY')})
          </span>
        </div>

        {/* Wishlist Button */}
        {isAuthenticated && (
          <Button
            variant="ghost"
            size="sm"
            onClick={handleWishlistClick}
            className="w-full mt-3 text-muted-foreground hover:text-foreground gap-2"
          >
            <Plus className="h-4 w-4" />
            Ajouter à une liste
          </Button>
        )}
      </div>
    </div>
  );
}
