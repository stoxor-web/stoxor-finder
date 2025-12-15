import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  size?: 'default' | 'large';
}

export function SearchBar({ 
  value, 
  onChange, 
  placeholder = "Rechercher un article...",
  className,
  size = 'default'
}: SearchBarProps) {
  return (
    <div className={cn("relative", className)}>
      <Search 
        className={cn(
          "absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground",
          size === 'large' ? 'h-5 w-5' : 'h-4 w-4'
        )} 
      />
      <Input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={cn(
          "w-full bg-secondary/50 border-border/50 focus:border-primary/50 focus:ring-primary/20",
          size === 'large' ? 'h-14 pl-12 pr-4 text-base rounded-xl' : 'h-10 pl-10 pr-4 rounded-lg'
        )}
      />
    </div>
  );
}
