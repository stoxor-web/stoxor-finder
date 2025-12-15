import { getBrands } from '@/data/products';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface FilterState {
  brand: string;
  priceRange: [number, number];
  sortBy: 'recent' | 'price-asc' | 'price-desc';
}

interface ProductFiltersProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
  maxPrice: number;
  className?: string;
}

export function ProductFilters({ filters, onChange, maxPrice, className }: ProductFiltersProps) {
  const brands = getBrands();

  const handleBrandChange = (brand: string) => {
    onChange({ ...filters, brand: filters.brand === brand ? '' : brand });
  };

  const handlePriceChange = (values: number[]) => {
    onChange({ ...filters, priceRange: [values[0], values[1]] });
  };

  const handleSortChange = (sortBy: FilterState['sortBy']) => {
    onChange({ ...filters, sortBy });
  };

  const clearFilters = () => {
    onChange({
      brand: '',
      priceRange: [0, maxPrice],
      sortBy: 'recent',
    });
  };

  const hasActiveFilters = filters.brand || filters.priceRange[0] > 0 || filters.priceRange[1] < maxPrice;

  return (
    <div className={cn("space-y-6", className)}>
      {/* Clear Filters */}
      {hasActiveFilters && (
        <Button
          variant="ghost"
          size="sm"
          onClick={clearFilters}
          className="text-muted-foreground hover:text-foreground gap-2"
        >
          <X className="h-4 w-4" />
          Réinitialiser
        </Button>
      )}

      {/* Sort */}
      <div>
        <Label className="text-sm font-medium text-foreground mb-3 block">Trier par</Label>
        <div className="flex flex-wrap gap-2">
          {[
            { value: 'recent', label: 'Récent' },
            { value: 'price-asc', label: 'Prix ↑' },
            { value: 'price-desc', label: 'Prix ↓' },
          ].map((option) => (
            <button
              key={option.value}
              onClick={() => handleSortChange(option.value as FilterState['sortBy'])}
              className={cn(
                "px-3 py-1.5 text-sm rounded-lg border transition-colors",
                filters.sortBy === option.value
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"
              )}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <Label className="text-sm font-medium text-foreground mb-3 block">
          Prix (CNY): {filters.priceRange[0]} - {filters.priceRange[1]}
        </Label>
        <Slider
          min={0}
          max={maxPrice}
          step={10}
          value={filters.priceRange}
          onValueChange={handlePriceChange}
          className="mt-2"
        />
      </div>

      {/* Brands */}
      <div>
        <Label className="text-sm font-medium text-foreground mb-3 block">Marques</Label>
        <div className="flex flex-wrap gap-2">
          {brands.map((brand) => (
            <button
              key={brand}
              onClick={() => handleBrandChange(brand)}
              className={cn(
                "px-3 py-1.5 text-sm rounded-lg border transition-colors",
                filters.brand === brand
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"
              )}
            >
              {brand}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
