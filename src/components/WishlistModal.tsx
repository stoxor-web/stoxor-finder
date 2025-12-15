import { useState } from 'react';
import { X, Plus } from 'lucide-react';
import { getWishlists, createWishlist, addToWishlist, Wishlist } from '@/lib/favorites';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';

interface WishlistModalProps {
  isOpen: boolean;
  onClose: () => void;
  productId: string | null;
  productTitle?: string;
}

export function WishlistModal({ isOpen, onClose, productId, productTitle }: WishlistModalProps) {
  const { toast } = useToast();
  const [wishlists, setWishlists] = useState<Wishlist[]>(() => getWishlists());
  const [newListName, setNewListName] = useState('');
  const [isCreating, setIsCreating] = useState(false);

  const handleCreateList = () => {
    if (!newListName.trim()) return;
    
    const newWishlist = createWishlist(newListName.trim());
    setWishlists([...wishlists, newWishlist]);
    setNewListName('');
    setIsCreating(false);
    
    if (productId) {
      addToWishlist(newWishlist.id, productId);
      toast({
        title: "Ajouté à la liste",
        description: `${productTitle || 'Produit'} ajouté à "${newWishlist.name}"`,
      });
      onClose();
    }
  };

  const handleAddToList = (wishlist: Wishlist) => {
    if (!productId) return;
    
    addToWishlist(wishlist.id, productId);
    toast({
      title: "Ajouté à la liste",
      description: `${productTitle || 'Produit'} ajouté à "${wishlist.name}"`,
    });
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-card border-border max-w-md">
        <DialogHeader>
          <DialogTitle className="text-foreground">Ajouter à une liste</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* Existing Lists */}
          {wishlists.length > 0 && (
            <div className="space-y-2">
              {wishlists.map((wishlist) => (
                <button
                  key={wishlist.id}
                  onClick={() => handleAddToList(wishlist)}
                  className="w-full p-3 text-left rounded-lg border border-border hover:border-primary/50 hover:bg-primary/5 transition-colors"
                >
                  <p className="font-medium text-foreground">{wishlist.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {wishlist.productIds.length} article(s)
                  </p>
                </button>
              ))}
            </div>
          )}

          {/* Create New List */}
          {isCreating ? (
            <div className="flex gap-2">
              <Input
                value={newListName}
                onChange={(e) => setNewListName(e.target.value)}
                placeholder="Nom de la liste..."
                className="flex-1"
                autoFocus
                onKeyDown={(e) => e.key === 'Enter' && handleCreateList()}
              />
              <Button onClick={handleCreateList} disabled={!newListName.trim()}>
                Créer
              </Button>
              <Button variant="ghost" size="icon" onClick={() => setIsCreating(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>
          ) : (
            <Button
              variant="outline"
              className="w-full gap-2"
              onClick={() => setIsCreating(true)}
            >
              <Plus className="h-4 w-4" />
              Nouvelle liste
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
