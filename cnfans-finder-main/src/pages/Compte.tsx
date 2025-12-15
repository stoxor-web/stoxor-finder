import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Heart, List, LogOut, Trash2, Pencil, X } from 'lucide-react';
import { Layout } from '@/components/Layout';
import { ProductCard } from '@/components/ProductCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/contexts/AuthContext';
import { 
  getFavorites, 
  getWishlists, 
  deleteWishlist, 
  renameWishlist,
  removeFromWishlist,
  Wishlist 
} from '@/lib/favorites';
import { getProductById, Product } from '@/data/products';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

type Tab = 'favorites' | 'wishlists';

const Compte = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();
  const { toast } = useToast();

  const [activeTab, setActiveTab] = useState<Tab>('favorites');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [wishlists, setWishlists] = useState<Wishlist[]>([]);
  const [selectedWishlist, setSelectedWishlist] = useState<string | null>(null);
  const [editingWishlist, setEditingWishlist] = useState<string | null>(null);
  const [editName, setEditName] = useState('');

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/auth');
      return;
    }
    
    setFavorites(getFavorites());
    setWishlists(getWishlists());
  }, [isAuthenticated, navigate]);

  const handleLogout = async () => {
    await logout();
    toast({
      title: 'Déconnexion réussie',
      description: 'À bientôt !',
    });
    navigate('/');
  };

  const handleDeleteWishlist = (wishlistId: string) => {
    deleteWishlist(wishlistId);
    setWishlists(getWishlists());
    if (selectedWishlist === wishlistId) {
      setSelectedWishlist(null);
    }
    toast({
      title: 'Liste supprimée',
    });
  };

  const handleRenameWishlist = (wishlistId: string) => {
    if (!editName.trim()) return;
    renameWishlist(wishlistId, editName.trim());
    setWishlists(getWishlists());
    setEditingWishlist(null);
    setEditName('');
    toast({
      title: 'Liste renommée',
    });
  };

  const handleRemoveFromWishlist = (wishlistId: string, productId: string) => {
    removeFromWishlist(wishlistId, productId);
    setWishlists(getWishlists());
    toast({
      title: 'Produit retiré de la liste',
    });
  };

  const favoriteProducts = favorites
    .map(id => getProductById(id))
    .filter((p): p is Product => p !== undefined);

  const selectedWishlistData = wishlists.find(w => w.id === selectedWishlist);
  const wishlistProducts = selectedWishlistData
    ? selectedWishlistData.productIds
        .map(id => getProductById(id))
        .filter((p): p is Product => p !== undefined)
    : [];

  if (!isAuthenticated) {
    return null;
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Mon Compte</h1>
            <p className="text-muted-foreground">{user?.email}</p>
          </div>
          <Button variant="outline" onClick={handleLogout} className="gap-2">
            <LogOut className="h-4 w-4" />
            Déconnexion
          </Button>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 p-1 bg-secondary/50 rounded-lg mb-8 w-fit">
          <button
            onClick={() => setActiveTab('favorites')}
            className={cn(
              "flex items-center gap-2 py-2.5 px-4 rounded-md text-sm font-medium transition-colors",
              activeTab === 'favorites'
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <Heart className="h-4 w-4" />
            Favoris ({favorites.length})
          </button>
          <button
            onClick={() => { setActiveTab('wishlists'); setSelectedWishlist(null); }}
            className={cn(
              "flex items-center gap-2 py-2.5 px-4 rounded-md text-sm font-medium transition-colors",
              activeTab === 'wishlists'
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <List className="h-4 w-4" />
            Listes ({wishlists.length})
          </button>
        </div>

        {/* Content */}
        {activeTab === 'favorites' && (
          <div>
            {favoriteProducts.length === 0 ? (
              <div className="text-center py-20">
                <Heart className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <p className="text-lg text-muted-foreground mb-4">Aucun favori pour le moment</p>
                <Link to="/catalogue">
                  <Button>Découvrir le catalogue</Button>
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                {favoriteProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'wishlists' && !selectedWishlist && (
          <div>
            {wishlists.length === 0 ? (
              <div className="text-center py-20">
                <List className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <p className="text-lg text-muted-foreground mb-4">Aucune liste créée</p>
                <p className="text-sm text-muted-foreground">
                  Créez des listes depuis la page d'un produit
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {wishlists.map((wishlist) => (
                  <div
                    key={wishlist.id}
                    className="bg-card rounded-xl border border-border/50 p-6 hover:border-primary/30 transition-colors"
                  >
                    {editingWishlist === wishlist.id ? (
                      <div className="flex gap-2 mb-4">
                        <Input
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          autoFocus
                          onKeyDown={(e) => e.key === 'Enter' && handleRenameWishlist(wishlist.id)}
                        />
                        <Button size="sm" onClick={() => handleRenameWishlist(wishlist.id)}>
                          OK
                        </Button>
                        <Button size="sm" variant="ghost" onClick={() => setEditingWishlist(null)}>
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    ) : (
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="font-semibold text-foreground">{wishlist.name}</h3>
                          <p className="text-sm text-muted-foreground">
                            {wishlist.productIds.length} article(s)
                          </p>
                        </div>
                        <div className="flex gap-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => {
                              setEditingWishlist(wishlist.id);
                              setEditName(wishlist.name);
                            }}
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleDeleteWishlist(wishlist.id)}
                            className="text-destructive hover:text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    )}
                    
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={() => setSelectedWishlist(wishlist.id)}
                    >
                      Voir les articles
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'wishlists' && selectedWishlist && selectedWishlistData && (
          <div>
            <button
              onClick={() => setSelectedWishlist(null)}
              className="text-muted-foreground hover:text-foreground mb-6 flex items-center gap-2"
            >
              ← Retour aux listes
            </button>
            
            <h2 className="text-2xl font-bold text-foreground mb-6">
              {selectedWishlistData.name}
            </h2>

            {wishlistProducts.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-muted-foreground">Cette liste est vide</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                {wishlistProducts.map((product) => (
                  <div key={product.id} className="relative">
                    <ProductCard product={product} />
                    <Button
                      variant="destructive"
                      size="icon"
                      className="absolute top-2 right-2 h-8 w-8"
                      onClick={() => handleRemoveFromWishlist(selectedWishlist, product.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Compte;
